/* eslint-disable react/prop-types */
import { useEffect, useRef, useState } from 'react'
import { Check, Layers } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../context/ThemeContext'
import { SKIN_LIST } from './shellCopy'

const SkinSwitcher = ({ onSkinChange }) => {
  const { t } = useTranslation()
  const { osSkin, setOsSkin } = useTheme()
  const [open, setOpen] = useState(false)
  const wrapRef = useRef(null)

  useEffect(() => {
    if (!open) return
    const close = (event) => {
      if (event.key === 'Escape') setOpen(false)
      if (event.type === 'pointerdown' && !wrapRef.current?.contains(event.target)) setOpen(false)
    }
    window.addEventListener('keydown', close)
    window.addEventListener('pointerdown', close)
    return () => {
      window.removeEventListener('keydown', close)
      window.removeEventListener('pointerdown', close)
    }
  }, [open])

  const choose = (id) => {
    setOsSkin(id)
    setOpen(false)
    onSkinChange?.(t(`os.skins.${id}`))
  }

  return (
    <div className="skin-switcher" ref={wrapRef}>
      <button
        type="button"
        className="skin-switcher__trigger"
        onClick={() => setOpen((value) => !value)}
        aria-label={t('os.skins.switch')}
        aria-expanded={open}
        data-tooltip={t('os.skins.switch')}
      >
        <Layers size={15} />
        <span>{t(`os.skins.${osSkin}`)}</span>
      </button>

      {open && (
        <div className="skin-switcher__menu" role="menu">
          <div className="skin-switcher__title">{t('os.skins.switch')}</div>
          {SKIN_LIST.map((skin) => (
            <button
              type="button"
              role="menuitemradio"
              aria-checked={osSkin === skin.id}
              key={skin.id}
              className={`skin-switcher__item ${osSkin === skin.id ? 'is-active' : ''}`}
              onClick={() => choose(skin.id)}
            >
              <span className={`skin-swatch skin-swatch--${skin.id}`} aria-hidden="true" />
              <span className="skin-switcher__copy">
                <strong>{t(skin.labelKey)}</strong>
                <small>{t(skin.noteKey)}</small>
              </span>
              {osSkin === skin.id && <Check size={14} />}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default SkinSwitcher
