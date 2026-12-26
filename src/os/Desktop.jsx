/* eslint-disable react/prop-types */
import { useEffect, useRef, useState } from 'react'
import profileImage from '../assets/yassineELKEFIProfile.webp'
import projectPreview from '../assets/projects/project-1.webp'
import {
  BriefcaseBusiness,
  FolderKanban,
  Mail,
  Settings,
  Terminal,
  UserRound,
  Cpu,
  FileText,
  Search,
  Bell,
  Wifi,
  Monitor,
} from 'lucide-react'
import OSWindow from './OSWindow'
import { useWindowManager } from './WindowManager'
import CommandPalette from './CommandPalette'
import { useTranslation } from 'react-i18next'
import { LogOut } from 'lucide-react'

const AppIcon = ({ app, Icon, dock = false }) => (
  <span
    className={`app-icon app-icon--${app.id} ${dock ? 'is-dock-icon' : ''}`}
    style={{ '--app-color': app.color }}
    aria-hidden="true"
  >
    {app.id === 'about' ? (
      <img src={profileImage} alt="" />
    ) : app.id === 'projects' ? (
      <span className="project-icon-cover">
        <img src={projectPreview} alt="" />
      </span>
    ) : app.id === 'terminal' ? (
      <>
        <span className="terminal-icon-bar"><i /><i /><i /></span>
        <Icon size={dock ? 20 : 26} strokeWidth={2.2} />
      </>
    ) : app.id === 'resume' ? (
      <>
        <span className="resume-icon-page">
          <Icon size={dock ? 24 : 30} strokeWidth={1.8} />
        </span>
        <span className="resume-icon-badge">PDF</span>
      </>
    ) : (
      <Icon size={dock ? 22 : 27} strokeWidth={1.9} />
    )}
  </span>
)

const appDefinitions = [
  { id: 'about', labelKey: 'os.apps.about', icon: UserRound, color: '#a3e635' },
  { id: 'projects', labelKey: 'os.apps.projects', icon: FolderKanban, color: '#38bdf8' },
  { id: 'experience', labelKey: 'os.apps.experience', icon: BriefcaseBusiness, color: '#f4a261' },
  { id: 'technology', labelKey: 'os.apps.technology', icon: Cpu, color: '#38bdf8' },
  { id: 'terminal', labelKey: 'os.apps.terminal', icon: Terminal, color: '#a3e635' },
  { id: 'contact', labelKey: 'os.apps.contact', icon: Mail, color: '#c4b5fd' },
  { id: 'resume', labelKey: 'os.apps.resume', icon: FileText, color: '#fb7185' },
  { id: 'settings', labelKey: 'os.apps.settings', icon: Settings, color: '#929d94' },
]

const Desktop = ({ initialApp, onLogout, onSwitchExperience }) => {
  const { t, i18n } = useTranslation()
  const [now, setNow] = useState(() => new Date())
  const [notice, setNotice] = useState('')
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [contextMenu, setContextMenu] = useState(null)
  const [systemMenuOpen, setSystemMenuOpen] = useState(false)
  const { windows, openWindow, focusWindow } = useWindowManager()
  const initialAppOpened = useRef(false)
  const apps = appDefinitions.map((app) => ({ ...app, label: t(app.labelKey) }))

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
    const appDefinition = appDefinitions.find((item) => item.id === initialApp)
    if (appDefinition) {
      initialAppOpened.current = true
      openWindow({ ...appDefinition, label: t(appDefinition.labelKey) })
    }
  }, [initialApp, openWindow, t])

  const openContextMenu = (event) => {
    event.preventDefault()
    setContextMenu({ x: Math.min(event.clientX, window.innerWidth - 190), y: Math.min(event.clientY, window.innerHeight - 170) })
  }

  const launchApp = (app) => {
    openWindow(app)
    setNotice(`${app.label} window opened`)
  }

  return (
    <main className="desktop-screen" onContextMenu={openContextMenu} onPointerDown={(event) => {
      if (!event.target.closest('.desktop-context')) setContextMenu(null)
    }}>
      <div className="desktop-grid" />
      <header className="system-bar">
        <button className="system-brand" type="button" aria-label="YASSINE.DEV system menu" onClick={() => setSystemMenuOpen((open) => !open)}>
          <span>Y</span> YASSINE.DEV
        </button>
        <nav className="system-menu" aria-label="System menu">
          <button type="button" onClick={() => setSystemMenuOpen((open) => !open)}>{t('os.desktop.system')}</button>
          <button type="button" onClick={() => setPaletteOpen(true)}>{t('os.desktop.applications')}</button>
          <button type="button" onClick={() => setNotice(t('os.desktop.workspace'))}>{t('os.desktop.workspace')}</button>
        </nav>
        {systemMenuOpen && (
          <div className="system-dropdown">
            <div className="system-dropdown-title">YASSINE.DEV</div>

            <button
              type="button"
              onClick={() => {
                setSystemMenuOpen(false)
                onSwitchExperience()
              }}
            >
              <Monitor size={14} />
              <span>Switch experience</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setSystemMenuOpen(false)
                onLogout()
              }}
            >
              <LogOut size={14} />
              <span>{t('os.desktop.logout')}</span>
            </button>
          </div>

        )}
        <div className="system-status">
          <span className="availability"><i /> {t('os.desktop.available')}</span>
          <Wifi size={14} aria-label="Online" />
          <button type="button" aria-label={t('os.desktop.search')} onClick={() => setPaletteOpen(true)}><Search size={15} /></button>
          <button type="button" aria-label={t('os.desktop.notifications')} onClick={() => setNotice(t('os.desktop.no_notifications'))}><Bell size={15} /></button>
          <time dateTime={now.toISOString()}>
            {now.toLocaleDateString(i18n.resolvedLanguage, { weekday: 'short', month: 'short', day: 'numeric' })}
            {' · '}
            {now.toLocaleTimeString(i18n.resolvedLanguage, { hour: '2-digit', minute: '2-digit' })}
          </time>
        </div>
      </header>

      <section className="desktop-shortcuts" aria-label={t('os.desktop.applications')}>
        {apps.map((app) => {
          const Icon = app.icon
          return (
            <button
              className="desktop-shortcut"
              type="button"
              key={app.id}
              onDoubleClick={() => launchApp(app)}
              onClick={() => launchApp(app)}
              aria-label={`${t('os.desktop.open')} ${app.label}`}
            >
              <AppIcon app={app} Icon={Icon} />
              <span>{app.label}</span>
            </button>
          )
        })}
      </section>

      <aside className="desktop-widget" aria-label={t('os.desktop.profile')}>
        <div className="widget-header">
          <span>{t('os.desktop.profile')}</span>
          <i />
        </div>
        <strong>Yassine Elkefi</strong>
        <p>Software Engineer</p>
        <div className="widget-rule" />
        <div className="widget-meta">
          <span>{t('os.desktop.status')}</span>
          <b>{t('os.desktop.open_to_work')}</b>
        </div>
      </aside>

      {notice && (
        <div className="desktop-notice" role="status">
          {notice}
          <button type="button" onClick={() => setNotice('')} aria-label="Dismiss">×</button>
        </div>
      )}

      {contextMenu && (
        <div
          className="desktop-context"
          style={{ left: contextMenu.x, top: contextMenu.y }}
          role="menu"
        >
          <button type="button" onClick={() => setPaletteOpen(true)}>{t('os.context.open_palette')}</button>
          <button type="button" onClick={() => launchApp(apps[0])}>{t('os.context.open_app', { app: apps[0].label })}</button>
          <button type="button" onClick={() => launchApp(apps[1])}>{t('os.context.open_app', { app: apps[1].label })}</button>
          <button type="button" onClick={() => launchApp(apps[7])}>{apps[7].label}</button>
        </div>
      )}

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} appRegistry={apps} />

      {windows.map((desktopWindow) => (
        <OSWindow key={desktopWindow.id} window={desktopWindow} />
      ))}

      <nav className="desktop-dock" aria-label="Application dock">
        {apps.slice(0, 7).map((app) => {
          const Icon = app.icon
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
              <AppIcon app={app} Icon={Icon} dock />
            </button>
          )
        })}
        <span className="dock-divider" />
        <button type="button" className={`dock-app ${windows.some((item) => item.appId === 'settings') ? 'is-open' : ''}`} style={{ '--app-color': apps[7].color }} onClick={() => {
          const settingsWindow = windows.find((item) => item.appId === 'settings')
          settingsWindow ? focusWindow(settingsWindow.id) : launchApp(apps[7])
        }} aria-label={`${t('os.desktop.open')} ${apps[7].label}`} data-tooltip={apps[7].label}>
          <AppIcon app={apps[7]} Icon={Settings} dock />
        </button>
      </nav>
    </main>
  )
}

export default Desktop
