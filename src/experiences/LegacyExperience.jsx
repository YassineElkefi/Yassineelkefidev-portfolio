import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import About from '../components/About'
import Technologies from '../components/Technologies'
import Experience from '../components/Experience'
import Projects from '../components/Projects'
import PersonalProjects from '../components/PersonalProjects'
import Contact from '../components/Contact'

const LegacyExperience = ({ onSwitchExperience }) => {
  return (
    <>
      <Navbar onSwitchExperience={onSwitchExperience} />
      <main>
        <Hero />
        <About />
        <Technologies />
        <Experience />
        <Projects />
        <PersonalProjects />
        <Contact />
      </main>
    </>
  )
}

export default LegacyExperience
