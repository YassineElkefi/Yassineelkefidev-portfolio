import { useTranslation } from 'react-i18next'
import { Award, Download, ExternalLink, FileText, Sparkles, Star } from 'lucide-react'
import resumeEn from '../../assets/resumeEN.pdf'
import resumeFr from '../../assets/resumeFR.pdf'
import profileImage from '../../assets/about.webp'
import AppHeader from './AppHeader'

const ResumeApp = () => {
  const { t } = useTranslation()

  const docs = [
    { key: 'english', label: t('os.resume.english'), href: resumeEn, color: '#FF7A59', badge: 'EN' },
    { key: 'french', label: t('os.resume.french'), href: resumeFr, color: '#25C9A0', badge: 'FR' },
  ]

  return (
    <div className="candy-app candy-resume">
      <AppHeader
        eyebrow={t('os.resume.eyebrow')}
        title={t('os.resume.heading')}
        subtitle={t('os.resume.subtitle')}
        accent="#8ED44A"
      />

      <div className="resume-scroll">
        <div className="resume-layout">
          <section className="resume-docs">
            <span className="candy-section-label"><FileText size={14} /> {t('os.resume.documents')}</span>
            <div className="resume-doc-list">
              {docs.map((doc) => (
                <article className="resume-doc" key={doc.key} style={{ '--doc-accent': doc.color }}>
                  <span className="resume-doc__corner" />
                  <div className="resume-doc__icon">
                    <FileText size={30} strokeWidth={2} />
                    <small>{doc.badge}</small>
                  </div>
                  <div className="resume-doc__copy">
                    <strong>{doc.label}</strong>
                    <span>PDF · {t('os.resume.ready_to_share')}</span>
                  </div>
                  <div className="resume-doc__actions">
                    <a href={doc.href} target="_blank" rel="noreferrer" className="candy-btn candy-btn--ink">
                      <ExternalLink size={15} /> {t('os.resume.open')}
                    </a>
                    <a href={doc.href} download className="resume-doc__download" aria-label={t('os.resume.download')} title={t('os.resume.download')}>
                      <Download size={17} />
                    </a>
                  </div>
                </article>
              ))}
            </div>
            <p className="resume-tip"><Sparkles size={14} /> {t('os.resume.tip')}</p>
          </section>

          <aside className="resume-id" aria-label={t('os.resume.id_card')}>
            <span className="resume-id__stamp"><Award size={12} /> {t('os.resume.stamp')}</span>
            <div className="resume-id__photo"><img src={profileImage} alt="Yassine Elkefi" /></div>
            <strong>Yassine Elkefi</strong>
            <span className="resume-id__role">{t('os.resume.role')}</span>
            <div className="resume-id__chip-row">
              <span>Full-Stack</span><span>Web</span><span>Mobile</span>
            </div>
            <div className="resume-id__stars"><Star size={14} fill="currentColor" /><Star size={14} fill="currentColor" /><Star size={14} fill="currentColor" /><Star size={14} fill="currentColor" /><Star size={14} fill="currentColor" /></div>
            <small>{t('os.resume.id_footer')}</small>
          </aside>
        </div>
      </div>
    </div>
  )
}

export default ResumeApp
