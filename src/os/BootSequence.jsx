/* eslint-disable react/prop-types */
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Sparkles } from 'lucide-react'
import { useTranslation } from 'react-i18next'

const BootSequence = ({ onComplete }) => {
  const { t } = useTranslation()
  const [activeStep, setActiveStep] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onComplete()
      return
    }

    const timers = [0, 1, 2, 3, 4].map((index) =>
      window.setTimeout(() => setActiveStep(index + 1), 150 + index * 175),
    )
    const finish = window.setTimeout(onComplete, 1150)

    return () => {
      timers.forEach(window.clearTimeout)
      window.clearTimeout(finish)
    }
  }, [onComplete])

  const steps = [1, 2, 3, 4, 5].map((index) => t(`os.boot.step_${index}`))

  return (
    <motion.main
      className="boot-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03 }}
      role="status"
      aria-label="Starting YASSINE.OS"
    >
      <div className="candy-wallpaper-decor" aria-hidden="true">
        <i className="blob blob-1" /><i className="blob blob-2" />
        <i className="blob blob-3" /><i className="doodle doodle-1">✳</i>
        <i className="doodle doodle-2">★</i>
      </div>

      <section className="boot-panel">
        <div className="boot-brand">
          <motion.span
            className="boot-mark"
            animate={{ rotate: [0, -7, 7, 0], scale: [1, 1.08, 1] }}
            transition={{ duration: 1.1, repeat: Infinity, repeatDelay: 0.5 }}
          >
            Y
          </motion.span>
          <div>
            <strong>{t('os.boot.title')}</strong>
            <small>{t('os.boot.subtitle')}</small>
          </div>
          <Sparkles className="boot-sparkle" size={20} />
        </div>

        <div className="boot-output" aria-live="polite">
          {steps.map((step, index) => (
            <div className={`boot-line ${index < activeStep ? 'is-done' : ''}`} key={step}>
              <span className="boot-bullet">
                {index < activeStep ? <Check size={12} strokeWidth={3} /> : <i />}
              </span>
              <span>{step}</span>
            </div>
          ))}
        </div>

        <div className="boot-progress" aria-hidden="true">
          <motion.div
            animate={{ width: `${Math.min((activeStep / steps.length) * 100, 100)}%` }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          />
        </div>

        {activeStep >= steps.length && (
          <div className="boot-ready">{t('os.boot.ready')}</div>
        )}

        <button className="boot-skip" type="button" onClick={onComplete}>
          {t('os.boot.skip')}
        </button>
      </section>
    </motion.main>
  )
}

export default BootSequence
