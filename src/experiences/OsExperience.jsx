/* eslint-disable react/prop-types */
import '../styles/os.css'
import { useCallback, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import BootSequence from '../os/BootSequence'
import WelcomeScreen from '../os/WelcomeScreen'
import Desktop from '../os/Desktop'
import { WindowManager } from '../os/WindowManager'

const OSExperience = ({ onSwitchExperience }) => {
  const [stage, setStage] = useState(() =>
    sessionStorage.getItem('yassine-os-booted') === 'true'
      ? 'welcome'
      : 'boot',
  )
  const [initialApp, setInitialApp] = useState(null)

  const finishBoot = useCallback(() => {
    sessionStorage.setItem('yassine-os-booted', 'true')
    setStage('welcome')
  }, [])

  const enterDesktop = useCallback((appId) => {
    setInitialApp(appId || null)
    setStage('desktop')
  }, [])

  const logout = useCallback(() => {
    setInitialApp(null)
    setStage('welcome')
  }, [])

  return (
    <div className="os-experience">
      <AnimatePresence mode="wait">
        {stage === 'boot' && (
          <BootSequence key="boot" onComplete={finishBoot} />
        )}

        {stage === 'welcome' && (
          <WelcomeScreen key="welcome" onEnter={enterDesktop} />
        )}

        {stage === 'desktop' && (
          <WindowManager>
            <Desktop
              key="desktop"
              initialApp={initialApp}
              onLogout={logout}
              onSwitchExperience={onSwitchExperience}
            />
          </WindowManager>
        )}
      </AnimatePresence>
    </div>
  )
}

export default OSExperience
