import './App.css'
import HeroSection from './landing-section/HeroSection'
import ExperienceSection from './landing-section/ExperienceSection'
import EducationSection from './landing-section/EducationSection'
import SkillSection from './landing-section/SkillSection'
import ContactSection from './landing-section/ContactSection'

function App() {

  return (
    <>
      <div className='content-box py-12 md:py-36'>
        <HeroSection />
        <ExperienceSection />
        <SkillSection />
        <EducationSection />
        <ContactSection />
      </div>
    </>
  )
}

export default App
