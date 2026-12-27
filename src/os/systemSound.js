/* Per-skin UI sound signatures synthesized with the Web Audio API.
   No audio files needed; every skin has its own timbre and envelope. */

let audioContext

const NOTE_GAIN = {
  sine: 0.018,
  triangle: 0.016,
  square: 0.008,
  sawtooth: 0.007,
}

/* Each note: [startOffsetSeconds, startFreq, endFreq, duration, waveform, gainScale] */
const SOUND_BANK = {
  // Bright, bouncy blips for the playful original
  candy: {
    open: [[0, 520, 760, 0.09, 'sine', 1]],
    close: [[0, 360, 190, 0.1, 'sine', 1]],
    minimize: [[0, 420, 230, 0.1, 'sine', 1]],
    maximize: [[0, 520, 840, 0.12, 'sine', 1]],
    snap: [[0, 460, 600, 0.08, 'sine', 1]],
  },
  // Rugged relay clicks + low mechanical thud
  field: {
    open: [[0, 190, 110, 0.09, 'triangle', 1.1], [0.025, 680, 520, 0.035, 'square', 0.9]],
    close: [[0, 160, 85, 0.11, 'triangle', 1.1], [0.02, 420, 300, 0.03, 'square', 0.7]],
    minimize: [[0, 210, 120, 0.09, 'triangle', 1], [0.02, 520, 380, 0.025, 'square', 0.6]],
    maximize: [[0, 240, 150, 0.1, 'triangle', 1.1], [0.03, 740, 620, 0.04, 'square', 0.9]],
    snap: [[0, 220, 140, 0.07, 'triangle', 1], [0.018, 600, 480, 0.025, 'square', 0.8]],
  },
  // Dry, precise Swiss typewriter / print-press click
  monolith: {
    open: [[0, 920, 640, 0.045, 'square', 0.85], [0.035, 1180, 900, 0.03, 'triangle', 0.8]],
    close: [[0, 680, 420, 0.055, 'square', 0.8]],
    minimize: [[0, 800, 520, 0.045, 'square', 0.75]],
    maximize: [[0, 760, 980, 0.04, 'square', 0.85], [0.03, 1240, 1240, 0.035, 'triangle', 0.7]],
    snap: [[0, 1020, 760, 0.04, 'square', 0.8]],
  },
  // Clean aviation HUD two-tone chirp with a soft rise
  cockpit: {
    open: [[0, 620, 620, 0.065, 'sine', 0.9], [0.055, 930, 1050, 0.11, 'sine', 0.85]],
    close: [[0, 880, 620, 0.07, 'sine', 0.9], [0.05, 540, 400, 0.09, 'sine', 0.75]],
    minimize: [[0, 820, 560, 0.07, 'sine', 0.85], [0.05, 500, 380, 0.08, 'sine', 0.7]],
    maximize: [[0, 580, 580, 0.06, 'sine', 0.9], [0.05, 870, 1180, 0.13, 'sine', 0.9]],
    snap: [[0, 700, 960, 0.08, 'sine', 0.85]],
  },
  // CRT terminal square-wave bleep with a quick pitch drop
  phosphor: {
    open: [[0, 880, 660, 0.06, 'square', 0.95]],
    close: [[0, 520, 260, 0.085, 'square', 0.95]],
    minimize: [[0, 620, 340, 0.075, 'square', 0.9]],
    maximize: [[0, 660, 990, 0.07, 'square', 0.95], [0.06, 990, 880, 0.045, 'square', 0.7]],
    snap: [[0, 740, 560, 0.055, 'square', 0.9]],
  },
}

const getSkin = () => document.documentElement.getAttribute('data-os-skin')
  || localStorage.getItem('yassine-os-skin')
  || 'candy'

export const playSystemSound = (enabled, kind = 'open') => {
  if (enabled !== true) return

  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext
    if (!AudioContext) return
    audioContext ||= new AudioContext()
    if (audioContext.state === 'suspended') audioContext.resume()

    const skin = getSkin()
    const bank = SOUND_BANK[skin] || SOUND_BANK.candy
    const notes = bank[kind] || bank.open
    const now = audioContext.currentTime

    notes.forEach(([offset, from, to, duration, type, scale = 1]) => {
      const start = now + offset
      const oscillator = audioContext.createOscillator()
      const gain = audioContext.createGain()
      const level = NOTE_GAIN[type] * scale

      oscillator.type = type
      oscillator.frequency.setValueAtTime(from, start)
      if (to !== from) oscillator.frequency.exponentialRampToValueAtTime(to, start + duration)

      gain.gain.setValueAtTime(0.0001, start)
      gain.gain.linearRampToValueAtTime(level, start + 0.006)
      gain.gain.exponentialRampToValueAtTime(0.0001, start + duration)

      // Soften square edges on the industrial and CRT skins.
      if (type === 'square' && (skin === 'field' || skin === 'phosphor')) {
        const filter = audioContext.createBiquadFilter()
        filter.type = 'lowpass'
        filter.frequency.setValueAtTime(skin === 'phosphor' ? 2200 : 1400, start)
        oscillator.connect(filter)
        filter.connect(gain)
      } else {
        oscillator.connect(gain)
      }

      gain.connect(audioContext.destination)
      oscillator.start(start)
      oscillator.stop(start + duration + 0.01)
    })
  } catch {
    // Browsers may block audio until the visitor completes a gesture.
  }
}
