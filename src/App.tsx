import { useEffect, useState, type MouseEvent } from 'react'
import { SITES, type SiteEntry } from './sites'

function ArrowUpRight() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true">
      <path
        d="M5 11L11 5M11 5H6M11 5V10"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function ArrowRight() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true">
      <path
        d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function formatWitaTime(date: Date): string {
  return (
    new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone: 'Asia/Makassar',
    }).format(date) + ' WITA'
  )
}

function openSite(site: SiteEntry) {
  if (site.external) {
    window.open(site.href, '_blank', 'noopener,noreferrer')
  } else {
    window.location.href = site.href
  }
}

export default function App() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [now, setNow] = useState(() => new Date())
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 })

  const active = SITES[activeIndex] ?? SITES[0]

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 15_000)
    return () => window.clearInterval(id)
  }, [])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      const tag = (e.target as HTMLElement | null)?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA') return

      if (e.key === 'ArrowDown' || e.key === 'j') {
        e.preventDefault()
        setActiveIndex((i) => (i + 1) % SITES.length)
      } else if (e.key === 'ArrowUp' || e.key === 'k') {
        e.preventDefault()
        setActiveIndex((i) => (i - 1 + SITES.length) % SITES.length)
      } else if (e.key === 'Enter' && document.activeElement === document.body) {
        openSite(SITES[activeIndex])
      } else {
        const matchIndex = SITES.findIndex((s) => s.shortcut === e.key)
        if (matchIndex !== -1) {
          setActiveIndex(matchIndex)
        }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeIndex])

  const handleStageMove = (e: MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ rx: -py * 4.5, ry: px * 5.5 })
  }

  return (
    <div
      className="stage-shell"
      style={{ ['--stage-glow' as string]: active.glowColor }}
    >
      <div className="stage-ambient" aria-hidden="true" />

      <header className="stage-topbar">
        <div className="stage-brand">
          <span className="stage-pulse" aria-hidden="true" />
          <span className="stage-domain">ammararief.dev</span>
        </div>

        <div className="stage-top-meta">
          <span className="stage-clock">{formatWitaTime(now)}</span>
          <span className="stage-sep" aria-hidden="true">/</span>
          <a
            className="stage-gh"
            href="https://github.com/AmmarArief"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
            <ArrowUpRight />
          </a>
        </div>
      </header>

      <main className="stage-body">
        <section className="stage-rail" aria-label="Sites directory">
          <div className="stage-intro">
            <h1 className="stage-heading">M. Ammar R. Arief</h1>
            <p className="stage-lead">
              Software engineer in Makassar. Pick a workspace or project below to launch.
            </p>
          </div>

          <div className="stage-list" role="listbox" aria-label="Available sites">
            {SITES.map((site, idx) => {
              const isSelected = idx === activeIndex
              return (
                <div
                  key={site.id}
                  className={`rail-item ${isSelected ? 'is-selected' : ''}`}
                  onMouseEnter={() => setActiveIndex(idx)}
                >
                  <button
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    className="rail-select"
                    onClick={() => setActiveIndex(idx)}
                    onDoubleClick={() => openSite(site)}
                  >
                    <img className="rail-icon" src={site.icon} alt="" width={38} height={38} />
                    <span className="rail-text">
                      <span className="rail-title-row">
                        <span className="rail-title">{site.title}</span>
                        <span className="rail-status">{site.status}</span>
                      </span>
                      <span className="rail-sub">{site.tagline}</span>
                    </span>
                    <kbd className="rail-kbd" aria-hidden="true">{site.shortcut}</kbd>
                  </button>

                  <a
                    className="rail-go"
                    href={site.href}
                    target={site.external ? '_blank' : undefined}
                    rel={site.external ? 'noopener noreferrer' : undefined}
                    aria-label={`Open ${site.title}`}
                  >
                    {site.external ? <ArrowUpRight /> : <ArrowRight />}
                  </a>
                </div>
              )
            })}
          </div>

          <div className="stage-hints" aria-hidden="true">
            <span><kbd>↑</kbd> <kbd>↓</kbd> preview</span>
            <span><kbd>1</kbd>–<kbd>{SITES.length}</kbd> select</span>
            <span><kbd>↵</kbd> launch</span>
          </div>
        </section>

        <section className="stage-preview-col" aria-live="polite">
          <a
            key={active.id}
            className="stage-window"
            href={active.href}
            target={active.external ? '_blank' : undefined}
            rel={active.external ? 'noopener noreferrer' : undefined}
            onMouseMove={handleStageMove}
            onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
            style={{
              transform: `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            }}
          >
            <div className="win-chrome">
              <div className="win-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <div className="win-url">{active.urlLabel}</div>
              <span className="win-open-pill">
                Open {active.external ? <ArrowUpRight /> : <ArrowRight />}
              </span>
            </div>

            <div className="win-viewport">
              <img
                src={active.preview}
                alt={`${active.title} live preview`}
                style={{ objectPosition: active.previewPosition ?? 'center center' }}
              />
            </div>

            <div className="win-footer">
              <p className="win-desc">{active.description}</p>
              <div className="win-stack">
                {active.stack.map((tech) => (
                  <span key={tech} className="win-chip">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </a>
        </section>
      </main>
    </div>
  )
}
