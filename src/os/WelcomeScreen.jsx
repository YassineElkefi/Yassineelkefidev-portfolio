/* eslint-disable react/prop-types */
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import profilePic from '../assets/yassineELKEFIProfile.webp'
import resumeEn from '../assets/resumeEN.pdf'

const WelcomeScreen = ({ onEnter }) => {
  const { t } = useTranslation()

  return <motion.main
    className="welcome-screen"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0, scale: 1.02 }}
  >
    <div className="welcome-grid" />
    <motion.section
      className="welcome-card"
      initial={{ y: 24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.12, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="welcome-portrait">
        <img src={profilePic} alt="Yassine Elkefi" />
        <span className="welcome-status">{t('os.welcome.available')}</span>
      </div>
      <div className="welcome-copy">
        <div className="welcome-eyebrow">{t('os.welcome.eyebrow')}</div>
        <h1>{t('os.welcome.title')}<br /><span>{t('os.welcome.title_accent')}</span></h1>
        <p><strong>Yassine Elkefi</strong></p>
        <p className="welcome-role">{t('os.welcome.role')}</p>
        <div className="welcome-actions">
          <button className="welcome-primary" type="button" onClick={onEnter}>
            {t('os.welcome.enter')} <span>→</span>
          </button>
          <button className="welcome-secondary" type="button" onClick={() => onEnter('projects')}>
            {t('os.welcome.explore')}
          </button>
          <a className="welcome-link" href={resumeEn} target="_blank" rel="noreferrer">
            {t('os.welcome.download')}
          </a>
        </div>
      </div>
    </motion.section>
  </motion.main>
}

export default WelcomeScreen
