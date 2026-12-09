import React from 'react'
import { CheckCircle2 } from 'lucide-react'
import { motion } from 'framer-motion'
import SectionHeading from '../SectionHeading'
import Reveal from '../Reveal'

const projects = [
  { name: 'AI Resume–Job Matching System', category: 'AI / ML', description: 'An AI-based system that matches resumes against job descriptions and scores candidate fit to help speed up resume screening.', stack: ['AI/ML', 'Python'], detail: 'Highlights resume-to-job matching and candidate-fit scoring. Add the repository URL when it is ready.' },
  { name: 'Arohanaa — Ride Booking Platform', category: 'Full Stack', description: 'A ride-booking platform with separate rider and driver portals, ride creation and acceptance, live driver location tracking, OTP-based password recovery and map-based trip selection.', stack: ['Java', 'Spring Boot', 'MySQL', 'REST APIs', 'JavaScript'], detail: 'Includes live fare calculation, normalized MySQL schema, Postman API testing and a Safety Center with emergency location sharing.' },
  { name: 'SpecSpy — Smart Glasses Tracking System', category: 'Backend', description: 'A Spring Boot web application to locate and manage smart glasses with registration, login, dashboard, profile and settings pages.', stack: ['Java', 'Spring Boot', 'Thymeleaf', 'JPA', 'MySQL'], detail: 'Structured with controller, service, repository and entity layers. Includes Google Maps last-known-location tracking, Bluetooth status simulation, ring-my-glasses and a voice assistant.' },
  { name: 'Employee Attrition Analysis', category: 'Data Analytics', description: 'Cleaned and analyzed an HR dataset to uncover employee attrition patterns and support workforce decision-making.', stack: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn'], detail: 'Visualized attrition trends by department, overtime, job satisfaction and salary using count plots and box plots.' },
]

export default function Projects() {
  return (
    <section id="projects" className="section content-section">
      <SectionHeading eyebrow="SELECTED WORK" title="Featured Projects" text="A selection of projects that demonstrate my interests and practical development experience." />
      <div className="projects-grid">
        {projects.map((project, i) => (
          <Reveal key={project.name} delay={i * .07}>
            <motion.article className="panel project-card" whileHover={{ y: -5 }}>
              <div className="project-top"><span className="project-number">0{i + 1}</span><span className="project-category">{project.category}</span></div>
              <h3>{project.name}</h3><p>{project.description}</p>
              <div className="chips">{project.stack.map(s => <span className="chip" key={s}>{s}</span>)}</div>
              <div className="project-foot"><span><CheckCircle2 size={15} /> Project details</span><span className="repo-pending">Repository link to be added</span></div>
              <p className="project-detail">{project.detail}</p>
            </motion.article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
