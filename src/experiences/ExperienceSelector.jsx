import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  PanelsTopLeft,
  Monitor,
  Code2,
  Sparkles,
  Command,
  Layers3,
} from 'lucide-react'
import ThemeToggle from '../components/ThemeToggle'
import LanguageSwitcher from '../components/LanguageSwitcher'

const experiences = [
  {
    id: 'legacy',
    number: '01',
    key: 'legacy',
    icon: PanelsTopLeft,
    accent: 'classic',
    features: ['about', 'projects', 'experience'],
    preview: 'browser',
  },
  {
    id: 'os',
    number: '02',
    key: 'os',
    icon: Monitor,
    accent: 'os',
    features: ['desktop', 'applications', 'terminal'],
    preview: 'desktop',
  },
]

const BrowserPreview = () => {
  const { t } = useTranslation()

  return (
    <div className="experience-preview experience-preview--browser">
      <div className="preview-browser-bar">
        <div className="preview-dots">
          <i /><i /><i />
        </div>
        <div className="preview-address">yassine.dev</div>
        <span className="preview-menu-icon"><Command size={12} /></span>
      </div>

      <div className="preview-browser-content">
        <div className="preview-browser-nav">
          <span>YE.</span>
          <div><i /><i /><i /></div>
        </div>

        <div className="preview-browser-hero">
          <span className="preview-kicker">{t('selector.preview.browser.kicker')}</span>
          <strong>{t('selector.preview.browser.headline_1')}<br /><span>{t('selector.preview.browser.headline_2')}</span></strong>
          <div className="preview-lines">
            <i /><i />
          </div>
          <div className="preview-browser-button">{t('selector.preview.browser.cta')} <ArrowUpRight size={10} /></div>
        </div>

        <div className="preview-browser-bottom">
          <span>{t('selector.preview.browser.selected_work')}</span>
          <div><i /><i /><i /></div>
        </div>
      </div>
    </div>
  )
}

const DesktopPreview = () => {
  const { t } = useTranslation()

  return (
    <div className="experience-preview experience-preview--desktop">
      <div className="preview-desktop-topbar">
        <span><Command size={11} /> YASSINE.DEV</span>
        <div><i /><i /><i /></div>
        <span>10:42 AM</span>
      </div>

      <div className="preview-desktop-content">
        <div className="preview-desktop-icons">
          <div><span><Code2 size={18} /></span><i>{t('selector.preview.desktop.projects')}</i></div>
          <div><span><Layers3 size={18} /></span><i>{t('selector.preview.desktop.experience')}</i></div>
          <div><span><Sparkles size={18} /></span><i>{t('selector.preview.desktop.about')}</i></div>
        </div>

        <div className="preview-desktop-window">
          <div className="preview-window-bar">
            <span>{t('selector.preview.desktop.window_title')}</span>
            <div><i /><i /><i /></div>
          </div>
          <div className="preview-window-content">
            <span>{t('selector.preview.desktop.hello')}</span>
            <strong>{t('selector.preview.desktop.name')}</strong>
            <p>{t('selector.preview.desktop.role')}</p>
            <div className="preview-window-status"><i /> {t('selector.preview.desktop.available')}</div>
          </div>
        </div>
      </div>

      <div className="preview-desktop-dock">
        <i /><i /><i /><i /><i />
      </div>
    </div>
  )
}

const ExperienceSelector = ({ onSelect }) => {
  const { t } = useTranslation()

  return (
    <main className="experience-selector">
      <div className="experience-selector__ambient experience-selector__ambient--one" />
      <div className="experience-selector__ambient experience-selector__ambient--two" />
      <div className="experience-selector__grid" />

      <div className="experience-selector__content">
        <motion.header
          className="experience-selector__header"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <a className="experience-selector__brand" href="#top">
            <span>Y</span>
            YASSINE.DEV
          </a>

          <div className="experience-selector__header-label">
            <span />
            {t('selector.header_label')}
          </div>

          <div className="experience-selector__header-actions">
            <LanguageSwitcher />
            <ThemeToggle />
          </div>
        </motion.header>

        <section className="experience-selector__intro" id="top">
          <motion.div
            className="experience-selector__eyebrow"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Sparkles size={13} />
            {t('selector.eyebrow')}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.65 }}
          >
            {t('selector.title_1')}
            <br />
            <span>{t('selector.title_2')}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            {t('selector.subtitle')}
          </motion.p>
        </section>

        <div className="experience-selector__options">
          {experiences.map((experience, index) => {
            const Icon = experience.icon
            const Preview = experience.preview === 'browser'
              ? BrowserPreview
              : DesktopPreview
            const copy = `selector.experiences.${experience.key}`

            return (
              <motion.button
                key={experience.id}
                type="button"
                className={`experience-option experience-option--${experience.accent}`}
                onClick={() => onSelect(experience.id)}
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.35 + index * 0.15,
                  duration: 0.65,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -7 }}
                whileTap={{ scale: 0.985 }}
              >
                <div className="experience-option__top">
                  <span className="experience-option__number">
                    {t('selector.experience_label', { number: experience.number })}
                  </span>
                  <span className="experience-option__icon">
                    <Icon size={19} />
                  </span>
                </div>

                <Preview />

                <div className="experience-option__details">
                  <span className="experience-option__subtitle">
                    {t(`${copy}.subtitle`)}
                  </span>

                  <div className="experience-option__heading">
                    <h2>{t(`${copy}.title`)}</h2>
                    <span className="experience-option__arrow">
                      <ArrowUpRight size={21} />
                    </span>
                  </div>

                  <p>{t(`${copy}.description`)}</p>

                  <div className="experience-option__features">
                    {experience.features.map((feature) => (
                      <span key={feature}>{t(`${copy}.features.${feature}`)}</span>
                    ))}
                  </div>
                </div>

                <div className="experience-option__bottom">
                  <span>{t('selector.explore')}</span>
                  <ArrowUpRight size={16} />
                </div>
              </motion.button>
            )
          })}
        </div>

        <motion.footer
          className="experience-selector__footer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <span>{t('selector.footer_by')}</span>
          <span>{t('selector.footer_rights', { year: new Date().getFullYear() })}</span>
        </motion.footer>
      </div>
    </main>
  )
}

export default ExperienceSelector
