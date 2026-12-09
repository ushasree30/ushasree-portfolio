import React from 'react'
import {
  Home, UserRound, Code2, FolderGit2, BriefcaseBusiness, GraduationCap,
  Award, Mail, Github, Linkedin, Menu, X, Sun, Moon
} from 'lucide-react'

const navItems = [
  ['Home', Home, 'home'], ['About', UserRound, 'about'], ['Skills', Code2, 'skills'],
  ['Projects', FolderGit2, 'projects'], ['Experience', BriefcaseBusiness, 'experience'],
  ['Education', GraduationCap, 'education'], ['Achievements', Award, 'achievements'],
  ['Contact', Mail, 'contact'],
]

export default function Sidebar({ dark, setDark, active, goTo, menuOpen, setMenuOpen }) {
  return (
    <>
      <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
        {menuOpen ? <X /> : <Menu />}
      </button>
      <aside className={`sidebar ${menuOpen ? 'sidebar-open' : ''}`}>
        <div className="profile">
          <div className="avatar-wrap">
            <img
              src={`${import.meta.env.BASE_URL}assets/profile.webp`}
              alt="Ushasree Telugu"
              onError={e => {
                e.currentTarget.style.display = 'none'
                e.currentTarget.nextSibling.style.display = 'grid'
              }}
            />
            <div className="avatar-fallback">UT</div>
          </div>
          <h2>Ushasree Telugu</h2>
          <p className="profile-role">Software Developer</p>
          <div className="location">Kurnool, Andhra Pradesh</div>
        </div>
        <div className="sidebar-rule" />
        <nav className="nav-list" aria-label="Main navigation">
          {navItems.map(([label, Icon, id]) => (
            <button key={id} className={active === id ? 'nav-link active' : 'nav-link'} onClick={() => goTo(id)}>
              <Icon size={17} /><span>{label}</span>
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <button className="theme-toggle" onClick={() => setDark(!dark)}>
            {dark ? <Sun size={17} /> : <Moon size={17} />}
            <span>Switch to {dark ? 'Light' : 'Dark'} mode</span>
          </button>
          <div className="socials">
            <a href="https://github.com/ushasree30" target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a>
            <a href="https://www.linkedin.com/in/ushasree-telugu-58b96b2a5" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a>
            <a href="https://www.hackerrank.com/profile/ushasreetelugu" target="_blank" rel="noreferrer" aria-label="HackerRank"><Code2 /></a>
          </div>
          <small>© 2026 Ushasree Telugu</small>
        </div>
      </aside>
    </>
  )
}
