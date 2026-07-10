import { useEffect, useRef } from 'react'
import { summary } from '../data/resumeData'
import './About.css'

export default function About() {
  const ref = useRef(null)

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) ref.current?.classList.add('visible') },
      { threshold: 0.2 }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section id="about" className="section">
      <p className="section-label">Who I Am</p>
      <h2 className="section-title">About Me</h2>
      <div className="about-grid fade-in" ref={ref}>
        <div className="about-text card">
          <p>{summary}</p>
        </div>
        <div className="about-highlights">
          {[
            { icon: '💻', title: 'Apex & Lightning Development', desc: 'Apex, Triggers, Lightning Web Components, Aura Components, and Visualforce for scalable, bulkified, well-tested platform solutions.' },
            { icon: '🔗', title: 'Automation & Integration', desc: 'Flows, Process Builder, and REST/SOAP integrations with core banking, EHR, and third-party systems using secure authentication patterns.' },
            { icon: '🔒', title: 'Security & Governance', desc: 'Profiles, Permission Sets, Role Hierarchies, Field-Level Security, and Shield Platform Encryption enforcing compliant, maintainable platform design.' },
          ].map(h => (
            <div key={h.title} className="about-highlight card">
              <span className="about-highlight-icon">{h.icon}</span>
              <div>
                <h4 className="about-highlight-title">{h.title}</h4>
                <p className="about-highlight-desc">{h.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
