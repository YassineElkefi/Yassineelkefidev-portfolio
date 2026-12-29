import {
  BriefcaseBusiness,
  Cpu,
  FileText,
  FolderKanban,
  Mail,
  Settings,
  Terminal,
  UserRound,
} from 'lucide-react'

export const APP_DEFINITIONS = [
  { id: 'about', labelKey: 'os.apps.about', icon: UserRound, color: '#FF7A59' },
  { id: 'projects', labelKey: 'os.apps.projects', icon: FolderKanban, color: '#4F7CFF' },
  { id: 'experience', labelKey: 'os.apps.experience', icon: BriefcaseBusiness, color: '#FFC93C' },
  { id: 'technology', labelKey: 'os.apps.technology', icon: Cpu, color: '#25C9A0' },
  { id: 'terminal', labelKey: 'os.apps.terminal', icon: Terminal, color: '#6C7CFF' },
  { id: 'contact', labelKey: 'os.apps.contact', icon: Mail, color: '#FF7A45' },
  { id: 'resume', labelKey: 'os.apps.resume', icon: FileText, color: '#8ED44A' },
  { id: 'settings', labelKey: 'os.apps.settings', icon: Settings, color: '#7C86B8' },
]

export const getAppDefinition = (id) => APP_DEFINITIONS.find((app) => app.id === id)
