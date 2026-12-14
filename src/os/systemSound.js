let audioContext

export const playSystemSound = (enabled, kind = 'open') => {
  if (enabled !== true) return

  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext
    if (!AudioContext) return
    audioContext ||= new AudioContext()

    const oscillator = audioContext.createOscillator()
    const gain = audioContext.createGain()
    const frequencies = { open: 520, close: 220, minimize: 320, maximize: 640, snap: 440 }

    oscillator.type = 'sine'
    oscillator.frequency.setValueAtTime(frequencies[kind] || 440, audioContext.currentTime)
    gain.gain.setValueAtTime(0.018, audioContext.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + 0.08)
    oscillator.connect(gain)
    gain.connect(audioContext.destination)
    oscillator.start()
    oscillator.stop(audioContext.currentTime + 0.08)
  } catch {
    // Browsers may block audio until the visitor completes a gesture.
  }
}
