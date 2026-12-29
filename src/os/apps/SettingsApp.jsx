/* eslint-disable react/prop-types */
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Moon, Sparkles, Sun, Volume2, Wand2, Zap } from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'
import { playSystemSound } from '../systemSound'
import AppHeader from './AppHeader'
import { SKIN_LIST } from '../shellCopy'

const FONTS = [
  ['plex', 'font_plex', 'Aa Plex'],
  ['lora', 'font_lora', 'Aa Lora'],
  ['dm-sans', 'font_dm_sans', 'Aa DM Sans'],
]

const WALLPAPERS = [
  ['aurora', 'wallpaper_aurora'],
  ['ocean', 'wallpaper_ocean'],
  ['dusk', 'wallpaper_dusk'],
  ['sand', 'wallpaper_sand'],
]

const Toggle = ({ active, onToggle, label }) => (
  <button type="button" className={`set-toggle ${active ? 'is-on' : ''}`} onClick={onToggle} aria-label={label} aria-pressed={active}>
    <span className="set-toggle__thumb" />
  </button>
)

const SettingsApp = () => {
  const { osTheme, setOsThemeMode, osSkin, setOsSkin, font, setFont, wallpaper, setWallpaper } = useTheme()
  const { t, i18n } = useTranslation()
  const [reducedMotion, setReducedMotion] = useState(localStorage.getItem('yassine-reduced-motion') === 'true')
  const [animations, setAnimations] = useState(localStorage.getItem('yassine-animations') !== 'false')
  const [sound, setSound] = useState(localStorage.getItem('yassine-sound') === 'true')

  useEffect(() => {
    localStorage.setItem('yassine-reduced-motion', String(reducedMotion))
    document.documentElement.classList.toggle('reduce-motion', reducedMotion)
  }, [reducedMotion])

  useEffect(() => {
    localStorage.setItem('yassine-animations', String(animations))
    document.documentElement.classList.toggle('disable-animations', !animations)
  }, [animations])

  useEffect(() => {
    localStorage.setItem('yassine-sound', String(sound))
  }, [sound])

  const resetSession = () => {
    sessionStorage.removeItem('yassine-os-booted')
    window.location.reload()
  }

  return (
    <div className="candy-app candy-settings">
      <AppHeader
        eyebrow={t('os.settings.eyebrow')}
        title={t('os.settings.heading')}
        subtitle={t('os.settings.subtitle')}
        accent="#7C86B8"
      />

      <div className="settings-scroll">
        <section className="settings-section">
          <h3 className="candy-section-label"><Wand2 size={14} /> {t('os.settings.appearance')}</h3>

          <div className="settings-row settings-row--skins">
            <div className="settings-row__info">
              <strong>{t('os.settings.skin')}</strong>
              <span>{t('os.settings.skin_desc')}</span>
            </div>
            <div className="settings-skins">
              {SKIN_LIST.map((skin) => (
                <button
                  type="button"
                  key={skin.id}
                  className={`settings-skin settings-skin--${skin.id} ${osSkin === skin.id ? 'is-active' : ''}`}
                  onClick={() => setOsSkin(skin.id)}
                  aria-pressed={osSkin === skin.id}
                  title={t(skin.labelKey)}
                >
                  <span className="settings-skin__art" aria-hidden="true">
                    <i className="settings-skin__bar" />
                    <i className="settings-skin__tile" />
                    <i className="settings-skin__tile" />
                    <i className="settings-skin__dock" />
                  </span>
                  <strong>{t(skin.labelKey)}</strong>
                </button>
              ))}
            </div>
          </div>

          {osSkin === 'candy' && (
            <div className="settings-row">
              <div className="settings-row__info">
                <strong>{t('os.settings.theme')}</strong>
                <span>{t('os.settings.theme_desc')}</span>
              </div>
              <div className="settings-theme-choices">
                <button
                  type="button"
                  className={`settings-theme-card ${osTheme === 'day' ? 'is-active' : ''}`}
                  onClick={() => setOsThemeMode('day')}
                  aria-pressed={osTheme === 'day'}
                >
                  <span className="settings-theme-card__art settings-theme-card__art--day"><Sun size={20} /></span>
                  <strong>{t('os.settings.day')}</strong>
                </button>
                <button
                  type="button"
                  className={`settings-theme-card ${osTheme === 'night' ? 'is-active' : ''}`}
                  onClick={() => setOsThemeMode('night')}
                  aria-pressed={osTheme === 'night'}
                >
                  <span className="settings-theme-card__art settings-theme-card__art--night"><Moon size={20} /></span>
                  <strong>{t('os.settings.night')}</strong>
                </button>
              </div>
            </div>
          )}

          <div className="settings-row">
            <div className="settings-row__info">
              <strong>{t('os.settings.wallpaper')}</strong>
              <span>{t('os.settings.wallpaper_desc')}</span>
            </div>
            <div className="settings-wallpapers">
              {WALLPAPERS.map(([id, labelKey]) => (
                <button
                  type="button"
                  key={id}
                  className={`settings-wallpaper settings-wallpaper--${id} ${wallpaper === id ? 'is-active' : ''}`}
                  aria-label={t(`os.settings.${labelKey}`)}
                  aria-pressed={wallpaper === id}
                  title={t(`os.settings.${labelKey}`)}
                  onClick={() => setWallpaper(id)}
                >
                  <span />
                </button>
              ))}
            </div>
          </div>

          <div className="settings-row">
            <div className="settings-row__info">
              <strong>{t('os.settings.font')}</strong>
              <span>{t('os.settings.font_desc')}</span>
            </div>
            <div className="settings-fonts">
              {FONTS.map(([id, labelKey, sample]) => (
                <button
                  type="button"
                  key={id}
                  className={`settings-font ${font === id ? 'is-active' : ''}`}
                  style={{ '--sample-font': id === 'lora' ? "'Lora', serif" : id === 'dm-sans' ? "'DM Sans', sans-serif" : "'IBM Plex Sans', sans-serif" }}
                  aria-pressed={font === id}
                  onClick={() => setFont(id)}
                >
                  {sample}
                  <small>{t(`os.settings.${labelKey}`)}</small>
                </button>
              ))}
            </div>
          </div>

          <div className="settings-row">
            <div className="settings-row__info">
              <strong>{t('os.settings.language')}</strong>
              <span>{t('os.settings.language_desc')}</span>
            </div>
            <div className="settings-langs">
              {[['en', 'English'], ['fr', 'Français'], ['ar', 'العربية']].map(([code, label]) => (
                <button
                  type="button"
                  key={code}
                  className={`candy-pill ${i18n.language?.slice(0, 2) === code ? 'is-active' : ''}`}
                  onClick={() => i18n.changeLanguage(code)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="settings-section">
          <h3 className="candy-section-label"><Zap size={14} /> {t('os.settings.motion_sound')}</h3>

          <div className="settings-row">
            <div className="settings-row__info">
              <strong>{t('os.settings.reduced_motion')}</strong>
              <span>{t('os.settings.reduced_motion_desc')}</span>
            </div>
            <Toggle active={reducedMotion} onToggle={() => setReducedMotion((v) => !v)} label="Toggle reduced motion" />
          </div>

          <div className="settings-row">
            <div className="settings-row__info">
              <strong>{t('os.settings.animations')}</strong>
              <span>{t('os.settings.animations_desc')}</span>
            </div>
            <Toggle active={animations} onToggle={() => setAnimations((v) => !v)} label="Toggle animations" />
          </div>

          <div className="settings-row">
            <div className="settings-row__info">
              <strong>{t('os.settings.sound')}</strong>
              <span>{t('os.settings.sound_desc')}</span>
            </div>
            <div className="settings-sound-row">
              <Volume2 size={16} />
              <Toggle
                active={sound}
                onToggle={() => { const n = !sound; setSound(n); playSystemSound(n, 'open') }}
                label="Toggle sound"
              />
            </div>
          </div>
        </section>

        <section className="settings-section">
          <h3 className="candy-section-label"><Sparkles size={14} /> {t('os.settings.session')}</h3>
          <div className="settings-row">
            <div className="settings-row__info">
              <strong>{t('os.settings.reset')}</strong>
              <span>{t('os.settings.reset_desc')}</span>
            </div>
            <button type="button" className="settings-reset" onClick={resetSession}>
              {t('os.settings.reset_button')}
            </button>
          </div>
        </section>
      </div>
    </div>
  )
}

export default SettingsApp
