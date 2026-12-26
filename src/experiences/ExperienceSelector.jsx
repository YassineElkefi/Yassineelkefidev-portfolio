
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

const experiences = [
  {
    id: 'legacy',
    number: '01',
    title: 'Classic',
    subtitle: 'The traditional portfolio',
    description:
      'A clean, modern experience focused on my work, projects, technical skills, and professional journey.',
    icon: PanelsTopLeft,
    accent: 'classic',
    features: ['About me', 'Projects', 'Experience'],
    preview: 'browser',
  },
  {
    id: 'os',
    number: '02',
    title: 'Interactive OS',
    subtitle: 'A desktop-inspired experience',
    description:
      'Explore my portfolio through a custom operating system, featuring interactive windows, applications, and a desktop environment.',
    icon: Monitor,
    accent: 'os',
    features: ['Desktop', 'Applications', 'Terminal'],
    preview: 'desktop',
  },
]

const BrowserPreview = () => (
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
        <span className="preview-kicker">SOFTWARE ENGINEER</span>
        <strong>Building digital<br /><span>experiences.</span></strong>
        <div className="preview-lines">
          <i /><i />
        </div>
        <div className="preview-browser-button">Explore my work <ArrowUpRight size={10} /></div>
      </div>

      <div className="preview-browser-bottom">
        <span>SELECTED WORK</span>
        <div><i /><i /><i /></div>
      </div>
    </div>
  </div>
)

const DesktopPreview = () => (
  <div className="experience-preview experience-preview--desktop">
    <div className="preview-desktop-topbar">
      <span><Command size={11} /> YASSINE.DEV</span>
      <div><i /><i /><i /></div>
      <span>10:42 AM</span>
    </div>

    <div className="preview-desktop-content">
      <div className="preview-desktop-icons">
        <div><span><Code2 size={18} /></span><i>Projects</i></div>
        <div><span><Layers3 size={18} /></span><i>Experience</i></div>
        <div><span><Sparkles size={18} /></span><i>About me</i></div>
      </div>

      <div className="preview-desktop-window">
        <div className="preview-window-bar">
          <span>Welcome.exe</span>
          <div><i /><i /><i /></div>
        </div>
        <div className="preview-window-content">
          <span>HELLO, I'M</span>
          <strong>Yassine Elkefi</strong>
          <p>Software Engineer</p>
          <div className="preview-window-status"><i /> Available for opportunities</div>
        </div>
      </div>
    </div>

    <div className="preview-desktop-dock">
      <i /><i /><i /><i /><i />
    </div>
  </div>
)

const ExperienceSelector = ({ onSelect }) => {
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
            PERSONAL PORTFOLIO
          </div>
          <ThemeToggle />
        </motion.header>

        <section className="experience-selector__intro" id="top">
          <motion.div
            className="experience-selector__eyebrow"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Sparkles size={13} />
            TWO WAYS TO EXPLORE
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.65 }}
          >
            More than a portfolio.
            <br />
            <span>Choose your experience.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            Same person. Two different ways to discover what I do.
          </motion.p>
        </section>

        <div className="experience-selector__options">
          {experiences.map((experience, index) => {
            const Icon = experience.icon
            const Preview = experience.preview === 'browser'
              ? BrowserPreview
              : DesktopPreview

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
                    EXPERIENCE / {experience.number}
                  </span>
                  <span className="experience-option__icon">
                    <Icon size={19} />
                  </span>
                </div>

                <Preview />

                <div className="experience-option__details">
                  <span className="experience-option__subtitle">
                    {experience.subtitle}
                  </span>

                  <div className="experience-option__heading">
                    <h2>{experience.title}</h2>
                    <span className="experience-option__arrow">
                      <ArrowUpRight size={21} />
                    </span>
                  </div>

                  <p>{experience.description}</p>

                  <div className="experience-option__features">
                    {experience.features.map((feature) => (
                      <span key={feature}>{feature}</span>
                    ))}
                  </div>
                </div>

                <div className="experience-option__bottom">
                  <span>EXPLORE EXPERIENCE</span>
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
          <span>DESIGNED & BUILT BY YASSINE ELKEFI</span>
          <span>© {new Date().getFullYear()} · ALL RIGHTS RESERVED</span>
        </motion.footer>
      </div>
    </main>
  )
}

export default ExperienceSelector
