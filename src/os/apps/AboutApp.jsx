import { useTranslation } from 'react-i18next'
import { ArrowUpRight, Heart, Mail, Sparkles, Star } from 'lucide-react'
import profileImage from '../../assets/about.webp'
import { useWindowManager } from '../WindowManager'
import { getAppDefinition } from '../appDefinitions'
import AppHeader from './AppHeader'

const STATS = [
  { value: '5+', labelKey: 'os.about.years', color: '#FFC93C' },
  { value: '19+', labelKey: 'os.about.projects', color: '#4F7CFF' },
  { value: '5', labelKey: 'os.about.internships', color: '#FF6FA8' },
  { value: '∞', labelKey: 'os.about.curiosity', color: '#25C9A0' },
]

const PILLARS = [
  { num: '01', titleKey: 'os.about.fullstack', descKey: 'os.about.web_mobile', color: '#FF7A59' },
  { num: '02', titleKey: 'os.about.engineering', descKey: 'os.about.architecture', color: '#4F7CFF' },
  { num: '03', titleKey: 'os.about.problem_solver', descKey: 'os.about.technical_thinking', color: '#25C9A0' },
]

const AboutApp = () => {
  const { t } = useTranslation()
  const { openWindow } = useWindowManager()

  const launch = (id) => {
    const app = getAppDefinition(id)
    if (app) openWindow(app)
  }

  return (
    <div className="candy-app candy-about">
      <AppHeader
        eyebrow={t('os.about.eyebrow')}
        title={t('os.about.greeting')}
        subtitle={t('os.about.subtitle')}
        accent="#FF7A59"
      />

      <div className="candy-about__body">
        <section className="about-hero-card" style={{ '--card-accent': '#FF7A59' }}>
          <div className="about-photo-wrap">
            <div className="about-photo-frame">
              <img src={profileImage} alt="Yassine Elkefi" />
            </div>
            <span className="about-sticker about-sticker--hi">{t('os.welcome.badge')}</span>
            <span className="about-sticker about-sticker--star"><Star size={16} fill="currentColor" /></span>
            <span className="about-available"><i /> {t('os.welcome.available')}</span>
          </div>

          <div className="about-intro">
            <span className="candy-chip candy-chip--coral">{t('os.about.name')}</span>
            <h3>{t('about.heading_1')} <span>{t('about.heading_2')}</span></h3>
            <p>{t('about.body')}</p>
            <blockquote><Sparkles size={15} /> <span>&ldquo;{t('os.about.quote')}&rdquo;</span></blockquote>
            <div className="about-quick-actions">
              <button type="button" className="candy-btn candy-btn--blue" onClick={() => launch('projects')}>
                {t('os.about.see_projects')} <ArrowUpRight size={16} />
              </button>
              <button type="button" className="candy-btn candy-btn--pink" onClick={() => launch('contact')}>
                <Mail size={15} /> {t('os.about.say_hello')}
              </button>
            </div>
          </div>
        </section>

        <section className="about-stats" aria-label={t('os.about.stats_label')}>
          {STATS.map((stat) => (
            <div className="about-stat" key={stat.labelKey} style={{ '--stat-accent': stat.color }}>
              <strong>{stat.value}</strong>
              <span>{t(stat.labelKey)}</span>
            </div>
          ))}
        </section>

        <section className="about-pillars">
          {PILLARS.map((pillar) => (
            <article className="about-pillar" key={pillar.num} style={{ '--pillar-accent': pillar.color }}>
              <span className="about-pillar__num">{pillar.num}</span>
              <strong>{t(pillar.titleKey)}</strong>
              <span>{t(pillar.descKey)}</span>
            </article>
          ))}
        </section>

        <div className="about-footer-note">
          <Heart size={15} fill="currentColor" />
          {t('os.about.footer_note')}
        </div>
      </div>
    </div>
  )
}

export default AboutApp
