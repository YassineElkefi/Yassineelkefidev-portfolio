/* eslint-disable react/prop-types */
import { useEffect, useMemo, useRef, useState } from 'react'
import { Search, Sparkles } from 'lucide-react'
import { useWindowManager } from './WindowManager'
import { useTranslation } from 'react-i18next'
import AppIcon from './AppIcon'

const paletteApps = ['about', 'projects', 'experience', 'technology', 'terminal', 'contact', 'resume', 'settings']

const CommandPalette = ({ open, onClose, appRegistry }) => {
  const { t } = useTranslation()
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(0)
  const inputRef = useRef(null)
  const { openWindow } = useWindowManager()

  const items = useMemo(() => {
    const normalized = query.trim().toLowerCase()
    return paletteApps
      .map((id) => ({ id, label: t(`os.apps.${id}`), type: t('os.command.enter') }))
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
          <span className="command-search__icon"><Search size={19} strokeWidth={2.6} /></span>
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
              <AppIcon appId={item.id} size="tiny" />
              <div><b>{item.label}</b><small>{item.type}</small></div>
              <kbd>↵</kbd>
            </button>
          ))}
          {items.length === 0 && (
            <div className="command-empty"><Sparkles size={16} /> {t('os.command.no_results')}</div>
          )}
        </div>
        <div className="command-footer">
          <span><kbd>↑</kbd> <kbd>↓</kbd> {t('os.command.navigate')}</span>
          <span><kbd>↵</kbd> {t('os.command.open')}</span>
        </div>
      </section>
    </div>
  )
}

export default CommandPalette
