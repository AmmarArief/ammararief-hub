import { useEffect, useState } from 'react'
import { PROJECTS, type ProjectSlide } from './sites'

function GitHubIcon() {
  return (
    <svg viewBox="0 0 16 16" width="15" height="15" fill="currentColor" aria-hidden="true">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  )
}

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
        {PROJECTS.map((project, idx) => {
          const isActive = idx === activeIndex
          if (project.backdropVideo) {
            return (
              <video
                key={project.id}
                src={project.backdropVideo}
                poster={project.backdrop}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                className={`canvas-bg-img ${isActive ? 'is-active' : ''}`}
                style={{ objectPosition: project.backdropPosition ?? 'center center' }}
              />
            )
          }
          return (
            <img
              key={project.id}
              src={project.backdrop}
              alt=""
              className={`canvas-bg-img ${isActive ? 'is-active' : ''}`}
              style={{ objectPosition: project.backdropPosition ?? 'center center' }}
              decoding="async"
            />
          )
        })}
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
          aria-label="AmmarArief on GitHub"
        >
          <GitHubIcon />
          <span>GitHub</span>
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
