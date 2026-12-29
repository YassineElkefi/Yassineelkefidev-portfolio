/* eslint-disable react/prop-types */
import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import {
  Bell,
  ArrowUpRight,
  LogOut,
  Monitor,
  Search,
  Sparkles,
  Wifi,
  X,
} from 'lucide-react'
import AppIcon from './AppIcon'
import profileImage from '../assets/yassineELKEFIProfile.webp'
import OSWindow from './OSWindow'
import { useWindowManager } from './WindowManager'
import CommandPalette from './CommandPalette'
import SkinSwitcher from './SkinSwitcher'
import { APP_DEFINITIONS, getAppDefinition } from './appDefinitions'
import { useShellCopy } from './shellCopy'

const Desktop = ({ initialApp, onLogout, onSwitchExperience }) => {
  const { t, i18n } = useTranslation()
  const copy = useShellCopy()
  const [now, setNow] = useState(() => new Date())
  const [notice, setNotice] = useState('')
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [contextMenu, setContextMenu] = useState(null)
  const [systemMenuOpen, setSystemMenuOpen] = useState(false)
  const { windows, openWindow, focusWindow } = useWindowManager()
  const initialAppOpened = useRef(false)
  const apps = APP_DEFINITIONS.map((app) => ({ ...app, label: copy.appLabel(app.id) }))

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000)
    const handleShortcut = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setPaletteOpen(true)
      }
      if (event.key === 'Escape') {
        setPaletteOpen(false)
        setContextMenu(null)
        setSystemMenuOpen(false)
      }
    }
    window.addEventListener('keydown', handleShortcut)
    return () => {
      window.clearInterval(timer)
      window.removeEventListener('keydown', handleShortcut)
    }
  }, [])

  useEffect(() => {
    if (!initialApp || initialAppOpened.current) return
    const definition = getAppDefinition(initialApp)
    if (definition) {
      initialAppOpened.current = true
      openWindow({ ...definition, label: copy.appLabel(definition.id) })
    }
  }, [initialApp, openWindow, copy])

  const openContextMenu = (event) => {
    event.preventDefault()
    setSystemMenuOpen(false)
    setContextMenu({
      x: Math.min(event.clientX, window.innerWidth - 210),
      y: Math.min(event.clientY, window.innerHeight - 190),
    })
  }

  const launchApp = (app) => {
    openWindow(app)
    setNotice(copy.desktop.openedNotice(app.label))
  }

  const openById = (id) => {
    const app = apps.find((item) => item.id === id)
    if (app) launchApp(app)
  }

  return (
    <main
      className="desktop-screen"
      onContextMenu={openContextMenu}
      onPointerDown={(event) => {
        if (!event.target.closest('.desktop-context') && !event.target.closest('.system-dropdown')) {
          setContextMenu(null)
          setSystemMenuOpen(false)
        }
      }}
    >
      <div className="candy-wallpaper-decor" aria-hidden="true">
        <i className="blob blob-1" /><i className="blob blob-2" />
        <i className="blob blob-3" /><i className="blob blob-4" />
        <i className="doodle doodle-1">✳</i><i className="doodle doodle-2">★</i>
        <i className="doodle doodle-3">●</i><i className="doodle doodle-4">✦</i>
      </div>
      <div className="desktop-dots" aria-hidden="true" />

      <header className="system-bar">
        <div className="system-bar__left">
          <button className="system-brand" type="button" aria-label="YASSINE.OS system menu" onClick={() => setSystemMenuOpen((open) => !open)}>
            <span className="system-brand__mark">Y</span>
            <span className="system-brand__text">YASSINE.OS</span>
          </button>
          <nav className="system-menu" aria-label={t('os.desktop.applications')}>
            <button type="button" onClick={() => setSystemMenuOpen((open) => !open)}>{t('os.desktop.system')}</button>
            <button type="button" onClick={() => setPaletteOpen(true)}>{t('os.desktop.applications')}</button>
          </nav>
        </div>

        {systemMenuOpen && (
          <div className="system-dropdown" role="menu">
            <div className="system-dropdown-title"><Sparkles size={12} /> YASSINE.OS 2.0</div>
            <button type="button" onClick={() => { setSystemMenuOpen(false); onSwitchExperience() }}>
              <Monitor size={16} />
              <span>{t('os.desktop.switch_experience')}</span>
            </button>
            <button type="button" onClick={() => { setSystemMenuOpen(false); onLogout() }}>
              <LogOut size={16} />
              <span>{t('os.desktop.logout')}</span>
            </button>
          </div>
        )}

        <div className="system-status">
          <span className="availability"><i /> {t('os.desktop.available')}</span>
          <Wifi size={16} aria-label="Online" />
          <SkinSwitcher onSkinChange={(name) => setNotice(`${t('os.skins.switched')}: ${name}`)} />
          <button type="button" className="system-icon-btn" aria-label={t('os.desktop.search')} onClick={() => setPaletteOpen(true)}>
            <Search size={17} />
          </button>
          <button type="button" className="system-icon-btn" aria-label={t('os.desktop.notifications')} onClick={() => setNotice(copy.desktop.noNotifications)}>
            <Bell size={17} />
          </button>
          <time className="system-clock" dateTime={now.toISOString()}>
            {now.toLocaleTimeString(i18n.resolvedLanguage, { hour: '2-digit', minute: '2-digit' })}
          </time>
        </div>
      </header>

      <section className="desktop-shortcuts" aria-label={t('os.desktop.applications')}>
        {apps.map((app, index) => (
          <button
            className="desktop-shortcut"
            type="button"
            key={app.id}
            data-index={String(index + 1).padStart(2, '0')}
            data-app={app.id}
            onClick={() => launchApp(app)}
            aria-label={`${t('os.desktop.open')} ${app.label}`}
          >
            <AppIcon appId={app.id} />
            <span>{app.label}</span>
          </button>
        ))}
      </section>

      <aside className="desktop-widget" aria-label={copy.desktop.profile}>
        <div className="widget-top">
          <span className="widget-label"><Sparkles size={12} /> {copy.desktop.profile}</span>
          <span className="widget-star">★</span>
        </div>
        <div className="widget-person">
          <span className="widget-avatar"><img src={profileImage} alt="Yassine Elkefi" /></span>
          <div>
            <strong>{copy.desktop.greeting}</strong>
            <p>{t('os.desktop.role_short')}</p>
          </div>
        </div>
        <div className="widget-rule" />
        <div className="widget-status"><i /> {t('os.desktop.open_to_work')}</div>
        <p className="widget-note">{copy.desktop.currently}</p>
        <button type="button" className="widget-cta" onClick={() => openById('contact')}>
          <ArrowUpRight size={15} /> {copy.desktop.sayHi}
        </button>
      </aside>

      {notice && (
        <div className="desktop-notice" role="status">
          <Sparkles size={15} />
          <span>{notice}</span>
          <button type="button" onClick={() => setNotice('')} aria-label="Dismiss"><X size={15} /></button>
        </div>
      )}

      {contextMenu && (
        <div
          className="desktop-context"
          style={{ left: contextMenu.x, top: contextMenu.y }}
          role="menu"
        >
          <button type="button" onClick={() => { setContextMenu(null); setPaletteOpen(true) }}>
            <Search size={14} /> {t('os.context.open_palette')}
          </button>
          <button type="button" onClick={() => { setContextMenu(null); openById('about') }}>
            <AppIcon appId="about" size="tiny" /> {t('os.context.open_app', { app: apps[0].label })}
          </button>
          <button type="button" onClick={() => { setContextMenu(null); openById('projects') }}>
            <AppIcon appId="projects" size="tiny" /> {t('os.context.open_app', { app: apps[1].label })}
          </button>
          <button type="button" onClick={() => { setContextMenu(null); openById('settings') }}>
            <AppIcon appId="settings" size="tiny" /> {apps[7].label}
          </button>
        </div>
      )}

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} appRegistry={apps} />

      {windows.map((desktopWindow) => (
        <OSWindow key={desktopWindow.id} window={desktopWindow} />
      ))}

      <nav className="desktop-dock" aria-label="Application dock">
        {apps.slice(0, 7).map((app) => {
          const matchingWindow = windows.find((item) => item.appId === app.id)
          return (
            <button
              type="button"
              key={app.id}
              className={`dock-app ${matchingWindow ? 'is-open' : ''} ${matchingWindow?.minimized ? 'is-minimized' : ''}`}
              onClick={() => matchingWindow ? focusWindow(matchingWindow.id) : launchApp(app)}
              aria-label={`${t('os.desktop.open')} ${app.label}`}
              data-tooltip={app.label}
            >
              <AppIcon appId={app.id} size="dock" />
            </button>
          )
        })}
        <span className="dock-divider" />
        <button
          type="button"
          className={`dock-app ${windows.some((item) => item.appId === 'settings') ? 'is-open' : ''}`}
          onClick={() => {
            const settingsWindow = windows.find((item) => item.appId === 'settings')
            settingsWindow ? focusWindow(settingsWindow.id) : launchApp(apps[7])
          }}
          aria-label={`${t('os.desktop.open')} ${apps[7].label}`}
          data-tooltip={apps[7].label}
        >
          <AppIcon appId="settings" size="dock" />
        </button>
        <button type="button" className="dock-app dock-app--palette" onClick={() => setPaletteOpen(true)} aria-label={t('os.desktop.search')} data-tooltip={t('os.desktop.search')}>
          <Search size={20} strokeWidth={2.6} />
        </button>
      </nav>
    </main>
  )
}

export default Desktop
