/* eslint-disable react/prop-types */
import profileImage from '../assets/yassineELKEFIProfile.webp'
import projectPreview from '../assets/projects/project-1.webp'
import { getAppDefinition } from './appDefinitions'

const AppIcon = ({ appId, size = 'desktop' }) => {
  const app = getAppDefinition(appId)
  const Icon = app.icon
  const glyphSize = size === 'dock' ? 24 : size === 'mini' ? 18 : 14

  return (
    <span
      className={`candy-icon candy-icon--${appId} candy-icon--${size}`}
      style={{ '--icon-color': app.color }}
      aria-hidden="true"
    >
      <span className="candy-icon__shine" />
      {appId === 'about' && (
        <>
          <span className="candy-icon__portrait"><img src={profileImage} alt="" /></span>
          <span className="candy-icon__mini-badge">HI!</span>
        </>
      )}
      {appId === 'projects' && (
        <span className="candy-icon__folder">
          <span className="candy-icon__photo"><img src={projectPreview} alt="" /></span>
        </span>
      )}
      {appId === 'terminal' && (
        <span className="candy-icon__terminal">
          <span className="candy-icon__terminal-dots"><i /><i /><i /></span>
          <span className="candy-icon__prompt">&gt;_</span>
        </span>
      )}
      {appId === 'resume' ? (
        <span className="candy-icon__doc">
          <Icon className="candy-icon__glyph" size={glyphSize} strokeWidth={2.2} />
          <span className="candy-icon__doc-fold" />
        </span>
      ) : (
        <Icon className="candy-icon__glyph" size={glyphSize} strokeWidth={2.4} />
      )}
    </span>
  )
}

export default AppIcon
