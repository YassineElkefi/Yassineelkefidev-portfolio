/* eslint-disable react/prop-types */
import { useCallback, useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import {
  ChevronLeft,
  ChevronRight,
  Dices,
  ExternalLink,
  Images,
  Monitor,
  Search,
  Sparkles,
  X,
  ZoomIn,
} from 'lucide-react'
import { FaGithub } from 'react-icons/fa'
import { PERSONAL_PROJECTS, PROJECTS } from '../../constants'
import AppHeader from './AppHeader'

const CANDY_COLORS = ['#FF7A59', '#4F7CFF', '#FFC93C', '#25C9A0', '#FF6FA8', '#9B72F2', '#64B5FF', '#8ED44A']

const MUSLIM_COUNTRIES = new Set([
  'AF','AL','DZ','AZ','BH','BD','BJ','BF','BN','CM','TD','KM',
  'DJ','EG','GN','GW','GY','ID','IR','IQ','JO','KZ','KW','KG',
  'LB','LY','MY','MV','ML','MR','MA','MZ','NE','NG','OM','PK',
  'PS','QA','SA','SN','SL','SO','SD','SR','SY','TJ','TZ','TG',
  'TN','TR','TM','UG','AE','UZ','YE','LR','GM','CI','GA',
])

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
        <div className="lb-header">
          <div className="lb-title">
            <span className="lb-title__icon"><Images size={15} /></span>
            <strong>{title}</strong>
            <small>{slide + 1} / {total}</small>
          </div>
          <button className="lb-close" onClick={onClose} aria-label="Close"><X size={17} /></button>
        </div>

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
          <span className="live-bar__icon"><Monitor size={15} /></span>
          <strong>{title}</strong>
          <span className="live-url">{project.demoUrl}</span>
        </div>
        <div className="live-bar-right">
          <a href={project.demoUrl} target="_blank" rel="noreferrer" title={t('os.projects.open_browser')}>
            <ExternalLink size={16} />
          </a>
          <button onClick={onClose} aria-label="Close"><X size={17} /></button>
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

const ProjectCard = ({ project, namespace, color, onPreview }) => {
  const { t } = useTranslation()
  const Icon = project.icon
  const title = t(`${namespace}.${project.i18nKey}.title`)

  return (
    <article className={`proj-card ${project.featured ? 'proj-card--featured' : ''}`} style={{ '--proj-accent': color }}>
      {project.demo && (
        <button
          type="button"
          className="proj-card__hit"
          onClick={() => onPreview(project, project.demo)}
          aria-label={`${t(project.demo === 'live' ? 'os.projects.live_preview' : 'os.projects.screenshots')}: ${title}`}
        />
      )}
      {project.image && (
        <div className="proj-card__cover">
          <img src={project.image} alt="" />
          <span className="proj-card__tag"><Icon size={13} /> {project.tag}</span>
          {project.featured && <span className="proj-card__star"><Sparkles size={14} /></span>}
        </div>
      )}
      <div className="proj-card__body">
        <h3>{title}</h3>
        <p>{t(`${namespace}.${project.i18nKey}.description`)}</p>
        <div className="proj-card__stack">
          {project.technologies.slice(0, 4).map((tech) => <span key={tech}>{tech}</span>)}
        </div>
      </div>
      <div className="proj-card__actions">
        {project.status !== 'private' && project.githubRepo && (
          <a href={project.githubRepo} target="_blank" rel="noreferrer">
            <FaGithub size={14} /> {t('os.projects.source')}
          </a>
        )}
        {project.demo && (
          <button type="button" onClick={() => onPreview(project, project.demo)}>
            {project.demo === 'live'
              ? <><Monitor size={14} /> {t('os.projects.live_preview')}</>
              : <><ZoomIn size={14} /> {t('os.projects.screenshots')}</>}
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
  const [filter, setFilter] = useState('all')
  const [query, setQuery] = useState('')
  const [visibleProjects, setVisibleProjects] = useState([...PERSONAL_PROJECTS, ...PROJECTS])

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

  const combined = useMemo(() => visibleProjects.map((p, index) => ({
    ...p,
    demoNamespace: PERSONAL_PROJECTS.includes(p) ? 'personal_projects.items' : 'projects.items',
    color: CANDY_COLORS[index % CANDY_COLORS.length],
    searchTitle: t(`${PERSONAL_PROJECTS.includes(p) ? 'personal_projects.items' : 'projects.items'}.${p.i18nKey}.title`),
  })), [visibleProjects, t])

  const categories = useMemo(() => [
    'all',
    'featured',
    ...[...new Set(combined.map((p) => p.tag))].sort(),
  ], [combined])

  const filtered = useMemo(() => combined.filter((p) => {
    const matchesFilter = filter === 'all'
      || (filter === 'featured' ? p.featured : p.tag === filter)
    const q = query.trim().toLowerCase()
    const matchesQuery = !q
      || p.searchTitle.toLowerCase().includes(q)
      || p.technologies.some((tech) => tech.toLowerCase().includes(q))
    return matchesFilter && matchesQuery
  }), [combined, filter, query])

  const openPreview = (project, type) => {
    setSlide(0)
    setPreview({ project, type })
  }

  const surpriseMe = () => {
    const pool = filtered.filter((p) => p.demo)
    if (!pool.length) return
    const pick = pool[Math.floor(Math.random() * pool.length)]
    openPreview(pick, pick.demo)
  }

  const screenshots = preview?.project?.screenshots || []
  const onPrev = useCallback(() => setSlide((s) => (s - 1 + screenshots.length) % screenshots.length), [screenshots.length])
  const onNext = useCallback(() => setSlide((s) => (s + 1) % screenshots.length), [screenshots.length])

  return (
    <div className="candy-app candy-projects">
      <AppHeader
        eyebrow={t('os.projects.eyebrow')}
        title={t('os.projects.heading')}
        subtitle={t('os.projects.subtitle')}
        accent="#4F7CFF"
        action={
          <button type="button" className="candy-btn candy-btn--sun" onClick={surpriseMe}>
            <Dices size={16} /> {t('os.projects.surprise')}
          </button>
        }
      />

      <div className="projects-toolbar">
        <div className="projects-filters">
          {categories.map((cat) => (
            <button
              type="button"
              key={cat}
              className={`candy-pill ${filter === cat ? 'is-active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat === 'all' ? t('os.projects.all') : cat === 'featured' ? t('os.projects.featured') : cat}
            </button>
          ))}
        </div>
        <label className="projects-search">
          <Search size={15} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('os.projects.search')}
            aria-label={t('os.projects.search')}
          />
        </label>
      </div>

      <div className="projects-scroll">
        {filtered.length > 0 ? (
          <div className="projects-grid">
            {filtered.map((p) => (
              <ProjectCard
                key={`${p.demoNamespace}-${p.i18nKey}`}
                project={p}
                namespace={p.demoNamespace}
                color={p.color}
                onPreview={openPreview}
              />
            ))}
          </div>
        ) : (
          <div className="candy-empty"><Sparkles size={20} /> {t('os.projects.no_results')}</div>
        )}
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

export default ProjectsApp
