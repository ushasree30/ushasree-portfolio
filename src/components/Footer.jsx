import React from 'react'

export default function Footer() {
  return (
    <footer className="footer">
      <span>Designed &amp; built by <strong>Ushasree Telugu</strong></span>
      <span>React · Vite · Framer Motion</span>
      <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Back to top ↑</button>
    </footer>
  )
}
