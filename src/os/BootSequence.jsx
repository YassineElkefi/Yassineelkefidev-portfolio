/* eslint-disable react/prop-types */
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const steps = [
  'Initializing engineering environment',
  'Loading developer profile',
  'Connecting project modules',
  'Initializing application runtime',
  'Loading technology ecosystem',
]

const BootSequence = ({ onComplete }) => {
  const [activeStep, setActiveStep] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onComplete()
      return
    }

    const timers = steps.map((_, index) =>
      window.setTimeout(() => setActiveStep(index + 1), 180 + index * 190),
    )
    const finish = window.setTimeout(onComplete, 1180)

    return () => {
      timers.forEach(window.clearTimeout)
      window.clearTimeout(finish)
    }
  }, [onComplete])

  return (
    <motion.main
      className="boot-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="status"
      aria-label="Starting YASSINE.DEV"
    >
      <div className="boot-grid" />
      <section className="boot-panel">
        <div className="boot-brand">
          <span className="boot-mark">Y</span>
          <div>
            <strong>YASSINE.DEV</strong>
            <small>BIOS v1.0.0</small>
          </div>
        </div>

        <div className="boot-output" aria-live="polite">
          {steps.map((step, index) => (
            <div className="boot-line" key={step}>
              <span className={index < activeStep ? 'boot-ok' : 'boot-pending'}>
                {index < activeStep ? '[ OK ]' : '[ -- ]'}
              </span>
              <span>{step}</span>
            </div>
          ))}
          {activeStep >= steps.length && <div className="boot-ready">SYSTEM READY.</div>}
        </div>

        <div className="boot-progress" aria-hidden="true">
          <motion.div
            animate={{ width: `${Math.min((activeStep / steps.length) * 100, 100)}%` }}
            transition={{ duration: 0.18 }}
          />
        </div>

        <button className="boot-skip" type="button" onClick={onComplete}>
          Skip boot
        </button>
      </section>
    </motion.main>
  )
}

export default BootSequence
