import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Coffee, Sparkles } from 'lucide-react'
import { CONTACT, EXPERIENCES, PERSONAL_PROJECTS, PROJECTS } from '../../constants'
import AppHeader from './AppHeader'

const QUICK_COMMANDS = ['help', 'whoami', 'projects', 'stack', 'experience', 'coffee', 'clear']

const TerminalApp = () => {
  const { t } = useTranslation()
  const [lines, setLines] = useState(() => [
    { text: 'YASSINE.OS playground v2.0 ✦', tone: 'accent' },
    { text: t('os.terminal.intro'), tone: 'muted' },
  ])
  const [command, setCommand] = useState('')
  const [history, setHistory] = useState([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const inputRef = useRef(null)
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [lines])

  const execute = (raw) => {
    const value = raw.trim()
    if (!value) return
    setHistory((h) => [...h, value])
    setHistoryIndex(-1)
    if (value === 'clear') { setLines([]); return }
    if (value === 'exit') {
      setLines((l) => [...l, { text: t('os.terminal.exit_hint'), tone: 'muted' }])
      return
    }
    const output = {
      help: t('os.terminal.help'),
      whoami: t('os.terminal.whoami'),
      about: t('os.terminal.about'),
      projects: t('os.terminal.projects', { pro: PROJECTS.length, personal: PERSONAL_PROJECTS.length }),
      'projects --featured': t('os.terminal.featured'),
      stack: t('os.terminal.stack'),
      experience: t('os.terminal.experience', { count: EXPERIENCES.length }),
      contact: CONTACT.email,
      resume: t('os.terminal.resume'),
      coffee: t('os.terminal.coffee'),
      dance: t('os.terminal.dance'),
    }[value]

    setLines((l) => [
      ...l,
      { text: `❯ ${value}`, tone: 'command' },
      { text: output || t('os.terminal.unknown', { command: value }), tone: output ? 'output' : 'error' },
    ])
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') { execute(command); setCommand('') }
    if (e.key === 'ArrowUp') {
      e.preventDefault()
      const next = history.length - 1 - Math.max(0, historyIndex)
      if (next >= 0) { setHistoryIndex((i) => i + 1); setCommand(history[next] || '') }
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      const next = history.length - 1 - (historyIndex - 1)
      if (historyIndex > 0 && next >= 0) { setHistoryIndex((i) => i - 1); setCommand(history[next] || '') }
      else { setHistoryIndex(-1); setCommand('') }
    }
    if (e.key === 'Tab') {
      e.preventDefault()
      const match = [...QUICK_COMMANDS, 'about', 'contact', 'resume', 'exit', 'dance'].find((c) => c.startsWith(command))
      if (match) setCommand(match)
    }
  }

  return (
    <div className="candy-app candy-terminal">
      <AppHeader
        eyebrow={t('os.terminal.eyebrow')}
        title={t('os.terminal.heading')}
        subtitle={t('os.terminal.subtitle')}
        accent="#9B72F2"
      />

      <div className="term-scroll">
        <div className="term-window" onClick={() => inputRef.current?.focus()}>
          <div className="term-top">
            <div className="term-dots"><i /><i /><i /></div>
            <span className="term-cwd">~/yassine/playground</span>
            <span className="term-badge"><Sparkles size={12} /> v2.0</span>
          </div>
          <div className="term-body">
            {lines.map((line, i) => (
              <div key={`${line.text}-${i}`} className={`term-line term-${line.tone}`}>{line.text}</div>
            ))}
            <label className="term-input-row">
              <span className="term-prompt">❯</span>
              <input
                ref={inputRef}
                value={command}
                onChange={(e) => setCommand(e.target.value)}
                onKeyDown={handleKeyDown}
                aria-label="Terminal command"
                autoComplete="off"
                autoFocus
              />
            </label>
            <div ref={bottomRef} />
          </div>
          <div className="term-quick" onClick={(e) => e.stopPropagation()}>
            <span className="term-quick__label"><Coffee size={14} /> {t('os.terminal.quick')}</span>
            {QUICK_COMMANDS.map((cmd) => (
              <button type="button" key={cmd} onClick={() => { execute(cmd); inputRef.current?.focus() }}>
                {cmd}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default TerminalApp
