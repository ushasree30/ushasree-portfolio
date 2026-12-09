import React from 'react'
import { motion } from 'framer-motion'
import SectionHeading from '../SectionHeading'
import Reveal from '../Reveal'

const achievements = [
  ['9.07', 'B.Tech CGPA'], ['5-Star Gold', 'HackerRank SQL badge'],
  ['40+', 'SQL challenges solved'], ['120 Hours', 'AI/ML virtual internship'],
  ['4', 'Featured projects'], ['SIH', 'Participant'],
  ['75', 'Students represented'], ['100+', 'Event participants'],
]

export default function Achievements() {
  return (
    <section id="achievements" className="section content-section">
      <SectionHeading eyebrow="MILESTONES" title="Achievements" text="A few milestones from academics, coding practice and campus involvement." />
      <div className="achievement-grid">
        {achievements.map(([value, label], i) => (
          <Reveal key={label} delay={i * .04}>
            <motion.div className="panel achievement-card" whileHover={{ y: -4 }}>
              <strong>{value}</strong><span>{label}</span>
            </motion.div>
          </Reveal>
        ))}
      </div>
      <Reveal className="leadership panel">
        <h3>Leadership &amp; Activities</h3>
        <ul>
          <li>Class Representative — coordinated academic communication for 75 students.</li>
          <li>Event Organizer, Azura 2K25 — managed a PPT presentation event for 100+ participants.</li>
          <li>Participant, Smart India Hackathon (SIH).</li>
          <li>Completed a technical workshop at IIT Tirupati.</li>
        </ul>
      </Reveal>
    </section>
  )
}
