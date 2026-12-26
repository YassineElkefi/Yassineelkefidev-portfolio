import { useCallback, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import ExperienceSelector from './experiences/ExperienceSelector'
import LegacyExperience from './experiences/LegacyExperience'
import OSExperience from './experiences/OsExperience'

const STORAGE_KEY = 'yassine-portfolio-experience'

const App = () => {
  const [experience, setExperience] = useState(
    () => localStorage.getItem(STORAGE_KEY) || 'selector',
  )

  const selectExperience = useCallback((nextExperience) => {
    if (!['legacy', 'os'].includes(nextExperience)) return

    localStorage.setItem(STORAGE_KEY, nextExperience)
    setExperience(nextExperience)
  }, [])

  const switchExperience = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY)
    setExperience('selector')
  }, [])

  return (
    <AnimatePresence mode="wait">
      {experience === 'selector' && (
        <ExperienceSelector
          key="selector"
          onSelect={selectExperience}
        />
      )}

      {experience === 'legacy' && (
        <LegacyExperience
          key="legacy"
          onSwitchExperience={switchExperience}
        />
      )}

      {experience === 'os' && (
        <OSExperience
          key="os"
          onSwitchExperience={switchExperience}
        />
      )}
    </AnimatePresence>
  )
}

export default App
