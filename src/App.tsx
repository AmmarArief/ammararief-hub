import { type MouseEvent as ReactMouseEvent, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { PROJECTS, type ProjectSlide } from './sites'

function GitHubIcon() {
  return (
    <svg viewBox="0 0 16 16" width="15" height="15" fill="currentColor" aria-hidden="true">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  )
}

function DiscordIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
      <path d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028ZM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418Zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418Z" />
    </svg>
  )
}

function ThreadsIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
      <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32L7.734 7.847c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65Zm1.003-11.69c-.242 0-.487.007-.739.021-1.836.103-2.98.946-2.916 2.143.067 1.256 1.452 1.839 2.784 1.767 1.224-.065 2.818-.543 3.086-3.71a10.5 10.5 0 0 0-2.215-.221Z" />
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
      <path d="M3.5 6.5 12 13l8.5-6.5" />
    </svg>
  )
}

const SOCIALS = [
  { id: 'github', name: 'GitHub', label: 'GitHub', href: 'https://github.com/AmmarArief', icon: <GitHubIcon />, external: true },
  { id: 'discord', name: 'Discord', label: 'Discord · inimar', href: 'https://discord.com/users/923666378421051462', icon: <DiscordIcon />, external: true },
  { id: 'threads', name: 'Threads', label: 'Threads · @marmdhn', href: 'https://www.threads.com/@marmdhn', icon: <ThreadsIcon />, external: true },
  { id: 'instagram', name: 'Instagram', label: 'Instagram', href: 'https://www.instagram.com/marprojector/', icon: <InstagramIcon />, external: true },
  { id: 'email', name: 'Email', label: 'Email', href: 'mailto:marmdhn28@gmail.com', icon: <MailIcon />, external: false },
]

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

function ProjectIcon({ project, size }: { project: ProjectSlide; size: number }) {
  return (
    <img
      className={size >= 36 ? 'expanded-icon' : 'glass-icon'}
      src={project.icon}
      alt=""
      width={size}
      height={size}
      decoding="async"
    />
  )
}

export default function App() {
  const [activeIndex, setActiveIndex] = useState(0)
  const shellRef = useRef<HTMLDivElement>(null)
  const deckWrapRef = useRef<HTMLDivElement>(null)
  const deckRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([])
  const backdropWrapRef = useRef<HTMLDivElement>(null)
  const progressFillRef = useRef<HTMLSpanElement>(null)
  const didMountRef = useRef(false)
  const lastHoverPosRef = useRef<{ x: number; y: number } | null>(null)
  const activeIndexRef = useRef(0)
  activeIndexRef.current = activeIndex

  const active = PROJECTS[activeIndex] ?? PROJECTS[0]

  const switchTo = useCallback((nextIdx: number) => {
    if (nextIdx === activeIndexRef.current) return
    setActiveIndex(nextIdx)
  }, [])

  const handleCardHover = useCallback(
    (nextIdx: number, e: ReactMouseEvent<HTMLButtonElement>) => {
      if (nextIdx === activeIndexRef.current) return
      const prev = lastHoverPosRef.current
      if (prev && Math.hypot(e.clientX - prev.x, e.clientY - prev.y) <= 6) return
      lastHoverPosRef.current = { x: e.clientX, y: e.clientY }
      switchTo(nextIdx)
    },
    [switchTo],
  )

  const goPrev = useCallback(() => {
    switchTo((activeIndexRef.current - 1 + PROJECTS.length) % PROJECTS.length)
  }, [switchTo])

  const goNext = useCallback(() => {
    switchTo((activeIndexRef.current + 1) % PROJECTS.length)
  }, [switchTo])

  // Initial GSAP hero entrance choreography + subtle backdrop pointer parallax
  useLayoutEffect(() => {
    const shell = shellRef.current
    if (!shell) return

    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
        tl.fromTo(
          '.canvas-bg-img.is-active',
          { scale: 1.045 },
          { scale: 1, duration: 0.95 },
          0,
        )
          .from(
            '.canvas-headline-line',
            { y: 42, opacity: 0, duration: 0.78, stagger: 0.08, ease: 'power4.out' },
            0.08,
          )
          .from(
            '.canvas-socials',
            { y: -14, opacity: 0, duration: 0.62 },
            0.16,
          )
          .from(
            '.deck-card',
            { y: 30, opacity: 0, scale: 0.96, duration: 0.72, stagger: 0.09 },
            0.22,
          )
          .from(
            '.canvas-controls',
            { y: 12, opacity: 0, duration: 0.5 },
            0.4,
          )
      }, shell)

      const bgWrap = backdropWrapRef.current
      let onMove: ((e: MouseEvent) => void) | null = null
      if (bgWrap && window.matchMedia('(pointer: fine)').matches) {
        const xTo = gsap.quickTo(bgWrap, 'x', { duration: 0.85, ease: 'power3.out' })
        const yTo = gsap.quickTo(bgWrap, 'y', { duration: 0.85, ease: 'power3.out' })
        onMove = (e: MouseEvent) => {
          const nx = e.clientX / window.innerWidth - 0.5
          const ny = e.clientY / window.innerHeight - 0.5
          xTo(-nx * 14)
          yTo(-ny * 9)
        }
        window.addEventListener('mousemove', onMove, { passive: true })
      }

      return () => {
        ctx.revert()
        if (onMove) window.removeEventListener('mousemove', onMove)
      }
    })

    return () => mm.revert()
  }, [])

  const applyCardLayout = useCallback((targetIndex: number, instant: boolean) => {
    const isMobile = window.matchMedia('(max-width: 760px)').matches

    cardRefs.current.forEach((card, idx) => {
      if (!card) return
      const isActive = idx === targetIndex
      const expandedInner = card.querySelector('.expanded-inner')
      const glassHit = card.querySelector('.glass-hit')

      const boxVars: gsap.TweenVars = isMobile
        ? {
            width: '100%',
            height: isActive ? 'auto' : 62,
            backgroundColor: isActive ? '#ffffff' : 'rgba(255, 255, 255, 0.14)',
            borderColor: isActive ? 'rgba(255, 255, 255, 0.92)' : 'rgba(255, 255, 255, 0.24)',
            borderRadius: isActive ? 20 : 16,
          }
        : {
            width: isActive ? 460 : 184,
            height: isActive ? 238 : 162,
            backgroundColor: isActive ? '#ffffff' : 'rgba(255, 255, 255, 0.14)',
            borderColor: isActive ? 'rgba(255, 255, 255, 0.92)' : 'rgba(255, 255, 255, 0.24)',
            borderRadius: isActive ? 22 : 18,
          }

      if (instant) {
        gsap.set(card, boxVars)
        if (expandedInner) gsap.set(expandedInner, { autoAlpha: isActive ? 1 : 0, y: 0 })
        if (glassHit) gsap.set(glassHit, { autoAlpha: isActive ? 0 : 1 })
        return
      }

      gsap.to(card, {
        ...boxVars,
        duration: 0.48,
        ease: 'power3.inOut',
        overwrite: 'auto',
      })

      if (expandedInner) {
        gsap.to(expandedInner, {
          autoAlpha: isActive ? 1 : 0,
          y: isActive ? 0 : 6,
          duration: isActive ? 0.28 : 0.12,
          delay: isActive ? 0.18 : 0,
          ease: 'power2.out',
          overwrite: 'auto',
        })
      }

      if (glassHit) {
        gsap.to(glassHit, {
          autoAlpha: isActive ? 0 : 1,
          duration: isActive ? 0.12 : 0.24,
          delay: isActive ? 0 : 0.2,
          ease: 'power2.out',
          overwrite: 'auto',
        })
      }
    })

    // Smoothly pan the horizontal deck on desktop so active card stays comfortably in view
    if (!isMobile && deckRef.current && deckWrapRef.current) {
      const gap = 14
      const expandedW = 460
      const glassW = 184
      const totalW = expandedW + (PROJECTS.length - 1) * glassW + (PROJECTS.length - 1) * gap
      const viewportW = deckWrapRef.current.clientWidth
      const activeStart = targetIndex * (glassW + gap)
      const targetCenter = activeStart + expandedW / 2 - viewportW * 0.38
      const maxShift = Math.max(0, totalW - viewportW)
      const shiftX = -Math.max(0, Math.min(maxShift, targetCenter))
      if (instant) {
        gsap.set(deckRef.current, { x: shiftX })
      } else {
        gsap.to(deckRef.current, { x: shiftX, duration: 0.52, ease: 'power3.inOut', overwrite: 'auto' })
      }
    } else if (isMobile && deckRef.current) {
      gsap.set(deckRef.current, { x: 0 })
    }
  }, [])

  // Recompute card dimensions and deck pan only when viewport width or breakpoint changes
  // (ignore height-only ResizeObserver ticks caused by cards mid-animation)
  useEffect(() => {
    const deckWrap = deckWrapRef.current
    if (!deckWrap) return

    const mq = window.matchMedia('(max-width: 760px)')
    let lastWidth = deckWrap.clientWidth
    let lastMobile = mq.matches

    const syncLayout = () => {
      const nextWidth = deckWrap.clientWidth
      const nextMobile = mq.matches
      if (nextWidth === lastWidth && nextMobile === lastMobile) return
      lastWidth = nextWidth
      lastMobile = nextMobile
      applyCardLayout(activeIndexRef.current, true)
    }

    const ro = new ResizeObserver(syncLayout)
    ro.observe(deckWrap)
    mq.addEventListener('change', syncLayout)

    return () => {
      ro.disconnect()
      mq.removeEventListener('change', syncLayout)
    }
  }, [applyCardLayout])

  // GSAP synchronized card expand/collapse + backdrop crossfade + headline & progress
  useLayoutEffect(() => {
    const shell = shellRef.current
    if (!shell) return

    const progressPct = ((activeIndex + 1) / PROJECTS.length) * 100
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const isMobile = window.matchMedia('(max-width: 760px)').matches

    // Play only the active video backdrop (skip autoplay under prefers-reduced-motion)
    videoRefs.current.forEach((vid, idx) => {
      if (!vid) return
      if (idx === activeIndex && !reduceMotion) {
        void vid.play().catch(() => undefined)
      } else {
        vid.pause()
      }
    })

    if (!didMountRef.current) {
      didMountRef.current = true
      applyCardLayout(activeIndex, true)
      if (progressFillRef.current) {
        gsap.set(progressFillRef.current, { width: `${progressPct}%` })
      }
      gsap.set('.canvas-bg-img', { opacity: 0 })
      gsap.set(`.canvas-bg-img[data-slide="${activeIndex}"]`, { opacity: 1 })
      return
    }

    if (reduceMotion) {
      applyCardLayout(activeIndex, true)
      gsap.set('.canvas-bg-img', { opacity: 0, scale: 1 })
      gsap.set(`.canvas-bg-img[data-slide="${activeIndex}"]`, { opacity: 1, scale: 1 })
      if (progressFillRef.current) {
        gsap.set(progressFillRef.current, { width: `${progressPct}%` })
      }
      if (isMobile) {
        cardRefs.current[activeIndex]?.scrollIntoView({ block: 'nearest', behavior: 'auto' })
      }
      return
    }

    // 1. Synchronized GSAP card expand / collapse with zero text reflow
    applyCardLayout(activeIndex, false)
    if (isMobile) {
      window.setTimeout(() => {
        cardRefs.current[activeIndex]?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
      }, 220)
    }

    // 2. Full-bleed backdrop crossfade + subtle depth settle
    gsap.to(`.canvas-bg-img:not([data-slide="${activeIndex}"])`, {
      opacity: 0,
      scale: 1.04,
      duration: 0.72,
      ease: 'power2.out',
      overwrite: 'auto',
    })
    gsap.fromTo(
      `.canvas-bg-img[data-slide="${activeIndex}"]`,
      { scale: 1.045 },
      { opacity: 1, scale: 1, duration: 0.82, ease: 'power3.out', overwrite: 'auto' },
    )

    // 3. Split-line headline entrance
    gsap.fromTo(
      '.canvas-headline-line',
      { y: 26, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.54, stagger: 0.06, ease: 'power4.out', overwrite: 'auto' },
    )

    // 4. Progress bar fill
    if (progressFillRef.current) {
      gsap.to(progressFillRef.current, {
        width: `${progressPct}%`,
        duration: 0.48,
        ease: 'power3.out',
        overwrite: 'auto',
      })
    }
  }, [activeIndex, applyCardLayout])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      if (e.key === 'ArrowRight') {
        e.preventDefault()
        goNext()
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        goPrev()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [goNext, goPrev])

  return (
    <div ref={shellRef} className="canvas-shell">
      {/* Full-bleed crossfading project backdrops with subtle GSAP parallax */}
      <div className="canvas-backdrops" aria-hidden="true">
        <div ref={backdropWrapRef} className="canvas-backdrops-inner">
          {PROJECTS.map((project, idx) => {
            const isActive = idx === activeIndex
            if (project.backdropVideo) {
              return (
                <video
                  key={project.id}
                  ref={(el) => {
                    videoRefs.current[idx] = el
                  }}
                  data-slide={idx}
                  src={project.backdropVideo}
                  poster={project.backdrop}
                  muted
                  loop
                  playsInline
                  preload={isActive ? 'auto' : 'none'}
                  className={`canvas-bg-img ${isActive ? 'is-active' : ''}`}
                  style={{ objectPosition: project.backdropPosition ?? 'center center' }}
                />
              )
            }
            return (
              <img
                key={project.id}
                data-slide={idx}
                src={project.backdrop}
                alt=""
                className={`canvas-bg-img ${isActive ? 'is-active' : ''}`}
                style={{ objectPosition: project.backdropPosition ?? 'center center' }}
                decoding="async"
                fetchPriority={isActive ? 'high' : 'low'}
              />
            )
          })}
        </div>
        <div className="canvas-scrim" />
      </div>

      {/* Top editorial headline morphing per active project */}
      <header className="canvas-header">
        <div key={active.id} className="canvas-headline-wrap">
          <h1 className="canvas-headline">
            <span className="canvas-headline-mask">
              <span className="canvas-headline-line">{active.headlineLine1}</span>
            </span>
            <span className="canvas-headline-mask">
              <span className="canvas-headline-line">{active.headlineLine2}</span>
            </span>
          </h1>
        </div>

        <nav className="canvas-socials" aria-label="Social links">
          {SOCIALS.map((social) => (
            <a
              key={social.id}
              className="canvas-social-btn"
              href={social.href}
              target={social.external ? '_blank' : undefined}
              rel={social.external ? 'noopener noreferrer' : undefined}
              aria-label={social.label}
            >
              <span className="canvas-social-ic">{social.icon}</span>
              <span className="canvas-social-name">{social.name}</span>
            </a>
          ))}
        </nav>
      </header>

      {/* Bottom interactive card deck: inactive frosted-glass tiles + expanded white active card */}
      <main ref={deckWrapRef} className="canvas-deck-wrap">
        <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
          {`Project ${activeIndex + 1} of ${PROJECTS.length}: ${active.title}`}
        </div>
        <div ref={deckRef} className="canvas-deck" role="region" aria-label="Projects and sites">
          {PROJECTS.map((project, idx) => {
            const isActive = idx === activeIndex

            return (
              <div
                key={project.id}
                ref={(el) => {
                  cardRefs.current[idx] = el
                }}
                className={`deck-card ${isActive ? 'is-expanded' : 'is-glass'}`}
              >
                <div
                  className="expanded-inner"
                  aria-labelledby={`project-title-${project.id}`}
                  aria-hidden={!isActive}
                >
                  <div className="expanded-top">
                    <ProjectIcon project={project} size={36} />
                    <span className="expanded-url">{project.urlLabel}</span>
                  </div>

                  <div className="expanded-body">
                    <h2 id={`project-title-${project.id}`} className="expanded-title">{project.title}</h2>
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

                    <div className="expanded-actions">
                      {project.repo && (
                        <a
                          className="expanded-gh-btn"
                          href={project.repo}
                          tabIndex={isActive ? 0 : -1}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} on GitHub`}
                          title="View source on GitHub"
                        >
                          <GitHubIcon />
                          <span>GitHub</span>
                        </a>
                      )}
                      <a
                        className="expanded-cta"
                        href={project.href}
                        tabIndex={isActive ? 0 : -1}
                        target={project.external ? '_blank' : undefined}
                        rel={project.external ? 'noopener noreferrer' : undefined}
                      >
                        <span>Live Demo</span>
                        <ArrowIcon external={project.external} />
                      </a>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  aria-pressed={isActive}
                  tabIndex={isActive ? -1 : 0}
                  className="glass-hit"
                  onMouseEnter={(e) => handleCardHover(idx, e)}
                  onMouseMove={(e) => handleCardHover(idx, e)}
                  onClick={() => switchTo(idx)}
                >
                  <ProjectIcon project={project} size={34} />
                  <div className="glass-copy">
                    <span className="glass-title">{project.title}</span>
                    <span className="glass-sub">{project.shortLabel}</span>
                  </div>
                </button>
              </div>
            )
          })}
        </div>

        <div className="canvas-controls">
          <div className="canvas-progress" aria-hidden="true">
            <span ref={progressFillRef} className="canvas-progress-fill" />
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
        </div>
      </main>
    </div>
  )
}
