/* eslint-disable react/prop-types */
import { Sparkles } from 'lucide-react'

const AppHeader = ({ eyebrow, title, subtitle, accent = '#FF7A59', action }) => (
  <header className="candy-app-header" style={{ '--header-accent': accent }}>
    <div className="candy-app-header__copy">
      <span className="candy-eyebrow"><Sparkles size={12} /> {eyebrow}</span>
      <h2>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </div>
    {action && <div className="candy-app-header__action">{action}</div>}
  </header>
)

export default AppHeader
