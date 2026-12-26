/* eslint-disable react/prop-types */
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { ArrowRight, Download, FolderKanban, Sparkles, Star } from 'lucide-react'
import profilePic from '../assets/yassineELKEFIProfile.webp'
import resumeEn from '../assets/resumeEN.pdf'
import AppIcon from './AppIcon'

const WelcomeScreen = ({ onEnter }) => {
  const { t } = useTranslation()

  return (
    <motion.main
      className="welcome-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
    >
      <div className="candy-wallpaper-decor" aria-hidden="true">
        <i className="blob blob-1" /><i className="blob blob-2" />
        <i className="blob blob-3" /><i className="doodle doodle-1">✳</i>
        <i className="doodle doodle-2">★</i><i className="doodle doodle-3">●</i>
      </div>

      <motion.section
        className="welcome-card"
        initial={{ y: 28, opacity: 0, rotate: -1 }}
        animate={{ y: 0, opacity: 1, rotate: 0 }}
        transition={{ delay: 0.08, duration: 0.55, ease: [0.34, 1.4, 0.64, 1] }}
      >
        <div className="welcome-portrait">
          <span className="welcome-sticker welcome-sticker--hi">{t('os.welcome.badge')}</span>
          <div className="welcome-photo-frame">
            <img src={profilePic} alt="Yassine Elkefi" />
          </div>
          <span className="welcome-sticker welcome-sticker--star"><Star size={15} fill="currentColor" /></span>
          <span className="welcome-status"><i /> {t('os.welcome.available')}</span>
        </div>

        <div className="welcome-copy">
          <div className="welcome-eyebrow"><Sparkles size={13} /> {t('os.welcome.eyebrow')}</div>
          <h1>{t('os.welcome.title')}<br /><span>{t('os.welcome.title_accent')}</span></h1>
          <p className="welcome-name"><strong>Yassine Elkefi</strong> <span>👋</span></p>
          <p className="welcome-role">{t('os.welcome.role')}</p>
          <p className="welcome-subtitle">{t('os.welcome.subtitle')}</p>

          <div className="welcome-actions">
            <button className="welcome-primary" type="button" onClick={() => onEnter()}>
              {t('os.welcome.enter')} <ArrowRight size={17} strokeWidth={2.6} />
            </button>
            <button className="welcome-secondary" type="button" onClick={() => onEnter('projects')}>
              <FolderKanban size={16} /> {t('os.welcome.explore')}
            </button>
            <a className="welcome-link" href={resumeEn} target="_blank" rel="noreferrer">
              <Download size={15} /> {t('os.welcome.download')}
            </a>
          </div>

          <div className="welcome-mini-apps">
            <span>{t('os.welcome.quick_launch')}</span>
            {['about', 'projects', 'terminal', 'contact'].map((appId) => (
              <button key={appId} type="button" onClick={() => onEnter(appId)} aria-label={t(`os.apps.${appId}`)}>
                <AppIcon appId={appId} size="mini" />
              </button>
            ))}
          </div>
        </div>
      </motion.section>
    </motion.main>
  )
}

export default WelcomeScreen
