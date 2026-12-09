import React from 'react'
import SectionHeading from '../SectionHeading'
import Reveal from '../Reveal'
import { Cert, TimelineItem } from '../SectionCards'

export default function Experience() {
  return (
    <section id="experience" className="section content-section">
      <SectionHeading eyebrow="LEARNING & EXPERIENCE" title="Experience & Certifications" text="Learning through structured programs, guided work and hands-on practice." />
      <Reveal>
        <div className="timeline">
          <TimelineItem date="Completed · August 2026" title="AI & Machine Learning Virtual Intern" org="SmartBridge · APSCHE" desc="Completed a 2-month, 120-hour virtual internship covering machine learning fundamentals and Python-based problem solving, with hands-on guided tasks and certification." />
          <TimelineItem date="June 2026" title="Quantium Data Analytics Job Simulation" org="Forage" desc="Completed a data analytics job simulation." />
          <TimelineItem date="August 2025" title="Tata GenAI Powered Data Analytics Job Simulation" org="Forage" desc="Completed a job simulation focused on GenAI-powered data analytics." />
        </div>
      </Reveal>
      <div className="cert-grid">
        <Reveal><Cert title="Java Development Certification" issuer="Java Development" /></Reveal>
        <Reveal delay={.08}><Cert title="AWS Cloud Practitioner Essentials" issuer="June 2026" /></Reveal>
        <Reveal delay={.16}><Cert title="CSS (Basic)" issuer="HackerRank · Verified" /></Reveal>
      </div>
    </section>
  )
}
