/* eslint-disable react/prop-types */
import { useEffect, useMemo, useRef, useState } from 'react'
import { Search } from 'lucide-react'
import { useWindowManager } from './WindowManager'
import { useTranslation } from 'react-i18next'

const paletteApps = [
  { id: 'about', color: '#a3e635' },
  { id: 'projects', color: '#38bdf8' },
  { id: 'experience', color: '#f4a261' },
  { id: 'technology', color: '#38bdf8' },
  { id: 'terminal', color: '#a3e635' },
  { id: 'contact', color: '#c4b5fd' },
  { id: 'resume', color: '#f4f7f4' },
  { id: 'settings', color: '#929d94' },
]

const CommandPalette = ({ open, onClose, appRegistry }) => {
  const { t } = useTranslation()
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(0)
  const inputRef = useRef(null)
  const { openWindow } = useWindowManager()

  const items = useMemo(() => {
    const normalized = query.trim().toLowerCase()
    return paletteApps
      .map((item) => ({ ...item, label: t(`os.apps.${item.id}`), type: t('os.command.enter') }))
      .filter((item) => !normalized || item.label.toLowerCase().includes(normalized) || item.id.includes(normalized))
  }, [query, t])

  useEffect(() => {
    if (open) {
      setQuery('')
      setSelected(0)
      window.setTimeout(() => inputRef.current?.focus(), 20)
    }
  }, [open])

  useEffect(() => setSelected(0), [query])

  if (!open) return null

  const choose = (item) => {
    const app = appRegistry.find((entry) => entry.id === item.id)
    if (app) openWindow(app)
    onClose()
  }

  const handleKeyDown = (event) => {
    if (event.key === 'Escape') onClose()
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setSelected((index) => Math.min(index + 1, items.length - 1))
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault()
      setSelected((index) => Math.max(index - 1, 0))
    }
    if (event.key === 'Enter' && items[selected]) choose(items[selected])
  }

  return (
    <div className="command-backdrop" role="presentation" onPointerDown={onClose}>
      <section
        className="command-palette"
        role="dialog"
        aria-modal="true"
        aria-label={t('os.command.palette')}
        onPointerDown={(event) => event.stopPropagation()}
      >
        <div className="command-search">
          <Search size={16} />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={t('os.command.search')}
            aria-label={t('os.command.search')}
          />
          <kbd>ESC</kbd>
        </div>
        <div className="command-results" role="listbox">
          {items.map((item, index) => (
            <button
              type="button"
              role="option"
              aria-selected={selected === index}
              className={selected === index ? 'active' : ''}
              key={item.id}
              onPointerEnter={() => setSelected(index)}
              onClick={() => choose(item)}
            >
              <span className="command-icon" style={{ '--command-color': item.color }}>{item.label.slice(0, 1)}</span>
              <div><b>{item.label}</b><small>{item.type}</small></div>
              <kbd>↵</kbd>
            </button>
          ))}
          {items.length === 0 && <div className="command-empty">{t('os.command.no_results')}</div>}
        </div>
      </section>
    </div>
  )
}

export default CommandPalette
