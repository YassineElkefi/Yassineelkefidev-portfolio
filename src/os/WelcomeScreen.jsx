/* eslint-disable react/prop-types */
import { motion } from 'framer-motion'
import { ArrowRight, Download, FolderKanban, Sparkles, Zap } from 'lucide-react'
import profilePic from '../assets/yassineELKEFIProfile.webp'
import resumeEn from '../assets/resumeEN.pdf'
import AppIcon from './AppIcon'
import { useShellCopy } from './shellCopy'

const WelcomeScreen = ({ onEnter }) => {
  const copy = useShellCopy()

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
          <span className="welcome-sticker welcome-sticker--hi">{copy.welcome.badge}</span>
          <div className="welcome-photo-frame">
            <img src={profilePic} alt="Yassine Elkefi" />
          </div>
          <span className="welcome-sticker welcome-sticker--star"><Zap size={15} fill="currentColor" /></span>
          <span className="welcome-status"><i /> {copy.welcome.available}</span>
        </div>

        <div className="welcome-copy">
          <div className="welcome-eyebrow"><Sparkles size={13} /> {copy.welcome.eyebrow}</div>
          <h1>{copy.welcome.title}<br /><span>{copy.welcome.titleAccent}</span></h1>
          <p className="welcome-name"><strong>Yassine Elkefi</strong> <span className="welcome-wave">👋</span></p>
          <p className="welcome-role">{copy.welcome.role}</p>
          <p className="welcome-subtitle">{copy.welcome.subtitle}</p>

          <div className="welcome-actions">
            <button className="welcome-primary" type="button" onClick={() => onEnter()}>
              {copy.welcome.enter} <ArrowRight size={17} strokeWidth={2.6} />
            </button>
            <button className="welcome-secondary" type="button" onClick={() => onEnter('projects')}>
              <FolderKanban size={16} /> {copy.welcome.explore}
            </button>
            <a className="welcome-link" href={resumeEn} target="_blank" rel="noreferrer">
              <Download size={15} /> {copy.welcome.download}
            </a>
          </div>

          <div className="welcome-mini-apps">
            <span>{copy.welcome.quickLaunch}</span>
            {['about', 'projects', 'terminal', 'contact'].map((appId) => (
              <button key={appId} type="button" onClick={() => onEnter(appId)} aria-label={copy.appLabel(appId)}>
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
