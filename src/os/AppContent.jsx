// /* eslint-disable react/prop-types */
// import { useEffect, useRef, useState } from 'react'
// import { useTranslation } from 'react-i18next'
// import {
//   ArrowUpRight,
//   ChevronLeft,
//   ChevronRight,
//   Download,
//   ExternalLink,
//   Images,
//   Mail,
//   MapPin,
//   Monitor,
//   Phone,
//   X,
// } from 'lucide-react'
// import { FaGithub, FaLinkedin } from 'react-icons/fa'
// import { CONTACT, EXPERIENCES, PERSONAL_PROJECTS, PROJECTS } from '../constants'
// import resumeEn from '../assets/resumeEN.pdf'
// import resumeFr from '../assets/resumeFR.pdf'
// import profileImage from '../assets/yassineELKEFIProfile.webp'
// import { playSystemSound } from './systemSound'
// import { useTheme } from '../context/ThemeContext'

// const TECH_STACK = [
//   { name: 'TypeScript', category: 'Frontend', level: 'Advanced' },
//   { name: 'React', category: 'Frontend', level: 'Advanced' },
//   { name: 'Next.js', category: 'Frontend', level: 'Advanced' },
//   { name: 'Angular', category: 'Frontend', level: 'Advanced' },
//   { name: 'Tailwind CSS', category: 'Frontend', level: 'Advanced' },
//   { name: 'NestJS', category: 'Backend', level: 'Advanced' },
//   { name: 'Node.js', category: 'Backend', level: 'Advanced' },
//   { name: 'GraphQL', category: 'API', level: 'Advanced' },
//   { name: 'PostgreSQL', category: 'Database', level: 'Working' },
//   { name: 'MongoDB', category: 'Database', level: 'Advanced' },
//   { name: 'Flutter', category: 'Mobile', level: 'Advanced' },
//   { name: 'Docker', category: 'DevOps', level: 'Working' },
//   { name: 'Git', category: 'Tooling', level: 'Advanced' },
// ]

// const MUSLIM_COUNTRIES = new Set([
//   'AF','AL','DZ','AZ','BH','BD','BJ','BF','BN','CM','TD','KM',
//   'DJ','EG','GN','GW','GY','ID','IR','IQ','JO','KZ','KW','KG',
//   'LB','LY','MY','MV','ML','MR','MA','MZ','NE','NG','OM','PK',
//   'PS','QA','SA','SN','SL','SO','SD','SR','SY','TJ','TZ','TG',
//   'TN','TR','TM','UG','AE','UZ','YE','LR','GM','CI','GA',
// ])

// const SectionHeading = ({ eyebrow, title }) => (
//   <header className="app-heading">
//     <span>{eyebrow}</span>
//     <h2>{title}</h2>
//   </header>
// )

// const AboutApp = () => {
//   const { t } = useTranslation()
//   return (
//     <div className="app-scroll app-about">
//       <SectionHeading eyebrow={t('os.about.eyebrow')} title={t('about.heading_1')} />
//       <div className="about-app-grid">
//         <img src={profileImage} alt="Yassine Elkefi" />
//         <div>
//           <p className="app-lead">{t('about.body')}</p>
//           <blockquote>&ldquo;{t('os.about.quote')}&rdquo;</blockquote>
//           <div className="about-signals">
//             <div><b>{t('os.about.fullstack')}</b><span>{t('os.about.web_mobile')}</span></div>
//             <div><b>{t('os.about.engineering')}</b><span>{t('os.about.architecture')}</span></div>
//             <div><b>{t('os.about.problem_solver')}</b><span>{t('os.about.technical_thinking')}</span></div>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }

// const ProjectPreview = ({ project, type, onClose }) => {
//   const { t } = useTranslation()
//   const [slide, setSlide] = useState(0)
//   const [loading, setLoading] = useState(true)
//   const title = t(`${project.demoNamespace}.${project.i18nKey}.title`)

//   useEffect(() => {
//     setSlide(0)
//     setLoading(true)
//   }, [project])

//   useEffect(() => {
//     if (type !== 'slideshow') return
//     const handler = (event) => {
//       if (event.key === 'Escape') onClose()
//       if (event.key === 'ArrowLeft') setSlide((value) => (value - 1 + project.screenshots.length) % project.screenshots.length)
//       if (event.key === 'ArrowRight') setSlide((value) => (value + 1) % project.screenshots.length)
//     }
//     window.addEventListener('keydown', handler)
//     return () => window.removeEventListener('keydown', handler)
//   }, [type, project, onClose])

//   if (type === 'slideshow') {
//     const screenshots = project.screenshots || []
//     if (!screenshots.length) return null
//     return (
//       <div className="project-preview project-slideshow" role="dialog" aria-label={`${title} screenshots`}>
//         <header>
//           <div><Images size={16} /><b>{title}</b></div>
//           <button type="button" onClick={onClose} aria-label="Close preview"><X size={16} /></button>
//         </header>
//         <div className="slideshow-stage">
//           <img src={screenshots[slide]} alt={t('os.projects.screenshot_alt', { title, number: slide + 1 })} />
//           {screenshots.length > 1 && (
//             <>
//               <button type="button" className="slideshow-prev" onClick={() => setSlide((slide - 1 + screenshots.length) % screenshots.length)} aria-label="Previous screenshot"><ChevronLeft size={18} /></button>
//               <button type="button" className="slideshow-next" onClick={() => setSlide((slide + 1) % screenshots.length)} aria-label="Next screenshot"><ChevronRight size={18} /></button>
//             </>
//           )}
//         </div>
//         <footer>
//           {screenshots.map((_, index) => (
//             <button type="button" key={index} className={index === slide ? 'active' : ''} onClick={() => setSlide(index)} aria-label={`Screenshot ${index + 1}`} />
//           ))}
//           <span>{slide + 1} / {screenshots.length}</span>
//         </footer>
//       </div>
//     )
//   }

//   return (
//     <div className="project-preview project-live" role="dialog" aria-label={`${title} live preview`}>
//       <header>
//         <div><Monitor size={16} /><b>{title}</b><span>{project.demoUrl}</span></div>
//         <div>
//           <a href={project.demoUrl} target="_blank" rel="noreferrer" title={t('os.projects.open_browser')}><ExternalLink size={15} /></a>
//           <button type="button" onClick={onClose} aria-label="Close preview"><X size={16} /></button>
//         </div>
//       </header>
//       {loading && <div className="preview-loading"><span /><b>{t('os.projects.loading')}</b></div>}
//       <iframe
//         src={project.demoUrl}
//         title={`${title} live preview`}
//         onLoad={() => setLoading(false)}
//         sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
//       />
//     </div>
//   )
// }

// const ProjectCard = ({ project, namespace, featured = false, onPreview }) => {
//   const { t } = useTranslation()
//   const Icon = project.icon
//   return (
//     <article className={`project-card ${featured ? 'featured' : ''}`}>
//       {project.image && <img src={project.image} alt="" />}
//       <div className="project-card-copy">
//         <div className="project-card-top">
//           <Icon size={18} style={{ color: project.accent }} />
//           <span>{project.tag}</span>
//         </div>
//         <h3>{t(`${namespace}.${project.i18nKey}.title`)}</h3>
//         <p>{t(`${namespace}.${project.i18nKey}.description`)}</p>
//         <div className="project-tags">
//           {project.technologies.slice(0, 5).map((technology) => (
//             <span key={technology}>{technology}</span>
//           ))}
//         </div>
//         <div className="project-actions">
//           {project.status !== 'private' && project.githubRepo && (
//             <a href={project.githubRepo} target="_blank" rel="noreferrer"><FaGithub size={14} /> {t('os.projects.source')}</a>
//           )}
//           {project.demo && (
//             <button type="button" onClick={() => onPreview(project, project.demo)}>
//               {project.demo === 'live' ? <Monitor size={14} /> : <Images size={14} />}
//               {project.demo === 'live' ? t('os.projects.live_preview') : t('os.projects.screenshots')}
//             </button>
//           )}
//         </div>
//       </div>
//     </article>
//   )
// }

// const ProjectsApp = () => {
//   const { t } = useTranslation()
//   const [preview, setPreview] = useState(null)
//   const [visibleProjects, setVisibleProjects] = useState([
//     ...PERSONAL_PROJECTS,
//     ...PROJECTS,
//   ])

//   useEffect(() => {
//     let active = true

//     fetch('/api/geo')
//       .then((response) => {
//         if (!response.ok) throw new Error('Geo endpoint unavailable')
//         return response.json()
//       })
//       .then(({ countryCode }) => {
//         if (!active) return
//         if (!MUSLIM_COUNTRIES.has(countryCode)) {
//           setVisibleProjects((projects) =>
//             projects.filter((project) => project.i18nKey !== 'islami'),
//           )
//         }
//       })
//       .catch(() => {})

//     return () => {
//       active = false
//     }
//   }, [])

//   const combined = visibleProjects.map((project) => ({
//     ...project,
//     demoNamespace: PERSONAL_PROJECTS.includes(project) ? 'personal_projects.items' : 'projects.items',
//   }))

//   return (
//     <div className="app-scroll project-app">
//       <SectionHeading eyebrow={t('os.projects.eyebrow')} title={t('os.projects.heading')} />
//       <div className="project-grid">
//         {combined.map((project) =>
//           <ProjectCard
//             key={`${project.demoNamespace}-${project.i18nKey}`}
//             project={project}
//             namespace={project.demoNamespace}
//             featured={project.featured}
//             onPreview={(item, type) => setPreview({ project: item, type })}
//           />,
//         )}
//       </div>
//       {preview && (
//         <ProjectPreview
//           project={preview.project}
//           type={preview.type}
//           onClose={() => setPreview(null)}
//         />
//       )}
//     </div>
//   )
// }

// const TechnologyApp = () => {
//   const { t } = useTranslation()
//   const [selected, setSelected] = useState(TECH_STACK[0])
//   const categories = [...new Set(TECH_STACK.map((item) => item.category))]

//   return (
//     <div className="tech-app app-scroll">
//       <SectionHeading eyebrow={t('os.technology.eyebrow')} title={t('os.technology.heading')} />
//       <div className="tech-layout">
//         <aside className="tech-list">
//           {categories.map((category) => (
//             <div key={category}>
//               <span className="tech-category">{category}</span>
//               {TECH_STACK.filter((item) => item.category === category).map((item) => (
//                 <button
//                   type="button"
//                   key={item.name}
//                   className={selected.name === item.name ? 'active' : ''}
//                   onClick={() => setSelected(item)}
//                 >
//                   {item.name}<small>{item.level}</small>
//                 </button>
//               ))}
//             </div>
//           ))}
//         </aside>
//         <section className="tech-detail">
//           <span>{t('os.technology.selected')}</span>
//           <h3>{selected.name}</h3>
//           <p>{selected.category} technology used across Yassine Elkefi&apos;s verified portfolio projects.</p>
//           <div className="tech-status"><i /> {selected.level}</div>
//         </section>
//       </div>
//     </div>
//   )
// }

// const ExperienceApp = () => {
//   const { t } = useTranslation()
//   return (
//     <div className="app-scroll">
//       <SectionHeading eyebrow={t('os.experience.eyebrow')} title={t('os.experience.heading')} />
//       <div className="experience-log">
//         {EXPERIENCES.map((experience, index) => (
//           <article key={experience.i18nKey} style={{ '--experience-color': experience.color }}>
//             <div className="commit-node">{String(EXPERIENCES.length - index).padStart(2, '0')}</div>
//             <div className="commit-copy">
//               <div className="commit-meta">
//                 <time>{t(`experience.items.${experience.i18nKey}.year`)}</time>
//                 <span>{t(`experience.items.${experience.i18nKey}.company`)}</span>
//               </div>
//               <h3>{t(`experience.items.${experience.i18nKey}.role`)}</h3>
//               <p>{t(`experience.items.${experience.i18nKey}.description`)}</p>
//               <div className="project-tags">
//                 {experience.technologies.map((technology) => <span key={technology}>{technology}</span>)}
//               </div>
//             </div>
//           </article>
//         ))}
//       </div>
//     </div>
//   )
// }

// const TERMINAL_COMMANDS = [
//   'help', 'whoami', 'about', 'projects', 'projects --featured', 'projects open',
//   'stack', 'experience', 'contact', 'resume', 'clear', 'exit',
// ]

// const TerminalApp = () => {
//   const [lines, setLines] = useState([
//     { text: 'YASSINE.DEV terminal v1.0.0', tone: 'accent' },
//     { text: 'Type "help" to list available commands.', tone: 'muted' },
//   ])
//   const [command, setCommand] = useState('')
//   const [history, setHistory] = useState([])
//   const [historyIndex, setHistoryIndex] = useState(-1)
//   const inputRef = useRef(null)

//   const execute = (raw) => {
//     const value = raw.trim()
//     if (!value) return
//     setHistory((items) => [...items, value])
//     setHistoryIndex(-1)
//     if (value === 'clear') {
//       setLines([])
//       return
//     }
//     if (value === 'exit') {
//       setLines((items) => [...items, { text: 'Use the window close control to exit terminal.', tone: 'muted' }])
//       return
//     }

//     const output = {
//       help: 'help · whoami · about · projects · projects --featured · stack · experience · contact · resume · clear · exit',
//       whoami: 'Yassine Elkefi — Software Engineer / Full-Stack Developer',
//       about: 'I enjoy understanding the systems behind the code.',
//       projects: `${PROJECTS.length} professional projects · ${PERSONAL_PROJECTS.length} personal projects`,
//       'projects --featured': 'Portfolio · LexiQ · Expenza · XAMPP Control Panel',
//       stack: 'React · Next.js · TypeScript · NestJS · Node.js · GraphQL · PostgreSQL · MongoDB · Flutter',
//       experience: `${EXPERIENCES.length} verified professional experiences`,
//       contact: `${CONTACT.email}`,
//       resume: 'English and French CVs are available in the Resume app.',
//     }[value]

//     setLines((items) => [
//       ...items,
//       { text: `root@yassine:~$ ${value}`, tone: 'command' },
//       { text: output || `command not found: ${value}`, tone: output ? 'output' : 'error' },
//     ])
//   }

//   const handleKeyDown = (event) => {
//     if (event.key === 'Enter') {
//       execute(command)
//       setCommand('')
//     }
//     if (event.key === 'ArrowUp') {
//       event.preventDefault()
//       const next = history.length - 1 - Math.max(0, historyIndex)
//       if (next >= 0) {
//         setHistoryIndex((index) => index + 1)
//         setCommand(history[next] || '')
//       }
//     }
//     if (event.key === 'Tab') {
//       event.preventDefault()
//       const match = TERMINAL_COMMANDS.find((item) => item.startsWith(command))
//       if (match) setCommand(match)
//     }
//   }

//   return (
//     <div className="terminal-app" onClick={() => inputRef.current?.focus()}>
//       <div className="terminal-lines" aria-live="polite">
//         {lines.map((line, index) => (
//           <div className={`terminal-line ${line.tone}`} key={`${line.text}-${index}`}>{line.text}</div>
//         ))}
//         <label className="terminal-input">
//           <span>root@yassine:~$</span>
//           <input
//             ref={inputRef}
//             value={command}
//             onChange={(event) => setCommand(event.target.value)}
//             onKeyDown={handleKeyDown}
//             aria-label="Terminal command"
//             autoComplete="off"
//           />
//         </label>
//       </div>
//     </div>
//   )
// }

// const ContactApp = () => {
//   const { t } = useTranslation()
//   return (
//     <div className="app-scroll app-contact">
//       <SectionHeading eyebrow={t('os.contact.eyebrow')} title={t('os.contact.heading')} />
//       <div className="connection-status"><span /><b>{t('os.contact.status')}</b> {t('os.contact.waiting')}</div>
//       <div className="contact-grid">
//         <a href={`mailto:${CONTACT.email}`}><Mail size={20} /><div><small>Email</small><b>{CONTACT.email}</b></div><ArrowUpRight size={15} /></a>
//         <a href="https://www.linkedin.com/in/yassine-elkefi/" target="_blank" rel="noreferrer"><FaLinkedin size={20} /><div><small>LinkedIn</small><b>Yassine Elkefi</b></div><ArrowUpRight size={15} /></a>
//         <a href="https://github.com/YassineElkefi" target="_blank" rel="noreferrer"><FaGithub size={20} /><div><small>GitHub</small><b>YassineElkefi</b></div><ArrowUpRight size={15} /></a>
//         <div className="contact-static"><MapPin size={20} /><div><small>{t('os.contact.location')}</small><b>{CONTACT.address}</b></div></div>
//         <div className="contact-static"><Phone size={20} /><div><small>{t('os.contact.phone')}</small><b>{CONTACT.phoneNo.join(' · ')}</b></div></div>
//       </div>
//     </div>
//   )
// }

// const ResumeApp = () => {
//   const { t } = useTranslation()
//   return (
//     <div className="app-scroll resume-app">
//       <SectionHeading eyebrow={t('os.resume.eyebrow')} title={t('os.resume.heading')} />
//       <div className="resume-layout">
//         <div className="resume-preview">
//           <div className="resume-page">
//             <img src={profileImage} alt="" />
//             <h3>Yassine Elkefi</h3>
//             <p>{t('os.resume.role')}</p>
//             <div className="resume-summary">
//               Full-stack and mobile development experience across React, Next.js, Angular, NestJS, Node.js, databases, and cloud-oriented tooling.
//             </div>
//           </div>
//         </div>
//         <aside className="resume-actions">
//           <span>{t('os.resume.documents')}</span>
//           <a href={resumeEn} target="_blank" rel="noreferrer"><Download size={16} /> {t('os.resume.english')}</a>
//           <a href={resumeFr} target="_blank" rel="noreferrer"><Download size={16} /> {t('os.resume.french')}</a>
//         </aside>
//       </div>
//     </div>
//   )
// }

// const SettingsApp = () => {
//   const { theme, setThemeMode } = useTheme()
//   const { t, i18n } = useTranslation()
//   const [reducedMotion, setReducedMotion] = useState(localStorage.getItem('yassine-reduced-motion') === 'true')
//   const [animations, setAnimations] = useState(localStorage.getItem('yassine-animations') !== 'false')
//   const [sound, setSound] = useState(localStorage.getItem('yassine-sound') === 'true')

//   useEffect(() => {
//     localStorage.setItem('yassine-reduced-motion', String(reducedMotion))
//     document.documentElement.classList.toggle('reduce-motion', reducedMotion)
//   }, [reducedMotion])

//   useEffect(() => {
//     localStorage.setItem('yassine-animations', String(animations))
//     document.documentElement.classList.toggle('disable-animations', !animations)
//   }, [animations])

//   useEffect(() => {
//     localStorage.setItem('yassine-sound', String(sound))
//   }, [sound])

//   const resetSession = () => {
//     sessionStorage.removeItem('yassine-os-booted')
//     window.location.reload()
//   }

//   return (
//     <div className="app-scroll settings-app">
//       <SectionHeading eyebrow={t('os.settings.eyebrow')} title={t('os.settings.heading')} />
//       <div className="setting-row">
//         <div><b>{t('os.settings.theme')}</b><span>{t('os.settings.theme_desc')}</span></div>
//         <div className="theme-options" role="group" aria-label={t('os.settings.theme')}>
//           <button type="button" className={theme === 'dark' ? 'active' : ''} onClick={() => setThemeMode('dark')}><span className="theme-swatch dark" /> {t('os.settings.dark')}</button>
//           <button type="button" className={theme === 'light' ? 'active' : ''} onClick={() => setThemeMode('light')}><span className="theme-swatch light" /> {t('os.settings.light')}</button>
//         </div>
//       </div>
//       <div className="setting-row">
//         <div><b>{t('os.settings.language')}</b><span>{t('os.settings.language_desc')}</span></div>
//         <div className="language-options" role="group" aria-label={t('os.settings.language')}>
//           {[['en','EN'],['fr','FR'],['ar','AR']].map(([code, label]) => (
//             <button type="button" key={code} className={i18n.language?.slice(0,2) === code ? 'active' : ''} onClick={() => i18n.changeLanguage(code)}>{label}</button>
//           ))}
//         </div>
//       </div>
//       <div className="setting-row">
//         <div><b>{t('os.settings.reduced_motion')}</b><span>{t('os.settings.reduced_motion_desc')}</span></div>
//         <button type="button" className={reducedMotion ? 'toggle active' : 'toggle'} onClick={() => setReducedMotion((value) => !value)} aria-label="Toggle reduced motion"><i /></button>
//       </div>
//       <div className="setting-row">
//         <div><b>{t('os.settings.animations')}</b><span>{t('os.settings.animations_desc')}</span></div>
//         <button type="button" className={animations ? 'toggle active' : 'toggle'} onClick={() => setAnimations((value) => !value)} aria-label="Toggle interface animations"><i /></button>
//       </div>
//       <div className="setting-row">
//         <div><b>{t('os.settings.sound')}</b><span>{t('os.settings.sound_desc')}</span></div>
//         <button type="button" className={sound ? 'toggle active' : 'toggle'} onClick={() => {
//           const next = !sound
//           setSound(next)
//           playSystemSound(next, 'open')
//         }} aria-label="Toggle system sound"><i /></button>
//       </div>
//       <div className="setting-row">
//         <div><b>{t('os.settings.reset')}</b><span>{t('os.settings.reset_desc')}</span></div>
//         <button type="button" className="reset-button" onClick={resetSession}>{t('os.settings.reset_button')}</button>
//       </div>
//     </div>
//   )
// }

// export const AppContent = ({ appId }) => {
//   switch (appId) {
//     case 'about': return <AboutApp />
//     case 'projects': return <ProjectsApp />
//     case 'technology': return <TechnologyApp />
//     case 'experience': return <ExperienceApp />
//     case 'terminal': return <TerminalApp />
//     case 'contact': return <ContactApp />
//     case 'resume': return <ResumeApp />
//     case 'settings': return <SettingsApp />
//     default: return null
//   }
// }

/* eslint-disable react/prop-types */
import { useEffect, useRef, useState, useCallback } from 'react'
import { useTranslation } from 'react-i18next'
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  Images,
  Mail,
  MapPin,
  Monitor,
  Phone,
  X,
  ZoomIn,
} from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { CONTACT, EXPERIENCES, PERSONAL_PROJECTS, PROJECTS } from '../constants'
import resumeEn from '../assets/resumeEN.pdf'
import resumeFr from '../assets/resumeFR.pdf'
import profileImage from '../assets/about.webp'
import { playSystemSound } from './systemSound'
import { useTheme } from '../context/ThemeContext'

const TECH_STACK = [
  { name: 'TypeScript', category: 'Frontend', level: 'Advanced' },
  { name: 'React', category: 'Frontend', level: 'Advanced' },
  { name: 'Next.js', category: 'Frontend', level: 'Advanced' },
  { name: 'Angular', category: 'Frontend', level: 'Advanced' },
  { name: 'Tailwind CSS', category: 'Frontend', level: 'Advanced' },
  { name: 'NestJS', category: 'Backend', level: 'Advanced' },
  { name: 'Node.js', category: 'Backend', level: 'Advanced' },
  { name: 'GraphQL', category: 'API', level: 'Advanced' },
  { name: 'PostgreSQL', category: 'Database', level: 'Working' },
  { name: 'MongoDB', category: 'Database', level: 'Advanced' },
  { name: 'Flutter', category: 'Mobile', level: 'Advanced' },
  { name: 'Docker', category: 'DevOps', level: 'Working' },
  { name: 'Git', category: 'Tooling', level: 'Advanced' },
]

const MUSLIM_COUNTRIES = new Set([
  'AF','AL','DZ','AZ','BH','BD','BJ','BF','BN','CM','TD','KM',
  'DJ','EG','GN','GW','GY','ID','IR','IQ','JO','KZ','KW','KG',
  'LB','LY','MY','MV','ML','MR','MA','MZ','NE','NG','OM','PK',
  'PS','QA','SA','SN','SL','SO','SD','SR','SY','TJ','TZ','TG',
  'TN','TR','TM','UG','AE','UZ','YE','LR','GM','CI','GA',
])

/* ─── About ─────────────────────────────────────────────────── */
const AboutApp = () => {
  const { t } = useTranslation()
  return (
    <div className="app2-about">
      <div className="about2-hero">
        <div className="about2-img-wrap">
          <img src={profileImage} alt="Yassine Elkefi" />
          <div className="about2-status">
            <span className="about2-dot" />
            Available for work
          </div>
        </div>
        <div className="about2-intro">
          <p className="about2-eyebrow">{t('os.about.eyebrow')}</p>
          <h2 className="about2-name">{t('about.heading_1')}</h2>
          <p className="about2-lead">{t('about.body')}</p>
          <blockquote className="about2-quote">
            &ldquo;{t('os.about.quote')}&rdquo;
          </blockquote>
        </div>
      </div>
      <div className="about2-pillars">
        <div className="about2-pillar">
          <span className="pillar-num">01</span>
          <strong>{t('os.about.fullstack')}</strong>
          <span>{t('os.about.web_mobile')}</span>
        </div>
        <div className="about2-pillar">
          <span className="pillar-num">02</span>
          <strong>{t('os.about.engineering')}</strong>
          <span>{t('os.about.architecture')}</span>
        </div>
        <div className="about2-pillar">
          <span className="pillar-num">03</span>
          <strong>{t('os.about.problem_solver')}</strong>
          <span>{t('os.about.technical_thinking')}</span>
        </div>
      </div>
    </div>
  )
}

/* ─── Projects ───────────────────────────────────────────────── */
const Lightbox = ({ project, slide, total, onClose, onPrev, onNext, setSlide }) => {
  const { t } = useTranslation()
  const title = t(`${project.demoNamespace}.${project.i18nKey}.title`)
  const screenshots = project.screenshots || []

  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onPrev()
      if (e.key === 'ArrowRight') onNext()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose, onPrev, onNext])

  return (
    <div className="lb-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label={`${title} screenshots`}>
      <div className="lb-shell" onClick={(e) => e.stopPropagation()}>
        {/* header */}
        <div className="lb-header">
          <div className="lb-title">
            <Images size={13} />
            <span>{title}</span>
            <small>{slide + 1} / {total}</small>
          </div>
          <button className="lb-close" onClick={onClose} aria-label="Close"><X size={15} /></button>
        </div>

        {/* stage */}
        <div className="lb-stage">
          {screenshots.length > 1 && (
            <button className="lb-arrow lb-arrow-l" onClick={onPrev} aria-label="Previous">
              <ChevronLeft size={22} />
            </button>
          )}
          <div className="lb-img-wrap">
            <img
              key={slide}
              src={screenshots[slide]}
              alt={t('os.projects.screenshot_alt', { title, number: slide + 1 })}
              className="lb-img"
            />
          </div>
          {screenshots.length > 1 && (
            <button className="lb-arrow lb-arrow-r" onClick={onNext} aria-label="Next">
              <ChevronRight size={22} />
            </button>
          )}
        </div>

        {/* filmstrip */}
        {screenshots.length > 1 && (
          <div className="lb-film">
            {screenshots.map((src, i) => (
              <button
                key={i}
                className={`lb-thumb ${i === slide ? 'lb-thumb-active' : ''}`}
                onClick={() => setSlide(i)}
                aria-label={t('os.projects.screenshot_alt', { title, number: i + 1 })}
              >
                <img src={src} alt="" />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

const LivePreview = ({ project, onClose }) => {
  const { t } = useTranslation()
  const [loading, setLoading] = useState(true)
  const title = t(`${project.demoNamespace}.${project.i18nKey}.title`)

  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  return (
    <div className="live-overlay">
      <div className="live-bar">
        <div className="live-bar-left">
          <Monitor size={12} />
          <span>{title}</span>
          <span className="live-url">{project.demoUrl}</span>
        </div>
        <div className="live-bar-right">
          <a href={project.demoUrl} target="_blank" rel="noreferrer" title={t('os.projects.open_browser')}>
            <ExternalLink size={13} />
          </a>
          <button onClick={onClose} aria-label="Close"><X size={14} /></button>
        </div>
      </div>
      {loading && (
        <div className="live-loading">
          <div className="live-spin" />
          <span>{t('os.projects.loading')}</span>
        </div>
      )}
      <iframe
        src={project.demoUrl}
        title={`${title} live preview`}
        onLoad={() => setLoading(false)}
        sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
      />
    </div>
  )
}

const ProjectCard2 = ({ project, namespace, featured, onPreview }) => {
  const { t } = useTranslation()
  const Icon = project.icon
  const title = t(`${namespace}.${project.i18nKey}.title`)
  return (
    <article className={`pc2 ${featured ? 'pc2-featured' : ''}`}>
      {project.demo && (
        <button
          type="button"
          className="pc2-card-open"
          onClick={() => onPreview(project, project.demo)}
          aria-label={`${t(project.demo === 'live' ? 'os.projects.live_preview' : 'os.projects.screenshots')}: ${title}`}
        />
      )}
      {project.image && (
        <div className={`pc2-cover ${project.demo ? 'pc2-cover-clickable' : ''}`}>
          <img src={project.image} alt="" />
        </div>
      )}
      <div className={`pc2-body ${project.demo ? 'pc2-body-clickable' : ''}`}>
        <div className="pc2-top">
          <span className="pc2-tag">{project.tag}</span>
          <Icon size={15} style={{ color: project.accent }} />
        </div>
        <h3>{title}</h3>
        <p>{t(`${namespace}.${project.i18nKey}.description`)}</p>
        <div className="pc2-stack">
          {project.technologies.slice(0, 5).map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>
      </div>
      <div className="pc2-actions">
        {project.status !== 'private' && project.githubRepo && (
          <a href={project.githubRepo} target="_blank" rel="noreferrer">
            <FaGithub size={12} /> {t('os.projects.source')}
          </a>
        )}
        {project.demo && (
          <button onClick={() => onPreview(project, project.demo)}>
            {project.demo === 'live'
              ? <><Monitor size={12} /> {t('os.projects.live_preview')}</>
              : <><ZoomIn size={12} /> {t('os.projects.screenshots')}</>}
          </button>
        )}
      </div>
    </article>
  )
}

const ProjectsApp = () => {
  const { t } = useTranslation()
  const [preview, setPreview] = useState(null)
  const [slide, setSlide] = useState(0)
  const [visibleProjects, setVisibleProjects] = useState([
    ...PERSONAL_PROJECTS,
    ...PROJECTS,
  ])

  useEffect(() => {
    let active = true
    fetch('/api/geo')
      .then((r) => { if (!r.ok) throw new Error(); return r.json() })
      .then(({ countryCode }) => {
        if (!active) return
        if (!MUSLIM_COUNTRIES.has(countryCode)) {
          setVisibleProjects((p) => p.filter((pr) => pr.i18nKey !== 'islami'))
        }
      })
      .catch(() => {})
    return () => { active = false }
  }, [])

  const combined = visibleProjects.map((p) => ({
    ...p,
    demoNamespace: PERSONAL_PROJECTS.includes(p) ? 'personal_projects.items' : 'projects.items',
  }))

  const openPreview = (project, type) => {
    setSlide(0)
    setPreview({ project, type })
  }

  const screenshots = preview?.project?.screenshots || []
  const onPrev = useCallback(() => setSlide((s) => (s - 1 + screenshots.length) % screenshots.length), [screenshots.length])
  const onNext = useCallback(() => setSlide((s) => (s + 1) % screenshots.length), [screenshots.length])

  return (
    <div className="app2-projects">
      <div className="projects2-header">
        <span className="app2-eyebrow">{t('os.projects.eyebrow')}</span>
        <h2>{t('os.projects.heading')}</h2>
      </div>
      <div className="pc2-grid">
        {combined.map((p) => (
          <ProjectCard2
            key={`${p.demoNamespace}-${p.i18nKey}`}
            project={p}
            namespace={p.demoNamespace}
            featured={p.featured}
            onPreview={openPreview}
          />
        ))}
      </div>

      {preview?.type === 'slideshow' && screenshots.length > 0 && (
        <Lightbox
          project={preview.project}
          slide={slide}
          total={screenshots.length}
          onClose={() => setPreview(null)}
          onPrev={onPrev}
          onNext={onNext}
          setSlide={setSlide}
        />
      )}
      {preview?.type === 'live' && (
        <LivePreview project={preview.project} onClose={() => setPreview(null)} />
      )}
    </div>
  )
}

/* ─── Technology ─────────────────────────────────────────────── */
const LEVEL_WIDTH = { Advanced: '100%', Working: '62%', Beginner: '30%' }

const TechnologyApp = () => {
  const { t } = useTranslation()
  const [selected, setSelected] = useState(TECH_STACK[0])
  const categories = [...new Set(TECH_STACK.map((i) => i.category))]

  return (
    <div className="app2-tech">
      <div className="tech2-header">
        <span className="app2-eyebrow">{t('os.technology.eyebrow')}</span>
        <h2>{t('os.technology.heading')}</h2>
      </div>
      <div className="tech2-layout">
        <aside className="tech2-sidebar">
          {categories.map((cat) => (
            <div key={cat} className="tech2-group">
              <span className="tech2-cat">{cat}</span>
              <div className="tech2-items">
                {TECH_STACK.filter((i) => i.category === cat).map((item) => (
                  <button
                    key={item.name}
                    className={`tech2-item ${selected.name === item.name ? 'tech2-item-active' : ''}`}
                    onClick={() => setSelected(item)}
                  >
                    <span>{item.name}</span>
                    <span className="tech2-level-badge">{item.level}</span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </aside>
        <section className="tech2-detail">
          <div className="tech2-detail-inner">
            <span className="tech2-detail-cat">{selected.category}</span>
            <h3 className="tech2-detail-name">{selected.name}</h3>
            <div className="tech2-bar-wrap">
              <div className="tech2-bar" style={{ width: LEVEL_WIDTH[selected.level] || '50%' }} />
            </div>
            <span className="tech2-detail-level">{selected.level} proficiency</span>
            <p className="tech2-detail-desc">
              Used across verified portfolio projects. Part of the core {selected.category.toLowerCase()} layer in Yassine&apos;s full-stack toolkit.
            </p>
            <div className="tech2-projects-using">
              <span>Appears in</span>
              {TECH_STACK.filter(i => i.category === selected.category && i.name !== selected.name)
                .slice(0, 3).map(i => <span key={i.name} className="tech2-related">{i.name}</span>)}
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

/* ─── Experience ─────────────────────────────────────────────── */
const ExperienceApp = () => {
  const { t } = useTranslation()
  return (
    <div className="app2-experience">
      <div className="exp2-header">
        <span className="app2-eyebrow">{t('os.experience.eyebrow')}</span>
        <h2>{t('os.experience.heading')}</h2>
      </div>
      <div className="exp2-list">
        {EXPERIENCES.map((exp, idx) => (
          <article key={exp.i18nKey} className="exp2-item" style={{ '--exp-color': exp.color }}>
            <div className="exp2-timeline">
              <div className="exp2-node" />
              {idx < EXPERIENCES.length - 1 && <div className="exp2-line" />}
            </div>
            <div className="exp2-card">
              <div className="exp2-meta">
                <time className="exp2-year">{t(`experience.items.${exp.i18nKey}.year`)}</time>
                <span className="exp2-company">{t(`experience.items.${exp.i18nKey}.company`)}</span>
              </div>
              <h3 className="exp2-role">{t(`experience.items.${exp.i18nKey}.role`)}</h3>
              <p className="exp2-desc">{t(`experience.items.${exp.i18nKey}.description`)}</p>
              <div className="exp2-tags">
                {exp.technologies.map((tech) => <span key={tech}>{tech}</span>)}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}

/* ─── Terminal ───────────────────────────────────────────────── */
const TERMINAL_COMMANDS = [
  'help', 'whoami', 'about', 'projects', 'projects --featured',
  'stack', 'experience', 'contact', 'resume', 'clear', 'exit',
]

const TerminalApp = () => {
  const [lines, setLines] = useState([
    { text: 'YASSINE.DEV terminal v1.0.0', tone: 'accent' },
    { text: 'Type "help" to list available commands.', tone: 'muted' },
  ])
  const [command, setCommand] = useState('')
  const [history, setHistory] = useState([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const inputRef = useRef(null)
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [lines])

  const execute = (raw) => {
    const value = raw.trim()
    if (!value) return
    setHistory((h) => [...h, value])
    setHistoryIndex(-1)
    if (value === 'clear') { setLines([]); return }
    if (value === 'exit') {
      setLines((l) => [...l, { text: 'Use the window close control to exit.', tone: 'muted' }])
      return
    }
    const output = {
      help: 'help · whoami · about · projects · projects --featured · stack · experience · contact · resume · clear · exit',
      whoami: 'Yassine Elkefi — Software Engineer / Full-Stack Developer',
      about: 'I enjoy understanding the systems behind the code.',
      projects: `${PROJECTS.length} professional · ${PERSONAL_PROJECTS.length} personal projects`,
      'projects --featured': 'Portfolio · LexiQ · Expenza · XAMPP Control Panel',
      stack: 'React · Next.js · TypeScript · NestJS · GraphQL · PostgreSQL · Flutter',
      experience: `${EXPERIENCES.length} verified professional experiences`,
      contact: `${CONTACT.email}`,
      resume: 'English and French CVs available in the Resume app.',
    }[value]
    setLines((l) => [
      ...l,
      { text: `❯ ${value}`, tone: 'command' },
      { text: output || `command not found: ${value}`, tone: output ? 'output' : 'error' },
    ])
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') { execute(command); setCommand('') }
    if (e.key === 'ArrowUp') {
      e.preventDefault()
      const next = history.length - 1 - Math.max(0, historyIndex)
      if (next >= 0) { setHistoryIndex((i) => i + 1); setCommand(history[next] || '') }
    }
    if (e.key === 'Tab') {
      e.preventDefault()
      const match = TERMINAL_COMMANDS.find((c) => c.startsWith(command))
      if (match) setCommand(match)
    }
  }

  return (
    <div className="app2-terminal" onClick={() => inputRef.current?.focus()}>
      <div className="term2-top">
        <span className="term2-dot term2-red" />
        <span className="term2-dot term2-yellow" />
        <span className="term2-dot term2-green" />
        <span className="term2-cwd">~/yassine</span>
      </div>
      <div className="term2-body">
        {lines.map((line, i) => (
          <div key={`${line.text}-${i}`} className={`term2-line term2-${line.tone}`}>{line.text}</div>
        ))}
        <label className="term2-input-row">
          <span className="term2-prompt">❯</span>
          <input
            ref={inputRef}
            value={command}
            onChange={(e) => setCommand(e.target.value)}
            onKeyDown={handleKeyDown}
            aria-label="Terminal command"
            autoComplete="off"
            autoFocus
          />
        </label>
        <div ref={bottomRef} />
      </div>
    </div>
  )
}

/* ─── Contact ────────────────────────────────────────────────── */
const ContactApp = () => {
  const { t } = useTranslation()
  return (
    <div className="app2-contact">
      <div className="contact2-header">
        <span className="app2-eyebrow">{t('os.contact.eyebrow')}</span>
        <h2>{t('os.contact.heading')}</h2>
        <p className="contact2-sub">{t('os.contact.status')} — {t('os.contact.waiting')}</p>
      </div>
      <div className="contact2-grid">
        <a href={`mailto:${CONTACT.email}`} className="contact2-card contact2-primary">
          <Mail size={22} />
          <div>
            <small>Email</small>
            <strong>{CONTACT.email}</strong>
          </div>
          <ArrowUpRight size={16} className="contact2-arrow" />
        </a>
        <a href="https://www.linkedin.com/in/yassine-elkefi/" target="_blank" rel="noreferrer" className="contact2-card">
          <FaLinkedin size={22} />
          <div>
            <small>LinkedIn</small>
            <strong>Yassine Elkefi</strong>
          </div>
          <ArrowUpRight size={16} className="contact2-arrow" />
        </a>
        <a href="https://github.com/YassineElkefi" target="_blank" rel="noreferrer" className="contact2-card">
          <FaGithub size={22} />
          <div>
            <small>GitHub</small>
            <strong>YassineElkefi</strong>
          </div>
          <ArrowUpRight size={16} className="contact2-arrow" />
        </a>
        <div className="contact2-card contact2-static">
          <MapPin size={22} />
          <div>
            <small>{t('os.contact.location')}</small>
            <strong>{CONTACT.address}</strong>
          </div>
        </div>
        <div className="contact2-card contact2-static">
          <Phone size={22} />
          <div>
            <small>{t('os.contact.phone')}</small>
            <strong>{CONTACT.phoneNo.join(' · ')}</strong>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ─── Resume ─────────────────────────────────────────────────── */
const ResumeApp = () => {
  const { t } = useTranslation()
  return (
    <div className="app2-resume">
      <div className="resume2-left">
        <span className="app2-eyebrow">{t('os.resume.eyebrow')}</span>
        <h2>{t('os.resume.heading')}</h2>
        <p className="resume2-role">{t('os.resume.role')}</p>
        <div className="resume2-downloads">
          <a href={resumeEn} target="_blank" rel="noreferrer" className="resume2-btn">
            <Download size={15} />
            <span>{t('os.resume.english')}</span>
          </a>
          <a href={resumeFr} target="_blank" rel="noreferrer" className="resume2-btn">
            <Download size={15} />
            <span>{t('os.resume.french')}</span>
          </a>
        </div>
      </div>
      <div className="resume2-right">
        <div className="resume2-mockup">
          <img src={profileImage} alt="Yassine Elkefi" />
          <div>
            <strong>Yassine Elkefi</strong>
            <span>{t('os.resume.role')}</span>
          </div>
          <div className="resume2-mockup-body">
            <div className="resume2-mockup-line wide" />
            <div className="resume2-mockup-line mid" />
            <div className="resume2-mockup-line short" />
            <div className="resume2-mockup-divider" />
            <div className="resume2-mockup-line wide" />
            <div className="resume2-mockup-line mid" />
            <div className="resume2-mockup-line wide" />
            <div className="resume2-mockup-line short" />
          </div>
        </div>
      </div>
    </div>
  )
}

/* ─── Settings ───────────────────────────────────────────────── */
const SettingsApp = () => {
  const { theme, setThemeMode, font, setFont, wallpaper, setWallpaper } = useTheme()
  const { t, i18n } = useTranslation()
  const [reducedMotion, setReducedMotion] = useState(localStorage.getItem('yassine-reduced-motion') === 'true')
  const [animations, setAnimations] = useState(localStorage.getItem('yassine-animations') !== 'false')
  const [sound, setSound] = useState(localStorage.getItem('yassine-sound') === 'true')

  useEffect(() => {
    localStorage.setItem('yassine-reduced-motion', String(reducedMotion))
    document.documentElement.classList.toggle('reduce-motion', reducedMotion)
  }, [reducedMotion])

  useEffect(() => {
    localStorage.setItem('yassine-animations', String(animations))
    document.documentElement.classList.toggle('disable-animations', !animations)
  }, [animations])

  useEffect(() => {
    localStorage.setItem('yassine-sound', String(sound))
  }, [sound])

  const resetSession = () => {
    sessionStorage.removeItem('yassine-os-booted')
    window.location.reload()
  }

  const Toggle = ({ active, onToggle, label }) => (
    <button
      type="button"
      className={`set2-toggle ${active ? 'set2-toggle-on' : ''}`}
      onClick={onToggle}
      aria-label={label}
    >
      <span className="set2-thumb" />
    </button>
  )

  return (
    <div className="app2-settings">
      <div className="set2-header">
        <span className="app2-eyebrow">{t('os.settings.eyebrow')}</span>
        <h2>{t('os.settings.heading')}</h2>
      </div>

      <section className="set2-section">
        <h3 className="set2-section-label">{t('os.settings.appearance')}</h3>

        <div className="set2-row">
          <div className="set2-row-info">
            <strong>{t('os.settings.theme')}</strong>
            <span>{t('os.settings.theme_desc')}</span>
          </div>
          <div className="set2-theme-choices">
            <button type="button" className={`set2-theme-btn ${theme === 'dark' ? 'active' : ''}`} aria-pressed={theme === 'dark'} onClick={() => setThemeMode('dark')}>
              <span className="set2-swatch set2-swatch-dark" />
              {t('os.settings.dark')}
            </button>
            <button type="button" className={`set2-theme-btn ${theme === 'light' ? 'active' : ''}`} aria-pressed={theme === 'light'} onClick={() => setThemeMode('light')}>
              <span className="set2-swatch set2-swatch-light" />
              {t('os.settings.light')}
            </button>
          </div>
        </div>

        <div className="set2-row">
          <div className="set2-row-info">
            <strong>{t('os.settings.font')}</strong>
            <span>{t('os.settings.font_desc')}</span>
          </div>
          <div className="set2-font-choices" role="group" aria-label={t('os.settings.font')}>
            {[
              ['plex', t('os.settings.font_plex')],
              ['lora', t('os.settings.font_lora')],
              ['dm-sans', t('os.settings.font_dm_sans')],
            ].map(([fontId, label]) => (
              <button
                type="button"
                key={fontId}
                className={`set2-font-btn ${font === fontId ? 'active' : ''}`}
                aria-pressed={font === fontId}
                onClick={() => setFont(fontId)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="set2-row">
          <div className="set2-row-info">
            <strong>{t('os.settings.wallpaper')}</strong>
            <span>{t('os.settings.wallpaper_desc')}</span>
          </div>
          <div className="set2-wallpaper-choices" role="group" aria-label={t('os.settings.wallpaper')}>
            {[
              ['aurora', t('os.settings.wallpaper_aurora')],
              ['ocean', t('os.settings.wallpaper_ocean')],
              ['dusk', t('os.settings.wallpaper_dusk')],
              ['sand', t('os.settings.wallpaper_sand')],
            ].map(([wallpaperId, label]) => (
              <button
                type="button"
                key={wallpaperId}
                className={`set2-wallpaper-btn set2-wallpaper-${wallpaperId} ${wallpaper === wallpaperId ? 'active' : ''}`}
                aria-label={label}
                aria-pressed={wallpaper === wallpaperId}
                title={label}
                onClick={() => setWallpaper(wallpaperId)}
              >
                <span />
              </button>
            ))}
          </div>
        </div>

        <div className="set2-row">
          <div className="set2-row-info">
            <strong>{t('os.settings.language')}</strong>
            <span>{t('os.settings.language_desc')}</span>
          </div>
          <div className="set2-lang-choices">
            {[['en', 'English'], ['fr', 'Français'], ['ar', 'العربية']].map(([code, label]) => (
              <button
                type="button"
                key={code}
                className={`set2-lang-btn ${i18n.language?.slice(0, 2) === code ? 'active' : ''}`}
                onClick={() => i18n.changeLanguage(code)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="set2-section">
        <h3 className="set2-section-label">Motion & Sound</h3>

        <div className="set2-row">
          <div className="set2-row-info">
            <strong>{t('os.settings.reduced_motion')}</strong>
            <span>{t('os.settings.reduced_motion_desc')}</span>
          </div>
          <Toggle active={reducedMotion} onToggle={() => setReducedMotion((v) => !v)} label="Toggle reduced motion" />
        </div>

        <div className="set2-row">
          <div className="set2-row-info">
            <strong>{t('os.settings.animations')}</strong>
            <span>{t('os.settings.animations_desc')}</span>
          </div>
          <Toggle active={animations} onToggle={() => setAnimations((v) => !v)} label="Toggle animations" />
        </div>

        <div className="set2-row">
          <div className="set2-row-info">
            <strong>{t('os.settings.sound')}</strong>
            <span>{t('os.settings.sound_desc')}</span>
          </div>
          <Toggle active={sound} onToggle={() => { const n = !sound; setSound(n); playSystemSound(n, 'open') }} label="Toggle sound" />
        </div>
      </section>

      <section className="set2-section">
        <h3 className="set2-section-label">Session</h3>
        <div className="set2-row">
          <div className="set2-row-info">
            <strong>{t('os.settings.reset')}</strong>
            <span>{t('os.settings.reset_desc')}</span>
          </div>
          <button className="set2-reset-btn" onClick={resetSession}>{t('os.settings.reset_button')}</button>
        </div>
      </section>
    </div>
  )
}

/* ─── Router ─────────────────────────────────────────────────── */
export const AppContent = ({ appId }) => {
  switch (appId) {
    case 'about': return <AboutApp />
    case 'projects': return <ProjectsApp />
    case 'technology': return <TechnologyApp />
    case 'experience': return <ExperienceApp />
    case 'terminal': return <TerminalApp />
    case 'contact': return <ContactApp />
    case 'resume': return <ResumeApp />
    case 'settings': return <SettingsApp />
    default: return null
  }
}