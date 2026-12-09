import React from 'react'
import SectionHeading from '../SectionHeading'
import Reveal from '../Reveal'
import { EducationCard } from '../SectionCards'

export default function Education() {
  const items = [
    { degree: 'Bachelor of Technology', subject: 'Computer Science and Engineering (AI/ML)', institute: 'Sri Venkateswara College of Engineering, Tirupati', period: '2023 — 2027', score: '9.07 / 10 CGPA' },
    { degree: 'Class XII', subject: 'Intermediate', institute: 'Narayana Junior College', period: '2020 — 2022', score: '91%' },
    { degree: 'Class X', subject: 'Secondary School', institute: 'Montessori High School', period: '2019 — 2020', score: '97%' },
  ]
  return (
    <section id="education" className="section content-section">
      <SectionHeading eyebrow="ACADEMIC BACKGROUND" title="Education" text="My academic journey and foundation in computer science." />
      <div className="education-list">
        {items.map((item, i) => <Reveal key={item.degree} delay={i * .08}><EducationCard {...item} /></Reveal>)}
      </div>
    </section>
  )
}
