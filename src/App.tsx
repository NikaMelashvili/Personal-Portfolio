import { useEffect, useState } from 'react'
import {
  careerStart,
  education,
  experience,
  hackathons,
  profile,
  projects,
  stackGroups,
} from './data.ts'

const YEAR = new Date().getFullYear()

const SECTIONS = [
  { id: 'work', label: 'work' },
  { id: 'experience', label: 'experience' },
  { id: 'education', label: 'education' },
  { id: 'hackathons', label: 'hackathons' },
  { id: 'contact', label: 'contact' },
]

/* ---------- helpers ---------- */

function monthsBetween(a: Date, b: Date) {
  return (b.getFullYear() - a.getFullYear()) * 12 + (b.getMonth() - a.getMonth()) + 1
}

function formatDuration(months: number) {
  const y = Math.floor(months / 12)
  const m = months % 12
  const parts = []
  if (y) parts.push(`${y} yr${y > 1 ? 's' : ''}`)
  if (m) parts.push(`${m} mo${m > 1 ? 's' : ''}`)
  return parts.join(' ')
}

function formatMonth(d: Date) {
  return d.toLocaleString('en', { month: 'short', year: 'numeric' })
}

const totalMonths = monthsBetween(careerStart, new Date())
const yearsLabel = `${Math.floor(totalMonths / 12)}+ yrs`
const yearsWords = (() => {
  const y = Math.floor(totalMonths / 12)
  const words = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine']
  return totalMonths % 12 >= 9 ? `nearly ${words[y + 1] ?? y + 1}` : `${words[y] ?? y}+`
})()

/* ---------- hooks ---------- */

function useActiveSection() {
  const [active, setActive] = useState<string | null>(null)
  useEffect(() => {
    const els = SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => el !== null,
    )
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
  return active
}

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('[data-reveal]')
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

function clock(timeZone: string) {
  return new Date().toLocaleTimeString('en-GB', { timeZone, hour: '2-digit', minute: '2-digit' })
}

function useLocalTime(timeZone: string) {
  const [time, setTime] = useState(() => clock(timeZone))
  useEffect(() => {
    const id = setInterval(() => setTime(clock(timeZone)), 15_000)
    return () => clearInterval(id)
  }, [timeZone])
  return time
}

/* ---------- small components ---------- */

function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  )
}

function SectionHead({ idx, title, aside }: { idx: string; title: string; aside?: string }) {
  return (
    <div className="section-head" data-reveal>
      <span className="mono idx">{idx}</span>
      <h2>{title}</h2>
      {aside && <span className="mono aside">{aside}</span>}
    </div>
  )
}

/* ---------- app ---------- */

export default function App() {
  const active = useActiveSection()
  const time = useLocalTime('Asia/Tbilisi')
  useReveal()
  const [menuOpen, setMenuOpen] = useState(false)
  const [first, last] = profile.name.split(' ')

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false)
    const onResize = () => window.innerWidth > 960 && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [menuOpen])

  return (
    <>
      <header className="nav">
        <a href="#top" className="mono logo">
          {profile.name}
        </a>
        <nav className="nav-links mono">
          {SECTIONS.map((s) => (
            <a key={s.id} href={`#${s.id}`} className={active === s.id ? 'active' : undefined}>
              {s.label}
            </a>
          ))}
        </nav>
        <span className="mono nav-time">Tbilisi {time}</span>
        <button
          className="mono menu-btn"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((o) => !o)}
        >
          {menuOpen ? 'close' : 'menu'}
        </button>
      </header>

      <div id="mobile-menu" className={`mobile-menu${menuOpen ? ' open' : ''}`} inert={!menuOpen} aria-hidden={!menuOpen}>
        <nav>
          {SECTIONS.map((s, i) => (
            <a key={s.id} href={`#${s.id}`} onClick={() => setMenuOpen(false)}>
              <span className="mono">{String(i + 1).padStart(2, '0')}</span>
              {s.label}
            </a>
          ))}
        </nav>
        <div className="mobile-menu-foot mono">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <a href={profile.github} target="_blank" rel="noreferrer">
            github
          </a>
        </div>
      </div>

      <main id="top">
        {/* ---------- hero ---------- */}
        <section className="hero">
          <p className="mono eyebrow">
            <span className="pulse" /> Available for new work · {profile.location}
          </p>
          <h1 className="display">
            {first} <em>{last}</em>
          </h1>
          <p className="mono role">{profile.role}</p>
          <div className="hero-grid">
            <p className="lede">
              I’ve spent <em>{yearsWords} years</em> building backends that scale and
              frontends that stay out of the way. Java and Spring at
              the core, with Angular, React and containers around them.
            </p>
            <div className="hero-cta">
              <a className="btn" href="#work">
                Selected work <Arrow />
              </a>
              <a className="btn ghost" href={profile.github} target="_blank" rel="noreferrer">
                GitHub <Arrow />
              </a>
            </div>
          </div>

          <dl className="stats">
            <div>
              <dt className="mono">experience</dt>
              <dd>{yearsLabel}</dd>
            </div>
            <div>
              <dt className="mono">based in</dt>
              <dd>Tbilisi</dd>
            </div>
            <div>
              <dt className="mono">core stack</dt>
              <dd>Java · Spring</dd>
            </div>
            <div>
              <dt className="mono">studying</dt>
              <dd>MSc CS</dd>
            </div>
          </dl>
        </section>

        {/* ---------- work ---------- */}
        <section id="work" className="section">
          <SectionHead idx="01" title="Selected work" aside={`${projects.length} projects`} />

          <ol className="projects">
            {projects.map((p, i) => (
              <li key={p.title} data-reveal>
                <a href={p.repo} target="_blank" rel="noreferrer" className="project">
                  <span className="mono num">{String(i + 1).padStart(2, '0')}</span>
                  <div className="project-main">
                    <h3>{p.title}</h3>
                    <p>{p.blurb}</p>
                    <ul className="tags mono">
                      {p.tags.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  </div>
                  <Arrow />
                </a>
              </li>
            ))}
          </ol>

          <a className="github-cta" href={profile.github} target="_blank" rel="noreferrer" data-reveal>
            <span>
              More experiments, APIs and side projects live on <em>GitHub</em>.
            </span>
            <span className="mono github-link">
              check it out <Arrow />
            </span>
          </a>
        </section>

        {/* ---------- experience ---------- */}
        <section id="experience" className="section">
          <SectionHead idx="02" title="Experience" aside={formatDuration(totalMonths)} />

          <ol className="jobs">
            {experience.map((j) => {
              const months = monthsBetween(j.start, j.end ?? new Date())
              return (
                <li key={j.role + j.start.toISOString()} className="job" data-reveal>
                  <div className="job-meta">
                    <span className="mono when">
                      {formatMonth(j.start)} — {j.end ? formatMonth(j.end) : 'present'}
                    </span>
                    <span className="mono duration">{formatDuration(months)}</span>
                    {!j.end && (
                      <span className="mono now">
                        <span className="pulse" /> current
                      </span>
                    )}
                  </div>
                  <div className="job-main">
                    <h3>{j.role}</h3>
                    <p className="where">
                      {j.company ? `${j.company} · ` : ''}
                      {j.location}
                    </p>
                    <p className="summary">{j.summary}</p>
                    <ul className="highlights">
                      {j.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                    <ul className="tags mono">
                      {j.tags.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  </div>
                </li>
              )
            })}
          </ol>

          <div className="stack-grid" data-reveal>
            {stackGroups.map((g) => (
              <div key={g.label} className="stack-col">
                <span className="mono label">{g.label}</span>
                <ul>
                  {g.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* ---------- education ---------- */}
        <section id="education" className="section">
          <SectionHead idx="03" title="Education" />

          <ol className="edu">
            {education.map((e) => (
              <li key={e.degree} data-reveal>
                <span className="mono when">{e.when}</span>
                <div>
                  <h3>{e.degree}</h3>
                  <p className="where">{e.school}</p>
                  {e.note && <p className="note">{e.note}</p>}
                </div>
                {e.status && (
                  <span className={`mono status ${e.status === 'in progress' ? 'live' : ''}`}>
                    {e.status}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </section>

        {/* ---------- hackathons ---------- */}
        <section id="hackathons" className="section">
          <SectionHead idx="04" title="Hackathons" aside="& recognition" />

          <div className="awards">
            {hackathons.map((h) => {
              const Tag = h.repo ? 'a' : 'div'
              return (
                <Tag
                  key={h.event}
                  className="award"
                  data-reveal
                  {...(h.repo ? { href: h.repo, target: '_blank', rel: 'noreferrer' } : {})}
                >
                  <div className="award-top mono">
                    <span>{h.when}</span>
                    <span className="result">{h.result}</span>
                  </div>
                  <h3>{h.event}</h3>
                  <p className="award-project">
                    <em>{h.project}</em>
                    {h.repo && <Arrow />}
                  </p>
                  <p className="note">{h.note}</p>
                </Tag>
              )
            })}
          </div>
        </section>

        {/* ---------- contact ---------- */}
        <section id="contact" className="section contact">
          <SectionHead idx="05" title="Contact" />
          <p className="display contact-line" data-reveal>
            Have a project in mind?
            <br />
            <em>Let’s talk.</em>
          </p>
          <a className="mail" href={`mailto:${profile.email}`}>
            {profile.email} <Arrow />
          </a>
          <div className="socials mono">
            <a href={profile.github} target="_blank" rel="noreferrer">
              github
            </a>
            {profile.linkedin && (
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                linkedin
              </a>
            )}
          </div>
        </section>
      </main>

      <footer className="footer mono">
        <span>
          © {YEAR} {profile.name}
        </span>
        <a href="#top">back to top ↑</a>
      </footer>
    </>
  )
}
