import { useEffect, useRef, useState } from 'react'
import './App.css'

const projects = [
  {
    title: 'Lumen Analytics',
    tag: 'Dashboard',
    desc: 'Real-time analytics platform for SaaS teams. Built with React, D3, and a custom WebSocket layer.',
    color: 'linear-gradient(135deg, #ff5b8a 0%, #a78bfa 100%)',
  },
  {
    title: 'Drift Maps',
    tag: 'Mobile',
    desc: 'A minimal travel journal that turns your trips into beautiful printable maps.',
    color: 'linear-gradient(135deg, #5eead4 0%, #60a5fa 100%)',
  },
  {
    title: 'Notebook OS',
    tag: 'Web App',
    desc: 'Markdown-first knowledge base with bi-directional links and full offline support.',
    color: 'linear-gradient(135deg, #fbbf24 0%, #ff5b8a 100%)',
  },
  {
    title: 'Pulse Studio',
    tag: 'Branding',
    desc: 'Identity system and microsite for an indie audio software company.',
    color: 'linear-gradient(135deg, #a78bfa 0%, #5eead4 100%)',
  },
]

const skills = [
  { name: 'React / Next.js', level: 95 },
  { name: 'TypeScript', level: 90 },
  { name: 'Design Systems', level: 88 },
  { name: 'Node.js / APIs', level: 82 },
  { name: 'Motion & WebGL', level: 75 },
  { name: 'Figma', level: 92 },
]

function useScrollY() {
  const [y, setY] = useState(0)
  useEffect(() => {
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => setY(window.scrollY))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])
  return y
}

function useReveal() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setVisible(true),
      { threshold: 0.15 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return [ref, visible]
}

function Nav() {
  const [open, setOpen] = useState(false)
  const links = [
    { href: '#about', label: 'About' },
    { href: '#work', label: 'Work' },
    { href: '#skills', label: 'Skills' },
    { href: '#contact', label: 'Contact' },
  ]
  return (
    <nav className="nav">
      <a href="#top" className="logo">
        <span className="logo-mark" />
        Alex Rivera
      </a>
      <button
        className="nav-toggle"
        aria-label="Toggle menu"
        onClick={() => setOpen(o => !o)}
      >
        <span /><span /><span />
      </button>
      <ul className={`nav-links ${open ? 'open' : ''}`}>
        {links.map(l => (
          <li key={l.href}>
            <a href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

function Hero({ y }) {
  return (
    <section id="top" className="hero">
      <div className="hero-bg" aria-hidden="true">
        <div
          className="orb orb-1"
          style={{ transform: `translate3d(${-y * 0.15}px, ${y * 0.4}px, 0)` }}
        />
        <div
          className="orb orb-2"
          style={{ transform: `translate3d(${y * 0.2}px, ${y * 0.25}px, 0)` }}
        />
        <div
          className="orb orb-3"
          style={{ transform: `translate3d(${y * 0.05}px, ${y * 0.6}px, 0)` }}
        />
        <div
          className="grid"
          style={{ transform: `translate3d(0, ${y * 0.1}px, 0)` }}
        />
      </div>

      <div
        className="hero-content"
        style={{
          transform: `translate3d(0, ${y * 0.3}px, 0)`,
          opacity: Math.max(0, 1 - y / 600),
        }}
      >
        <p className="eyebrow">Designer & Developer · Brooklyn, NY</p>
        <h1 className="hero-title">
          Crafting <em>thoughtful</em><br />
          digital experiences.
        </h1>
        <p className="hero-sub">
          I build interfaces that feel inevitable — the kind users don't notice
          because everything just works.
        </p>
        <div className="hero-cta">
          <a href="#work" className="btn btn-primary">View work</a>
          <a href="#contact" className="btn btn-ghost">Get in touch</a>
        </div>
      </div>

      <div className="scroll-hint" aria-hidden="true">
        <span>Scroll</span>
        <div className="scroll-line" />
      </div>
    </section>
  )
}

function About({ y }) {
  const [ref, visible] = useReveal()
  return (
    <section id="about" className={`about ${visible ? 'in' : ''}`} ref={ref}>
      <div className="container two-col">
        <div className="about-text">
          <p className="section-tag">About</p>
          <h2>
            Eight years turning fuzzy ideas into shipped products.
          </h2>
          <p className="lede">
            I work the seam between design and engineering — prototyping in
            code, designing in the browser, and obsessing over the small
            interactions that make a product feel alive.
          </p>
          <p>
            Previously at <strong>Linear</strong> and <strong>Figma</strong>.
            Now freelance, working with founders and design teams who care
            about details.
          </p>
        </div>
        <div
          className="about-card"
          style={{ transform: `translate3d(0, ${(y - 400) * -0.05}px, 0)` }}
        >
          <div className="card-stat">
            <span className="stat-num">47</span>
            <span className="stat-label">Shipped products</span>
          </div>
          <div className="card-stat">
            <span className="stat-num">8y</span>
            <span className="stat-label">Building on the web</span>
          </div>
          <div className="card-stat">
            <span className="stat-num">12</span>
            <span className="stat-label">Open source releases</span>
          </div>
        </div>
      </div>
    </section>
  )
}

function ProjectCard({ project, index, y }) {
  const [ref, visible] = useReveal()
  const offset = index % 2 === 0 ? -1 : 1
  return (
    <article
      ref={ref}
      className={`project ${visible ? 'in' : ''}`}
      style={{
        transform: `translate3d(0, ${(y - 1000) * 0.04 * offset}px, 0)`,
      }}
    >
      <div className="project-art" style={{ background: project.color }}>
        <span className="project-num">{String(index + 1).padStart(2, '0')}</span>
      </div>
      <div className="project-meta">
        <span className="project-tag">{project.tag}</span>
        <h3>{project.title}</h3>
        <p>{project.desc}</p>
        <a href="#" className="project-link">View case study →</a>
      </div>
    </article>
  )
}

function Work({ y }) {
  return (
    <section id="work" className="work">
      <div className="container">
        <div className="section-head">
          <p className="section-tag">Selected work</p>
          <h2>Recent things I've made.</h2>
        </div>
        <div className="projects">
          {projects.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} y={y} />
          ))}
        </div>
      </div>
    </section>
  )
}

function Skills({ y }) {
  const [ref, visible] = useReveal()
  return (
    <section id="skills" className={`skills ${visible ? 'in' : ''}`} ref={ref}>
      <div
        className="skills-bg"
        aria-hidden="true"
        style={{ transform: `translate3d(0, ${(y - 1800) * 0.15}px, 0)` }}
      />
      <div className="container two-col">
        <div>
          <p className="section-tag">Toolbox</p>
          <h2>What I reach for.</h2>
          <p className="lede">
            The tools change every few years; the taste behind the choices
            doesn't. Here's what I'm using right now.
          </p>
        </div>
        <ul className="skill-list">
          {skills.map((s, i) => (
            <li key={s.name} style={{ transitionDelay: `${i * 80}ms` }}>
              <div className="skill-row">
                <span>{s.name}</span>
                <span className="skill-num">{s.level}</span>
              </div>
              <div className="skill-bar">
                <div
                  className="skill-fill"
                  style={{ width: visible ? `${s.level}%` : '0%' }}
                />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Contact({ y }) {
  const [ref, visible] = useReveal()
  return (
    <section id="contact" className={`contact ${visible ? 'in' : ''}`} ref={ref}>
      <div
        className="contact-orb"
        aria-hidden="true"
        style={{ transform: `translate3d(0, ${(y - 2400) * -0.2}px, 0)` }}
      />
      <div className="container contact-inner">
        <p className="section-tag">Contact</p>
        <h2>Let's build something good.</h2>
        <p className="lede">
          I'm currently taking on a small number of projects for Q3.
          If you've got something interesting, I'd love to hear about it.
        </p>
        <a href="mailto:hello@alexrivera.dev" className="btn btn-primary big">
          hello@alexrivera.dev
        </a>
        <ul className="socials">
          <li><a href="#">Twitter</a></li>
          <li><a href="#">GitHub</a></li>
          <li><a href="#">Dribbble</a></li>
          <li><a href="#">Read.cv</a></li>
        </ul>
      </div>
      <footer className="footer">
        <span>© 2026 Alex Rivera</span>
        <span>Built with React, motion, and patience.</span>
      </footer>
    </section>
  )
}

function App() {
  const y = useScrollY()
  return (
    <>
      <Nav />
      <Hero y={y} />
      <About y={y} />
      <Work y={y} />
      <Skills y={y} />
      <Contact y={y} />
    </>
  )
}

export default App
