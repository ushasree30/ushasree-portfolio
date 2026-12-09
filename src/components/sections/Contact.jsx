import React, { useState } from 'react'
import { Mail, Linkedin, Github, ExternalLink, Send } from 'lucide-react'
import SectionHeading from '../SectionHeading'
import Reveal from '../Reveal'

// Add a Formspree endpoint here to receive form submissions directly.
// Until configured, the form opens a pre-filled email in the visitor's mail app.
const formspreeEndpoint = ''

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sending, setSending] = useState(false)
  const [formMessage, setFormMessage] = useState('')

  const submitForm = async e => {
    e.preventDefault()
    if (!formspreeEndpoint) {
      const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`)
      const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)
      window.location.href = `mailto:ushasreetelugu@gmail.com?subject=${subject}&body=${body}`
      setFormMessage('Your email app should open with a prepared message. Configure Formspree to enable direct submissions.')
      return
    }
    setSending(true)
    try {
      const response = await fetch(formspreeEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      })
      if (!response.ok) throw new Error('Request failed')
      setFormMessage('Thanks! Your message has been sent.')
      setForm({ name: '', email: '', message: '' })
    } catch {
      setFormMessage('Message could not be sent. Please email me directly.')
    } finally {
      setSending(false)
    }
  }

  return (
    <section id="contact" className="section content-section">
      <SectionHeading eyebrow="GET IN TOUCH" title="Let's Connect" text="Have an opportunity, collaboration or question? I'd be happy to hear from you." />
      <div className="contact-grid">
        <Reveal className="panel contact-info">
          <h3>Contact information</h3>
          <a className="contact-row" href="mailto:ushasreetelugu@gmail.com"><span className="icon-box"><Mail /></span><span><small>Email</small><b>ushasreetelugu@gmail.com</b></span><ExternalLink size={15} /></a>
          <a className="contact-row" href="https://www.linkedin.com/in/ushasree-telugu-58b96b2a5" target="_blank" rel="noreferrer"><span className="icon-box"><Linkedin /></span><span><small>LinkedIn</small><b>Connect professionally</b></span><ExternalLink size={15} /></a>
          <a className="contact-row" href="https://github.com/ushasree30" target="_blank" rel="noreferrer"><span className="icon-box"><Github /></span><span><small>GitHub</small><b>Explore my code</b></span><ExternalLink size={15} /></a>
          <p className="privacy-note">Phone number is intentionally not displayed.</p>
        </Reveal>
        <Reveal delay={.1}>
          <form className="panel contact-form" onSubmit={submitForm}>
            <h3>Send me a message</h3>
            <label>Your name<input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Enter your name" required /></label>
            <label>Email address<input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" required /></label>
            <label>Message<textarea rows="5" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Write your message..." required /></label>
            <button className="btn primary" type="submit" disabled={sending}>{sending ? 'Sending…' : 'Send Message'} <Send size={16} /></button>
            {formMessage && <p className="form-message" role="status">{formMessage}</p>}
          </form>
        </Reveal>
      </div>
    </section>
  )
}
