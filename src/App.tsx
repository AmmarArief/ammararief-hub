import { useEffect, useState } from 'react'
import { PROJECTS, type ProjectSlide } from './sites'

function ChevronLeft() {
  return (
    <svg viewBox="0 0 16 16" width="15" height="15" fill="none" aria-hidden="true">
      <path d="M10 3.5L5.5 8L10 12.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function ChevronRight() {
  return (
    <svg viewBox="0 0 16 16" width="15" height="15" fill="none" aria-hidden="true">
      <path d="M6 3.5L10.5 8L6 12.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function ArrowIcon({ external }: { external?: boolean }) {
  if (external) {
    return (
      <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true">
        <path
          d="M5 11L11 5M11 5H6M11 5V10"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true">
      <path
        d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function launchProject(project: ProjectSlide) {
  if (project.external) {
    window.open(project.href, '_blank', 'noopener,noreferrer')
  } else {
    window.location.href = project.href
  }
}

export default function App() {
  const [activeIndex, setActiveIndex] = useState(0)
  const active = PROJECTS[activeIndex] ?? PROJECTS[0]

  const goPrev = () => setActiveIndex((i) => (i - 1 + PROJECTS.length) % PROJECTS.length)
  const goNext = () => setActiveIndex((i) => (i + 1) % PROJECTS.length)

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      if (e.key === 'ArrowRight') {
        e.preventDefault()
        setActiveIndex((i) => (i + 1) % PROJECTS.length)
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        setActiveIndex((i) => (i - 1 + PROJECTS.length) % PROJECTS.length)
      } else if (e.key === 'Enter' && document.activeElement === document.body) {
        launchProject(PROJECTS[activeIndex])
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeIndex])

  const progressPct = ((activeIndex + 1) / PROJECTS.length) * 100

  return (
    <div className="canvas-shell">
      {/* Full-bleed crossfading project backdrops */}
      <div className="canvas-backdrops" aria-hidden="true">
        {PROJECTS.map((project, idx) => (
          <div
            key={project.id}
            className={`canvas-bg-layer ${idx === activeIndex ? 'is-active' : ''}`}
            style={{
              backgroundImage: `url(${project.backdrop})`,
              backgroundPosition: project.backdropPosition ?? 'center center',
            }}
          />
        ))}
        <div className="canvas-scrim" />
      </div>

      {/* Top editorial headline morphing per active project */}
      <header className="canvas-header">
        <div key={active.id} className="canvas-headline-wrap">
          <h1 className="canvas-headline">
            <span>{active.headlineLine1}</span>
            <span>{active.headlineLine2}</span>
          </h1>
        </div>

        <a
          className="canvas-gh-pill"
          href="https://github.com/AmmarArief"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>ammararief.dev</span>
          <ArrowIcon external />
        </a>
      </header>

      {/* Bottom interactive card deck: inactive frosted-glass tiles + expanded white active card */}
      <main className="canvas-deck-wrap">
        <div className="canvas-deck" role="tablist" aria-label="Projects and sites">
          {PROJECTS.map((project, idx) => {
            const isActive = idx === activeIndex

            if (isActive) {
              return (
                <article
                  key={project.id}
                  role="tabpanel"
                  className="deck-card is-expanded"
                  aria-label={project.title}
                >
                  <div className="expanded-top">
                    <img className="expanded-icon" src={project.icon} alt="" width={36} height={36} />
                    <span className="expanded-url">{project.urlLabel}</span>
                  </div>

                  <div className="expanded-body">
                    <h2 className="expanded-title">{project.title}</h2>
                    <p className="expanded-desc">{project.description}</p>
                  </div>

                  <div className="expanded-divider" />

                  <div className="expanded-footer">
                    <div className="expanded-stack">
                      {project.stack.map((item) => (
                        <span key={item} className="expanded-tag">
                          {item}
                        </span>
                      ))}
                    </div>

                    <a
                      className="expanded-cta"
                      href={project.href}
                      target={project.external ? '_blank' : undefined}
                      rel={project.external ? 'noopener noreferrer' : undefined}
                    >
                      <span>Open</span>
                      <ArrowIcon external={project.external} />
                    </a>
                  </div>
                </article>
              )
            }

            return (
              <button
                key={project.id}
                type="button"
                role="tab"
                aria-selected={false}
                className="deck-card is-glass"
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
              >
                <img className="glass-icon" src={project.icon} alt="" width={34} height={34} />
                <div className="glass-copy">
                  <span className="glass-title">{project.title}</span>
                  <span className="glass-sub">{project.shortLabel}</span>
                </div>
              </button>
            )
          })}
        </div>

        <footer className="canvas-controls">
          <div className="canvas-progress" aria-hidden="true">
            <span className="canvas-progress-fill" style={{ width: `${progressPct}%` }} />
          </div>

          <div className="canvas-nav-btns">
            <button
              type="button"
              className="canvas-nav-btn"
              onClick={goPrev}
              aria-label="Previous project"
            >
              <ChevronLeft />
            </button>
            <button
              type="button"
              className="canvas-nav-btn"
              onClick={goNext}
              aria-label="Next project"
            >
              <ChevronRight />
            </button>
          </div>
        </footer>
      </main>
    </div>
  )
}
