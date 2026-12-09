import React from 'react'
import SectionHeading from '../SectionHeading'
import Reveal from '../Reveal'
import { ResumeCard } from '../SectionCards'

export default function Resumes() {
  return (
    <section id="resumes" className="section content-section">
      <SectionHeading eyebrow="MY RESUME" title="Download Resume" text="Choose the resume that best matches the opportunity." />
      <div className="resume-grid">
        <Reveal><ResumeCard title="Software Engineering Resume" desc="Focused on Java, Spring Boot, REST APIs, backend systems and software engineering projects." file="assets/resume-software-engineering.pdf" /></Reveal>
        <Reveal delay={.1}><ResumeCard title="Data Analyst Resume" desc="Focused on Python, SQL, data cleaning, exploratory analysis and data visualization." file="assets/resume-data-analyst.pdf" /></Reveal>
      </div>
    </section>
  )
}
