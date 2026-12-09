import React from 'react'
import SectionHeading from '../SectionHeading'
import Reveal from '../Reveal'
import { Fact } from '../SectionCards'

export default function About() {
  return (
    <section id="about" className="section content-section">
      <SectionHeading eyebrow="GET TO KNOW ME" title="About Me" text="A little about my journey and what drives me." />
      <div className="about-grid">
        <Reveal className="panel about-card">
          <p>I'm <strong>Ushasree Telugu</strong>, a final-year B.Tech student in Computer Science and Engineering (AI/ML) at <strong>Sri Venkateswara College of Engineering, Tirupati</strong>, graduating in 2027 with a <strong>9.07 CGPA</strong>.</p>
          <p>I enjoy building practical applications with Java, Spring Boot and MySQL, while exploring Python, machine learning and data analytics. My projects span full-stack application development, smart-device tracking, AI-assisted resume matching and data analysis.</p>
          <p>I'm looking for an opportunity where I can apply my skills, keep learning and contribute to a collaborative engineering team.</p>
          <div className="about-tags"><span>Problem Solving</span><span>Product Building</span><span>Continuous Learning</span></div>
        </Reveal>
        <div className="quick-facts">
          <Reveal delay={.05}><Fact label="Degree" value="B.Tech CSE (AI & ML)" /></Reveal>
          <Reveal delay={.1}><Fact label="Graduation" value="2027" /></Reveal>
          <Reveal delay={.15}><Fact label="CGPA" value="9.07 / 10" /></Reveal>
          <Reveal delay={.2}><Fact label="Location" value="Kurnool, India" /></Reveal>
        </div>
      </div>
    </section>
  )
}
