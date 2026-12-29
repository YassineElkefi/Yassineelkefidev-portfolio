import { useTranslation } from 'react-i18next'
import { Flag, Rocket, Sparkles, Trophy } from 'lucide-react'
import { EXPERIENCES } from '../../constants'
import AppHeader from './AppHeader'

const CHAPTER_COLORS = ['#FF7A59', '#4F7CFF', '#FFC93C', '#25C9A0', '#FF6FA8']

const ExperienceApp = () => {
  const { t } = useTranslation()

  return (
    <div className="candy-app candy-experience">
      <AppHeader
        eyebrow={t('os.experience.eyebrow')}
        title={t('os.experience.heading')}
        subtitle={t('os.experience.subtitle')}
        accent="#FFC93C"
      />

      <div className="exp-scroll">
        <div className="exp-banner">
          <span className="exp-banner__icon"><Trophy size={24} /></span>
          <div>
            <strong>{t('os.experience.chapters_title')}</strong>
            <p>{t('os.experience.chapters_sub')}</p>
          </div>
          <span className="exp-banner__stamp">{EXPERIENCES.length} {t('os.experience.chapters')}</span>
        </div>

        <ol className="exp-timeline">
          {EXPERIENCES.map((exp, idx) => {
            const color = CHAPTER_COLORS[idx % CHAPTER_COLORS.length]
            return (
              <li className="exp-step" key={exp.i18nKey} style={{ '--exp-accent': color }}>
                <span className="exp-node">
                  {idx === 0 ? <Rocket size={17} /> : idx === EXPERIENCES.length - 1 ? <Flag size={16} /> : String(idx + 1).padStart(2, '0')}
                </span>
                <article className="exp-card">
                  <div className="exp-card__top">
                    <span className="exp-card__year">{t(`experience.items.${exp.i18nKey}.year`)}</span>
                    <span className="exp-card__company"><Sparkles size={12} /> {t(`experience.items.${exp.i18nKey}.company`)}</span>
                  </div>
                  <h3>{t(`experience.items.${exp.i18nKey}.role`)}</h3>
                  <p>{t(`experience.items.${exp.i18nKey}.description`)}</p>
                  <div className="exp-card__tags">
                    {exp.technologies.map((tech) => <span key={tech}>{tech}</span>)}
                  </div>
                </article>
              </li>
            )
          })}
        </ol>
      </div>
    </div>
  )
}

export default ExperienceApp
