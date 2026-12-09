import React from 'react'
import { motion } from 'framer-motion'
import { GraduationCap, Award, FileText, Download } from 'lucide-react'

export function Fact({ label, value }) {
  return <div className="panel fact"><span>{label}</span><strong>{value}</strong></div>
}

export function TimelineItem({ date, title, org, desc }) {
  return (
    <div className="timeline-item">
      <span className="timeline-dot" />
      <div className="timeline-date">{date}</div>
      <h3>{title}</h3><b>{org}</b><p>{desc}</p>
    </div>
  )
}

export function Cert({ title, issuer }) {
  return <div className="panel cert-card"><Award size={19} /><div><b>{title}</b><small>{issuer}</small></div></div>
}

export function EducationCard({ degree, subject, institute, period, score }) {
  return (
    <article className="panel education-card">
      <div className="education-icon"><GraduationCap /></div>
      <div className="education-content">
        <span className="timeline-date">{period}</span>
        <h3>{degree}</h3><p>{subject}</p><b>{institute}</b>
      </div>
      <span className="score">{score}</span>
    </article>
  )
}

export function ResumeCard({ title, desc, file }) {
  return (
    <motion.article className="panel resume-card" whileHover={{ y: -5 }}>
      <span className="icon-box"><FileText /></span>
      <h3>{title}</h3><p>{desc}</p>
      <a className="btn primary" href={`${import.meta.env.BASE_URL}${file}`} download>
        Download PDF <Download size={16} />
      </a>
    </motion.article>
  )
}
