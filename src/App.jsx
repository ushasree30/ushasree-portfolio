import React, { useEffect, useState } from 'react'
import Sidebar from './components/Sidebar'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Skills from './components/sections/Skills'
import Projects from './components/sections/Projects'
import Experience from './components/sections/Experience'
import Education from './components/sections/Education'
import Achievements from './components/sections/Achievements'
import Resumes from './components/sections/Resumes'
import Contact from './components/sections/Contact'
import Footer from './components/Footer'

export default function App() {
  const [dark, setDark] = useState(true)
  const [active, setActive] = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) setActive(entry.target.id)
      })
    }, { rootMargin: '-30% 0px -60% 0px' })

    document.querySelectorAll('main section[id]').forEach(section => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const goTo = id => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <div className={dark ? 'app dark' : 'app light'}>
      <Sidebar
        dark={dark}
        setDark={setDark}
        active={active}
        goTo={goTo}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
      />
      <main className="main">
        <Hero goTo={goTo} />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Achievements />
        <Resumes />
        <Contact />
        <Footer />
      </main>
    </div>
  )
}
