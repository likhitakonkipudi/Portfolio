import React, { useEffect, useState } from 'react'
import { profile, focusAreas, skills, experience, education, certifications, projects } from './data'

const paths = {
  code: 'M9 6 3 12l6 6m6-12 6 6-6 6m-2-14-2 16',
  spark: 'M12 2c0 6-4 10-10 10 6 0 10 4 10 10 0-6 4-10 10-10-6 0-10-4-10-10Z',
  chart: 'M4 19V5m0 14h16M8 15l4-5 4 3 4-6',
  window: 'M4 5h16v14H4zM4 9h16m-13-2h.01m3 0h.01',
  database: 'M4 7c0-2 3.6-4 8-4s8 2 8 4-3.6 4-8 4-8-2-8-4Zm0 0v5c0 2 3.6 4 8 4s8-2 8-4V7M4 12v5c0 2 3.6 4 8 4s8-2 8-4v-5',
  cloud: 'M7 18h12a4 4 0 0 0 .5-8A7 7 0 0 0 6 9a4.5 4.5 0 0 0 1 9Z',
  arrow: 'M7 17 17 7M7 7h10v10',
  down: 'M12 4v15m-6-6 6 6 6-6',
  menu: 'M4 7h16M4 12h16M4 17h16',
  close: 'M6 6l12 12M18 6 6 18',
  location: 'M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Zm-5 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  github: 'M9 19c-4 1-4-2-6-2m12 4v-4c0-1 .2-2-.5-2.5C18 14 21 13 21 8a5 5 0 0 0-1-3.5C20 3 19 2 19 2s-2 0-4 2a13 13 0 0 0-6 0C7 2 5 2 5 2S4 3 4 4.5A5 5 0 0 0 3 8c0 5 3 6 6.5 6.5C8.8 15 9 16 9 17v4',
  linkedin: 'M5 9v11M5 5h.01M10 20V9m0 4a5 5 0 0 1 5-4c3 0 4 2 4 5v6',
  mail: 'M3 5h18v14H3zM3 6l9 7 9-7',
  cap: 'M2 8l10-5 10 5-10 5-10-5Zm4 2v7c3 3 9 3 12 0v-7m4-2v8',
}

function Icon({ name, className = '' }) {
  return <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>
}

const navigation = [
  ['about', 'About'],
  ...(projects.length ? [['projects', 'Projects']] : []),
  ['skills', 'Skills'],
  ['experience', 'Experience'],
  ['certifications', 'Certifications'],
  ['contact', 'Contact'],
]

function ExternalLink({ href, children, className = '', icon = 'arrow' }) {
  return <a href={href} className={className} target={href.startsWith('mailto:') ? undefined : '_blank'} rel={href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}>{children}<Icon name={icon} /></a>
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('')
  useEffect(() => {
    const update = () => {
      const y = window.scrollY + 170
      let current = ''
      for (const [id] of navigation) {
        const el = document.getElementById(id)
        if (el && el.offsetTop <= y) current = id
      }
      if (window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) current = 'contact'
      setActive(current)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update) }
  }, [])
  useEffect(() => {
    const close = e => { if (e.key === 'Escape') setMenuOpen(false) }
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [])
  return <header className="header">
    <div className="container header-inner">
      <a href="#home" className="brand" aria-label="Likhita, home" onClick={() => setMenuOpen(false)}><span className="brand-mark">L.</span><span>likhita<span className="brand-dot">.</span></span></a>
      <button className="menu-toggle" aria-expanded={menuOpen} aria-controls="main-nav" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} onClick={() => setMenuOpen(!menuOpen)}><Icon name={menuOpen ? 'close' : 'menu'} /></button>
      <nav id="main-nav" className={menuOpen ? 'nav open' : 'nav'} aria-label="Main navigation">
        {navigation.map(([id, label]) => <a className={active === id ? 'active' : ''} aria-current={active === id ? 'location' : undefined} key={id} href={'#' + id} onClick={() => setMenuOpen(false)}>{label}</a>)}
      </nav>
      <ExternalLink className="header-link" href={profile.links.github}>GitHub</ExternalLink>
    </div>
  </header>
}

function SectionHeading({ eyebrow, title, children }) {
  return <div className="section-heading"><div><p className="eyebrow">{eyebrow}</p><h2>{title}</h2></div>{children && <p className="section-intro">{children}</p>}</div>
}

function Hero() {
  return <section className="hero container" id="home" aria-labelledby="hero-title">
    <div className="hero-copy">
      <div className="availability"><span className="status-dot" />{profile.status}</div>
      <p className="hero-kicker">Hi, I’m {profile.shortName}.</p>
      <h1 id="hero-title">Building software.<br /><em>Making AI useful.</em></h1>
      <p className="hero-description">I’m a computer science graduate with hands-on experience in web applications, retrieval-augmented AI and data-driven solutions. I enjoy turning complex problems into clear, dependable software.</p>
      <div className="hero-actions"><a className="button primary" href={projects.length ? "#projects" : "#about"}>{projects.length ? "Explore my projects" : "Get to know me"} <Icon name="down" /></a>{profile.links.resume ? <a className="button secondary" href={profile.links.resume} download="Likhita_Software_Engineering_AI_Resume.pdf">Download résumé <Icon name="down" /></a> : <ExternalLink className="button secondary" href={profile.links.github}>Explore my GitHub</ExternalLink>}</div>
      <div className="hero-footer"><Icon name="location" />{profile.location}<span className="small-separator" />2026 graduate</div>
    </div>
    <div className="profile-tile">
      <div className="tile-top"><span className="tile-label">SOFTWARE · AI · ML</span><span className="tile-glint" aria-hidden="true">✧</span></div>
      <div className="monogram-area" aria-hidden="true"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><span className="monogram">L<span>.</span></span><span className="orbit-star">✳</span></div>
      <div className="tile-info">
        <p className="tile-name">{profile.name}</p>
        <p>{profile.headline}</p>
        <div className="tile-rule" />
        <div className="tile-details"><div><span>EDUCATION</span><strong>B.Tech · AI & ML</strong></div><div><span>CGPA</span><strong>{education.grade}</strong></div></div>
      </div>
    </div>
  </section>
}

function About() {
  return <section id="about" className="section container">
    <SectionHeading eyebrow="About me" title={<>Curiosity meets <em>craft.</em></>}>A multidisciplinary foundation, with a growing focus on building thoughtful, real-world applications.</SectionHeading>
    <div className="focus-grid">{focusAreas.map(item => <article className="focus-card" key={item.title}><span className="icon-square"><Icon name={item.icon} /></span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
  </section>
}

function Skills() {
  return <section id="skills" className="section skills-section"><div className="container">
    <SectionHeading eyebrow="Technical toolkit" title={<>What I <em>work with.</em></>}>Technologies I’ve used or studied across applications, AI, machine learning and deployment.</SectionHeading>
    <div className="skills-grid">{skills.map(group => <article key={group.title} className="skill-card"><h3><Icon name={group.icon} />{group.title}</h3><ul className="tag-list">{group.items.map(item => <li key={item}>{item}</li>)}</ul></article>)}</div>
  </div></section>
}

function Experience() {
  return <section id="experience" className="section container">
    <SectionHeading eyebrow="Experience & education" title={<>Learning by <em>doing.</em></>}>Internships and academic experience that shaped the way I approach software development.</SectionHeading>
    <div className="experience-grid"><div className="timeline">{experience.map(item => <article className="timeline-item" key={item.company}><span className="timeline-dot" aria-hidden="true" /><div className="timeline-head"><div><h3>{item.role}</h3><p className="company">{item.company}</p></div><span className="date">{item.dates} · {item.type}</span></div><p className="timeline-summary">{item.summary}</p><ul className="mini-tags">{item.tools.map(tool => <li key={tool}>{tool}</li>)}</ul></article>)}</div>
      <article className="education-card"><span className="icon-square"><Icon name="cap" /></span><p className="eyebrow">Education</p><h3>{education.degree}</h3><p>{education.institution}</p><div className="education-bottom"><span>{education.dates}</span><div><strong>{education.grade}</strong><small>CGPA</small></div></div></article>
    </div>
  </section>
}

function ProjectFlow({ project }) {
  return <div className={'project-visual ' + project.tone}>
    <div className="project-visual-head">
      <span className="project-visual-label">{project.flowLabel || "Working flow"}</span>
      {project.stat && <div className="project-stat"><strong>{project.stat}</strong><span>{project.statLabel}</span></div>}
    </div>
    <ol className="project-flow">
      {project.flow.map((step, index) => <li key={step.title}>
        <div className="flow-node"><span className="flow-icon"><Icon name={step.icon} /></span><div><strong>{step.title}</strong><small>{step.note}</small></div></div>
        {index < project.flow.length - 1 && <span className="flow-connector" aria-hidden="true">↓</span>}
      </li>)}
    </ol>
  </div>
}

function ProjectCard({ project }) {
  return <article className="project-card" aria-labelledby={project.id + '-title'}>
    <div className="project-main">
      <div className="project-content">
        <p className="project-category">{project.category}</p>
        <h3 id={project.id + '-title'}>{project.title}</h3>
        <p className="project-subtitle">{project.subtitle}</p>
        <p className="project-description">{project.description}</p>
        <ul className="tag-list" aria-label="Project technology stack">{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
        <div className="project-links">
          {project.url && <ExternalLink className="button primary" href={project.url}>View live project</ExternalLink>}
          {project.source && <ExternalLink className="button secondary" href={project.source}>Source code</ExternalLink>}
          {project.documentation && <ExternalLink className="button secondary" href={project.documentation}>GitHub overview</ExternalLink>}
        </div>
      </div>
      {project.image ? <img className="project-image" src={project.image} alt={project.imageAlt || project.title + ' interface'} loading="lazy" /> : <ProjectFlow project={project} />}
    </div>
    <details className="project-details">
      <summary><span><span className="details-title">Technical case study</span><span className="details-caption">Problem, solution, architecture and implementation</span></span><span className="details-toggle"><span className="when-closed">Read more</span><span className="when-open">Read less</span><span className="details-chevron" aria-hidden="true">⌄</span></span></summary>
      <div className="case-content">
        <div className="case-grid">
          <div><h4>The problem</h4><p>{project.problem}</p></div>
          <div><h4>The solution</h4><p>{project.solution}</p></div>
        </div>
        <div className="architecture-note"><h4>System architecture</h4><p>{project.architecture}</p></div>
        <h4>Implementation highlights</h4>
        <ul className="contribution-list">{project.contributions.map(item => <li key={item}>{item}</li>)}</ul>
        {project.access && <p className="access-note">{project.access}</p>}
      </div>
    </details>
  </article>
}

function Projects() {
  if (!projects.length) return null
  return <section id="projects" className="section projects-section"><div className="container">
    <SectionHeading eyebrow="Selected projects" title={<>Ideas in <em>practice.</em></>}>Explore the live applications, how they work, and the engineering behind them.</SectionHeading>
    <div className="projects-grid">{projects.map(project => <ProjectCard key={project.id} project={project} />)}</div>
  </div></section>
}

function Certifications() {
  return <section id="certifications" className="section container">
    <SectionHeading eyebrow="Continuous learning" title={<>Always <em>learning.</em></>}>Completed courses, training and practical learning experiences across AI and technology.</SectionHeading>
    <div className="cert-grid">{certifications.map(cert => <article className="cert-card" key={cert.name}><span className={'issuer-mark ' + cert.tone} aria-hidden="true">{cert.mark}</span><div><p className="cert-issuer">{cert.issuer}</p><h3>{cert.name}</h3><p className="cert-type">{cert.kind}</p>{cert.credential && <ExternalLink href={cert.credential} className="credential-link">View credential</ExternalLink>}</div></article>)}</div>
  </section>
}

function Contact() {
  return <section className="section contact-section" id="contact"><div className="container"><div className="contact-card"><div><p className="eyebrow">Get in touch</p><h2>Let’s connect<br />and <em>build something.</em></h2><p>I’m exploring entry-level opportunities in software engineering, applied AI and related technical roles.</p></div><div className="contact-links">
    {profile.links.email && <ExternalLink href={'mailto:' + profile.links.email} className="contact-link email-link"><span><Icon name="mail" /><span className="contact-email-address">{profile.links.email}</span></span></ExternalLink>}
    <ExternalLink href={profile.links.linkedin} className="contact-link"><span><Icon name="linkedin" />LinkedIn</span></ExternalLink>
    <ExternalLink href={profile.links.github} className="contact-link"><span><Icon name="github" />GitHub</span></ExternalLink>
    <ExternalLink href={profile.links.leetcode} className="contact-link"><span><Icon name="code" />LeetCode</span></ExternalLink>
    {profile.links.hackerrank && <ExternalLink href={profile.links.hackerrank} className="contact-link"><span><Icon name="code" />HackerRank</span></ExternalLink>}
    {profile.links.resume && <a href={profile.links.resume} className="contact-link" download="Likhita_Software_Engineering_AI_Resume.pdf"><span>Download résumé</span><Icon name="down" /></a>}
  </div></div></div></section>
}

function Footer() {
  return <footer className="footer"><div className="container footer-inner"><a href="#home" className="brand"><span className="brand-mark">L.</span><span>likhita<span className="brand-dot">.</span></span></a><p>© {new Date().getFullYear()} {profile.name}</p><a href="#home" className="back-top">Back to top ↑</a></div></footer>
}

export default function App() {
  return <><a className="skip-link" href="#home">Skip to content</a><Header /><main><Hero /><About /><Projects /><Skills /><Experience /><Certifications /><Contact /></main><Footer /></>
}

