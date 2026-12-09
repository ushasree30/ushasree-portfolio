import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { GraduationCap, Sparkles, Code2, BrainCircuit, ArrowUpRight, Mail, Github, Linkedin } from 'lucide-react'
import Reveal from '../Reveal'

const roles = [
  'Full Stack Developer', 'Java Developer', 'AI/ML Developer', 'Software Engineer',
  'Data Analyst', 'Frontend Developer', 'Backend Developer', 'Python Developer'
]

export default function Hero({ goTo }) {
  const [roleIndex, setRoleIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => setRoleIndex(i => (i + 1) % roles.length), 2400)
    return () => clearInterval(timer)
  }, [])

  return (
    <section id="home" className="hero section">
      <div className="hero-copy">
        <Reveal>
          <div className="eyebrow"><span className="status-dot" /> AVAILABLE FOR OPPORTUNITIES</div>
          <p className="hello">Hello, I'm</p>
          <h1>Ushasree <span>Telugu</span></h1>
          <div className="role-line">
            <span className="role-prefix">I'm a </span>
            <AnimatePresence mode="wait">
              <motion.span
                key={roles[roleIndex]}
                className="typed-role"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                {roles[roleIndex]}
              </motion.span>
            </AnimatePresence>
            <i className="cursor" />
          </div>
          <p className="hero-description">
            A Computer Science and Engineering student specializing in AI &amp; ML, passionate about building practical applications, reliable backend systems and data-driven solutions.
          </p>
          <div className="hero-meta">
            <span><GraduationCap size={16} /> B.Tech CSE (AI &amp; ML)</span>
            <span><Sparkles size={16} /> 9.07 / 10 CGPA</span>
          </div>
          <div className="hero-actions">
            <button className="btn primary" onClick={() => goTo('projects')}>Explore Projects <ArrowUpRight size={17} /></button>
            <button className="btn secondary" onClick={() => goTo('contact')}>Let's Connect <Mail size={17} /></button>
          </div>
          <div className="hero-social">
            <a href="https://github.com/ushasree30" target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
            <a href="https://www.linkedin.com/in/ushasree-telugu-58b96b2a5" target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a>
          </div>
        </Reveal>
      </div>
      <motion.div className="hero-visual" initial={{ opacity: 0, scale: .92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .7 }}>
        <div className="orbit orbit-one" /><div className="orbit orbit-two" />
        <div className="photo-frame">
          <img src={`${import.meta.env.BASE_URL}assets/profile.webp`} alt="Portrait of Ushasree Telugu"
            onError={e => { e.currentTarget.style.display = 'none'; e.currentTarget.nextSibling.style.display = 'grid' }} />
          <div className="photo-fallback">UT</div>
        </div>
        <motion.div className="floating-card card-top" animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}>
          <span className="float-icon"><Code2 size={17} /></span><div><b>Developer</b><small>Building &amp; learning</small></div>
        </motion.div>
        <motion.div className="floating-card card-bottom" animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut' }}>
          <span className="float-icon"><BrainCircuit size={17} /></span><div><b>AI / ML</b><small>Curious by nature</small></div>
        </motion.div>
      </motion.div>
    </section>
  )
}
