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
import { initMotion } from './motion'


function App() {
  useEffect(() => initMotion(), [])


  return (
    <>
    <Navbar/>
    <SideRails/>
    <main>
      <Hero/>
      <Skill/>
      <About/>
      <Experience/>
      <Education/>
      <Work/>
      <Contact/>
    </main>
    </>
  )
}

export default App
