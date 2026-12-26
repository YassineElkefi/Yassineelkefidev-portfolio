/* eslint-disable react/prop-types */
import AboutApp from './apps/AboutApp'
import ProjectsApp from './apps/ProjectsApp'
import TechnologyApp from './apps/TechnologyApp'
import ExperienceApp from './apps/ExperienceApp'
import TerminalApp from './apps/TerminalApp'
import ContactApp from './apps/ContactApp'
import ResumeApp from './apps/ResumeApp'
import SettingsApp from './apps/SettingsApp'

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
