import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { ArrowUpRight, Search, Sparkles, Star } from 'lucide-react'
import AppHeader from './AppHeader'
import { useWindowManager } from '../WindowManager'
import { getAppDefinition } from '../appDefinitions'

const TECH_STACK = [
  { name: 'TypeScript', category: 'Frontend', level: 'Advanced', color: '#4F7CFF' },
  { name: 'React', category: 'Frontend', level: 'Advanced', color: '#64B5FF' },
  { name: 'Next.js', category: 'Frontend', level: 'Advanced', color: '#24203B' },
  { name: 'Angular', category: 'Frontend', level: 'Advanced', color: '#FF6FA8' },
  { name: 'Tailwind CSS', category: 'Frontend', level: 'Advanced', color: '#25C9A0' },
  { name: 'NestJS', category: 'Backend', level: 'Advanced', color: '#FF7A59' },
  { name: 'Node.js', category: 'Backend', level: 'Advanced', color: '#8ED44A' },
  { name: 'GraphQL', category: 'API', level: 'Advanced', color: '#FF6FA8' },
  { name: 'PostgreSQL', category: 'Database', level: 'Working', color: '#4F7CFF' },
  { name: 'MongoDB', category: 'Database', level: 'Advanced', color: '#8ED44A' },
  { name: 'Flutter', category: 'Mobile', level: 'Advanced', color: '#64B5FF' },
  { name: 'Docker', category: 'DevOps', level: 'Working', color: '#4F7CFF' },
  { name: 'Git', category: 'Tooling', level: 'Advanced', color: '#FF7A59' },
]

const LEVEL_STARS = { Advanced: 3, Working: 2, Beginner: 1 }
const LEVEL_WIDTH = { Advanced: '100%', Working: '68%', Beginner: '34%' }

const TechnologyApp = () => {
  const { t } = useTranslation()
  const { openWindow } = useWindowManager()
  const [selected, setSelected] = useState(TECH_STACK[0])
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')

  const categories = useMemo(() => ['All', ...new Set(TECH_STACK.map((i) => i.category))], [])
  const visible = useMemo(() => TECH_STACK.filter((item) => {
    const matchCat = category === 'All' || item.category === category
    const matchQuery = !query.trim() || item.name.toLowerCase().includes(query.trim().toLowerCase())
    return matchCat && matchQuery
  }), [category, query])

  const related = TECH_STACK.filter((i) => i.category === selected.category && i.name !== selected.name).slice(0, 4)
  const levelKey = selected.level.toLowerCase()

  return (
    <div className="candy-app candy-tech">
      <AppHeader
        eyebrow={t('os.technology.eyebrow')}
        title={t('os.technology.heading')}
        subtitle={t('os.technology.subtitle')}
        accent="#25C9A0"
      />

      <div className="tech-toolbar">
        <div className="tech-filters">
          {categories.map((cat) => (
            <button
              type="button"
              key={cat}
              className={`candy-pill ${category === cat ? 'is-active' : ''}`}
              onClick={() => setCategory(cat)}
            >
              {cat === 'All' ? t('os.technology.all') : cat}
            </button>
          ))}
        </div>
        <label className="tech-search">
          <Search size={15} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('os.technology.search')}
            aria-label={t('os.technology.search')}
          />
        </label>
      </div>

      <div className="tech-scroll">
        <div className="tech-layout">
          <div className="tech-grid">
            {visible.map((item) => (
              <button
                type="button"
                key={item.name}
                className={`tech-tile ${selected.name === item.name ? 'is-selected' : ''}`}
                style={{ '--tech-accent': item.color }}
                onClick={() => setSelected(item)}
                aria-pressed={selected.name === item.name}
              >
                <span className="tech-tile__mono">{item.name.slice(0, 2).toUpperCase()}</span>
                <strong>{item.name}</strong>
                <span className="tech-tile__stars">
                  {[1, 2, 3].map((star) => (
                    <Star key={star} size={11} fill={star <= LEVEL_STARS[item.level] ? 'currentColor' : 'none'} />
                  ))}
                </span>
              </button>
            ))}
            {visible.length === 0 && <div className="candy-empty"><Sparkles size={20} /> {t('os.technology.no_results')}</div>}
          </div>

          <aside className="tech-detail" style={{ '--tech-accent': selected.color }}>
            <span className="candy-chip" style={{ '--chip-bg': selected.color }}>{selected.category}</span>
            <div className="tech-detail__mono">{selected.name.slice(0, 2).toUpperCase()}</div>
            <h3>{selected.name}</h3>
            <p>{t('os.technology.description', { name: selected.name, category: selected.category.toLowerCase() })}</p>

            <div className="tech-meter">
              <div className="tech-meter__top">
                <span>{t('os.technology.proficiency')}</span>
                <strong>{t(`os.technology.${levelKey}`)}</strong>
              </div>
              <div className="tech-meter__bar">
                <div style={{ width: LEVEL_WIDTH[selected.level] || '50%' }} />
              </div>
              <div className="tech-meter__stars">
                {[1, 2, 3].map((star) => (
                  <Star key={star} size={18} fill={star <= LEVEL_STARS[selected.level] ? 'currentColor' : 'none'} />
                ))}
              </div>
            </div>

            {related.length > 0 && (
              <div className="tech-detail__related">
                <span>{t('os.technology.related')}</span>
                <div>
                  {related.map((item) => (
                    <button type="button" key={item.name} onClick={() => setSelected(item)}>{item.name}</button>
                  ))}
                </div>
              </div>
            )}

            <button
              type="button"
              className="candy-btn candy-btn--blue"
              onClick={() => { const app = getAppDefinition('projects'); if (app) openWindow(app) }}
            >
              {t('os.technology.see_projects')} <ArrowUpRight size={16} />
            </button>
          </aside>
        </div>
      </div>
    </div>
  )
}

export default TechnologyApp
