import { useEffect } from 'react'
import './App.css'
import About from './components/About'
import Contact from './components/Contact'
import Education from './components/Education'
import Experience from './components/Experience'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import SideRails from './components/SideRails'
import Skill from './components/Skill'
import Work from './components/Work'
import { LangContext, type Lang } from './i18n'
import { initMotion } from './motion'


function App({ lang }: { lang: Lang }) {
  useEffect(() => initMotion(), [])


  return (
    <LangContext.Provider value={lang}>
    <Navbar/>
    <SideRails/>
    {/* overflow-x-clip: kanvas lanyard boleh melebar tanpa memunculkan scroll samping */}
    <main className="overflow-x-clip">
      <Hero/>
      <Skill/>
      <About/>
      <Experience/>
      <Education/>
      <Work/>
      <Contact/>
    </main>
    </LangContext.Provider>
  )
}

export default App
