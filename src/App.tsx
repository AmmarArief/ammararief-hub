import { SITES, type SiteCard } from './sites'

function ArrowIcon({ external }: { external?: boolean }) {
  if (external) {
    return (
      <svg viewBox="0 0 16 16" width="15" height="15" fill="none" aria-hidden="true">
        <path
          d="M5 11L11 5M11 5H6M11 5V10"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 16 16" width="15" height="15" fill="none" aria-hidden="true">
      <path
        d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function DestinationCard({ site, index }: { site: SiteCard; index: number }) {
  return (
    <a
      className="hub-card"
      href={site.href}
      target={site.external ? '_blank' : undefined}
      rel={site.external ? 'noopener noreferrer' : undefined}
      aria-label={`${site.title} — ${site.subtitle}`}
      style={{
        ['--card-accent' as string]: site.accent,
        ['--card-delay' as string]: `${index * 75}ms`,
      }}
    >
      <div className="hub-preview">
        <img
          src={site.preview}
          alt={`${site.title} preview`}
          style={{ objectPosition: site.previewPosition ?? 'center center' }}
          loading="eager"
        />
        <span className="hub-preview-sheen" aria-hidden="true" />
      </div>

      <div className="hub-meta">
        <img className="hub-avatar" src={site.icon} alt="" width={40} height={40} />
        <div className="hub-copy">
          <h2 className="hub-title">{site.title}</h2>
          <p className="hub-sub">{site.subtitle}</p>
        </div>
        <span className={`hub-arrow ${site.external ? 'is-ext' : 'is-in'}`} aria-hidden="true">
          <ArrowIcon external={site.external} />
        </span>
      </div>
    </a>
  )
}

export default function App() {
  return (
    <div className="hub-shell">
      <div className="hub-bg" aria-hidden="true" />
      <div className="hub-scrim" aria-hidden="true" />

      <main className="hub-main">
        <h1 className="sr-only">M. Ammar R. Arief — Choose a destination</h1>
        <section
          className="hub-grid"
          aria-label="Projects and sites"
          data-count={SITES.length}
        >
          {SITES.map((site, idx) => (
            <DestinationCard key={site.id} site={site} index={idx} />
          ))}
        </section>
      </main>

      <footer className="hub-footer">
        <span>ammararief.dev</span>
        <span className="hub-dot" aria-hidden="true">·</span>
        <a href="https://github.com/AmmarArief" target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
      </footer>
    </div>
  )
}
