/* eslint-disable react/prop-types */
import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { playSystemSound } from './systemSound'

const WindowContext = createContext(null)

export const useWindowManager = () => {
  const context = useContext(WindowContext)
  if (!context) throw new Error('useWindowManager must be used inside WindowManager')
  return context
}

export const WindowManager = ({ children }) => {
  const [windows, setWindows] = useState([])
  const [highestZ, setHighestZ] = useState(100)

  const focusWindow = useCallback((windowId) => {
    setHighestZ((z) => {
      const nextZ = z + 1
      setWindows((items) => items.map((item) =>
        item.id === windowId
          ? { ...item, zIndex: nextZ, minimized: false, justRestored: item.minimized ? true : item.justRestored }
          : item,
      ))
      return nextZ
    })
  }, [])

  const openWindow = useCallback((app) => {
    setWindows((items) => {
      const existing = items.find((item) => item.appId === app.id)
      if (existing) {
        const nextZ = highestZ + 1
        setHighestZ(nextZ)
        playSystemSound(localStorage.getItem('yassine-sound') === 'true', 'open')
        return items.map((item) => item.id === existing.id
          ? { ...item, minimized: false, zIndex: nextZ, justRestored: item.minimized ? true : item.justRestored }
          : item)
      }

      const index = items.length
      const nextZ = highestZ + 1
      setHighestZ(nextZ)
      playSystemSound(localStorage.getItem('yassine-sound') === 'true', 'open')
      const width = Math.min(
        980,
        Math.max(620, window.innerWidth - (window.innerWidth < 760 ? 24 : 96)),
      )
      const height = Math.min(
        660,
        Math.max(420, window.innerHeight - (window.innerWidth < 760 ? 136 : 170)),
      )
      return [
        ...items,
        {
          id: `${app.id}-${Date.now()}`,
          appId: app.id,
          title: app.label,
          color: app.color,
          Icon: app.icon,
          x: Math.max(
            12,
            Math.min(
              window.innerWidth - width - 12,
              (window.innerWidth - width) / 2 + (index % 5) * 24,
            ),
          ),
          y: Math.max(
            66,
            Math.min(
              window.innerHeight - height - 78,
              (window.innerHeight - height - 54) / 2 + (index % 5) * 18,
            ),
          ),
          width,
          height,
          previous: null,
          maximized: false,
          minimized: false,
          zIndex: nextZ,
        },
      ]
    })
  }, [highestZ])

  const closeWindow = useCallback((windowId) => {
    playSystemSound(localStorage.getItem('yassine-sound') === 'true', 'close')
    setWindows((items) => items.filter((item) => item.id !== windowId))
  }, [])

  const minimizeWindow = useCallback((windowId) => {
    playSystemSound(localStorage.getItem('yassine-sound') === 'true', 'minimize')
    setWindows((items) => items.map((item) =>
      item.id === windowId ? { ...item, minimized: true } : item,
    ))
  }, [])

  const toggleMaximize = useCallback((windowId) => {
    playSystemSound(localStorage.getItem('yassine-sound') === 'true', 'maximize')
    setWindows((items) => items.map((item) => {
      if (item.id !== windowId) return item
      if (item.maximized) {
        const previous = item.previous
        return previous
          ? { ...item, ...previous, previous: null, maximized: false }
          : { ...item, maximized: false }
      }
      return {
        ...item,
        previous: { x: item.x, y: item.y, width: item.width, height: item.height },
        x: 12,
        y: 66,
        width: typeof window === 'undefined' ? item.width : window.innerWidth - 24,
        height: typeof window === 'undefined' ? item.height : window.innerHeight - 136,
        maximized: true,
      }
    }))
  }, [])

  const moveWindow = useCallback((windowId, position) => {
    setWindows((items) => items.map((item) =>
      item.id === windowId ? { ...item, ...position } : item,
    ))
  }, [])

  const resizeWindow = useCallback((windowId, size) => {
    setWindows((items) => items.map((item) =>
      item.id === windowId ? { ...item, ...size } : item,
    ))
  }, [])

  const clearRestored = useCallback((windowId) => {
    setWindows((items) => items.map((item) =>
      item.id === windowId && item.justRestored ? { ...item, justRestored: false } : item,
    ))
  }, [])

  const snapWindow = useCallback((windowId, position) => {
    playSystemSound(localStorage.getItem('yassine-sound') === 'true', 'snap')
    setWindows((items) => items.map((item) => {
      if (item.id !== windowId) return item
      const width = Math.max(420, (window.innerWidth - 36) / 2)
      const edge = position === 'left' ? 12 : window.innerWidth - width - 12
      return {
        ...item,
        x: edge,
        y: 66,
        width,
        height: window.innerHeight - 136,
        maximized: false,
      }
    }))
  }, [])

  const value = useMemo(() => ({
    windows,
    openWindow,
    closeWindow,
    minimizeWindow,
    toggleMaximize,
    focusWindow,
    moveWindow,
    resizeWindow,
    snapWindow,
    clearRestored,
  }), [windows, openWindow, closeWindow, minimizeWindow, toggleMaximize, focusWindow, moveWindow, resizeWindow, snapWindow, clearRestored])

  return (
    <WindowContext.Provider value={value}>
      {children}
    </WindowContext.Provider>
  )
}
