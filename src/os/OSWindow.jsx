/* eslint-disable react/prop-types */
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Minus, PanelLeft, PanelRight, Square, X } from 'lucide-react'
import { useWindowManager } from './WindowManager'
import { AppContent } from './AppContent'
import AppIcon from './AppIcon'

const OSWindow = ({ window: desktopWindow }) => {
  const {
    closeWindow,
    minimizeWindow,
    toggleMaximize,
    focusWindow,
    moveWindow,
    resizeWindow,
    snapWindow,
    clearRestored,
  } = useWindowManager()
  const frameRef = useRef(null)
  const minimizeTimeout = useRef(null)
  const closeTimeout = useRef(null)
  const cueTimeout = useRef(null)
  const [dragging, setDragging] = useState(false)
  const [resizing, setResizing] = useState(false)
  const [entering, setEntering] = useState(true)
  const [restoring, setRestoring] = useState(false)
  const [motionCue, setMotionCue] = useState(null)
  const [exiting, setExiting] = useState(null)
  const dragStart = useRef(null)

  /* Measure the offset from this window's center to the dock center so
     minimize/restore animations travel to and from the actual dock icon. */
  const setDockTarget = () => {
    const rect = frameRef.current?.getBoundingClientRect()
    const dock = document.querySelector('.desktop-dock')?.getBoundingClientRect()
    if (!rect || !dock) return
    frameRef.current.style.setProperty('--mini-x', `${Math.round(dock.left + dock.width / 2 - (rect.left + rect.width / 2))}px`)
    frameRef.current.style.setProperty('--mini-y', `${Math.round(dock.top + dock.height / 2 - (rect.top + rect.height / 2))}px`)
  }

  useLayoutEffect(() => {
    const timeout = window.setTimeout(() => setEntering(false), 340)
    return () => window.clearTimeout(timeout)
  }, [])

  useLayoutEffect(() => {
    if (!desktopWindow.justRestored) return undefined
    setDockTarget()
    setRestoring(true)
    const timeout = window.setTimeout(() => {
      setRestoring(false)
      clearRestored(desktopWindow.id)
    }, 380)
    return () => window.clearTimeout(timeout)
  }, [desktopWindow.justRestored, desktopWindow.id, clearRestored])

  const triggerCue = (cue, duration = 440) => {
    window.clearTimeout(cueTimeout.current)
    setMotionCue(cue)
    cueTimeout.current = window.setTimeout(() => {
      cueTimeout.current = null
      setMotionCue(null)
    }, duration)
  }

  useEffect(() => {
    if (!desktopWindow.minimized) {
      if (minimizeTimeout.current !== null) {
        window.clearTimeout(minimizeTimeout.current)
        minimizeTimeout.current = null
      }
      setExiting(null)
    }
  }, [desktopWindow.minimized])

  useEffect(() => () => {
    if (minimizeTimeout.current !== null) window.clearTimeout(minimizeTimeout.current)
    if (closeTimeout.current !== null) window.clearTimeout(closeTimeout.current)
    if (cueTimeout.current !== null) window.clearTimeout(cueTimeout.current)
  }, [])

  useEffect(() => {
    if (!dragging && !resizing) return undefined

    const onMove = (event) => {
      if (dragging && dragStart.current) {
        const x = Math.max(0, Math.min(window.innerWidth - 180, event.clientX - dragStart.current.offsetX))
        const y = Math.max(64, Math.min(window.innerHeight - 80, event.clientY - dragStart.current.offsetY))
        moveWindow(desktopWindow.id, { x, y })
      }
      if (resizing && dragStart.current) {
        const width = Math.max(420, Math.min(window.innerWidth - desktopWindow.x, event.clientX - desktopWindow.x))
        const height = Math.max(260, Math.min(window.innerHeight - desktopWindow.y - 72, event.clientY - desktopWindow.y))
        resizeWindow(desktopWindow.id, { width, height })
      }
    }

    const onUp = () => {
      setDragging(false)
      setResizing(false)
      dragStart.current = null
    }

    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
    }
  }, [dragging, resizing, desktopWindow.id, desktopWindow.x, desktopWindow.y, moveWindow, resizeWindow])

  const startDrag = (event) => {
    if (desktopWindow.maximized) return
    const rect = frameRef.current.getBoundingClientRect()
    dragStart.current = { offsetX: event.clientX - rect.left, offsetY: event.clientY - rect.top }
    setDragging(true)
    focusWindow(desktopWindow.id)
  }

  const startResize = (event) => {
    event.stopPropagation()
    if (desktopWindow.maximized) return
    dragStart.current = {}
    setResizing(true)
    focusWindow(desktopWindow.id)
  }

  const handleWindowKeyDown = (event) => {
    if (!event.altKey) return
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      triggerCue('is-snapping', 440)
      snapWindow(desktopWindow.id, 'left')
    }
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      triggerCue('is-snapping', 440)
      snapWindow(desktopWindow.id, 'right')
    }
  }

  const handleMaximize = () => {
    triggerCue('is-zooming', 440)
    toggleMaximize(desktopWindow.id)
  }

  const handleSnap = (position) => {
    triggerCue('is-snapping', 440)
    snapWindow(desktopWindow.id, position)
  }

  const animateClose = () => {
    setExiting('closing')
    closeTimeout.current = window.setTimeout(() => {
      closeTimeout.current = null
      closeWindow(desktopWindow.id)
    }, 280)
  }

  const animateMinimize = () => {
    setDockTarget()
    setExiting('minimizing')
    minimizeTimeout.current = window.setTimeout(() => {
      minimizeTimeout.current = null
      minimizeWindow(desktopWindow.id)
    }, 340)
  }

  if (desktopWindow.minimized) return null

  const stopDrag = (event) => event.stopPropagation()

  return (
    <section
      ref={frameRef}
      className={`os-window ${desktopWindow.maximized ? 'is-maximized' : ''} ${dragging ? 'is-dragging' : ''} ${resizing ? 'is-resizing' : ''} ${entering ? 'is-entering' : ''} ${restoring ? 'is-restoring' : ''} ${motionCue || ''} ${exiting ? `is-${exiting}` : ''}`}
      style={{
        left: desktopWindow.x,
        top: desktopWindow.y,
        width: desktopWindow.width,
        height: desktopWindow.height,
        zIndex: desktopWindow.zIndex,
        '--win-accent': desktopWindow.color,
      }}
      onPointerDown={() => focusWindow(desktopWindow.id)}
      onKeyDown={handleWindowKeyDown}
      tabIndex={-1}
      aria-label={`${desktopWindow.title} window`}
    >
      <header
        className="window-titlebar"
        title="Drag to move · double-click to maximize · Alt+Left/Right to snap"
        onPointerDown={startDrag}
        onDoubleClick={handleMaximize}
      >
        <div className="window-title">
          <AppIcon appId={desktopWindow.appId} size="tiny" />
          <span>{desktopWindow.title}</span>
        </div>
        <div className="window-controls">
          <button type="button" className="window-snap" title="Snap left" onPointerDown={stopDrag} onClick={() => handleSnap('left')} aria-label="Snap window left">
            <PanelLeft size={14} />
          </button>
          <button type="button" className="window-snap" title="Snap right" onPointerDown={stopDrag} onClick={() => handleSnap('right')} aria-label="Snap window right">
            <PanelRight size={14} />
          </button>
          <button type="button" className="window-min" onPointerDown={stopDrag} onClick={animateMinimize} aria-label="Minimize window">
            <Minus size={15} strokeWidth={2.8} />
          </button>
          <button type="button" className="window-max" onPointerDown={stopDrag} onClick={handleMaximize} aria-label="Toggle maximize">
            <Square size={12} strokeWidth={2.8} />
          </button>
          <button type="button" className="window-close" onPointerDown={stopDrag} onClick={animateClose} aria-label="Close window">
            <X size={15} strokeWidth={2.8} />
          </button>
        </div>
      </header>
      <div className="window-content">
        <AppContent appId={desktopWindow.appId} />
      </div>
      {!desktopWindow.maximized && (
        <button
          type="button"
          className="window-resize"
          onPointerDown={startResize}
          aria-label="Resize window"
        />
      )}
    </section>
  )
}

export default OSWindow
