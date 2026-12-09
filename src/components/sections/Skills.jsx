import React from 'react'
import { Code2, Home, Database, BrainCircuit, Sparkles } from 'lucide-react'
import SectionHeading from '../SectionHeading'
import Reveal from '../Reveal'

const skillGroups = [
  { title: 'Programming', icon: Code2, items: ['Java', 'Python', 'JavaScript', 'SQL'] },
  { title: 'Frontend', icon: Home, items: ['HTML', 'CSS', 'React.js', 'Thymeleaf'] },
  { title: 'Backend', icon: Database, items: ['Spring Boot', 'Spring MVC', 'REST APIs', 'JPA / Hibernate', 'Node.js', 'Maven'] },
  { title: 'Data & AI/ML', icon: BrainCircuit, items: ['Machine Learning', 'Deep Learning', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Power BI', 'Tableau', 'Excel'] },
  { title: 'Databases & Tools', icon: Database, items: ['MySQL', 'SQL Server', 'MongoDB', 'Git', 'GitHub', 'VS Code', 'Postman'] },
  { title: 'Core Concepts', icon: Sparkles, items: ['DSA', 'OOP', 'DBMS', 'SDLC', 'Computer Networks', 'Software Testing', 'API Testing', 'Debugging', 'Agile'] },
]

export default function Skills() {
  return (
    <section id="skills" className="section content-section">
      <SectionHeading eyebrow="WHAT I WORK WITH" title="Technical Skills" text="Tools and technologies I've worked with across development, AI/ML and analytics." />
      <div className="skills-grid">
        {skillGroups.map((group, i) => {
          const Icon = group.icon
          return (
            <Reveal key={group.title} delay={i * .06}>
              <article className="panel skill-card">
                <div className="skill-title"><span className="icon-box"><Icon size={19} /></span><h3>{group.title}</h3></div>
                <div className="chips">{group.items.map(item => <span className="chip" key={item}>{item}</span>)}</div>
              </article>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
