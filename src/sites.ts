export interface SiteEntry {
  id: string
  shortcut: string
  title: string
  tagline: string
  description: string
  urlLabel: string
  href: string
  external?: boolean
  status: 'Live' | 'Demo' | 'WIP'
  stack: string[]
  icon: string
  preview: string
  previewPosition?: string
  glowColor: string
}

/**
 * Add new projects or sites here — the launcher rail, keyboard shortcuts,
 * and live preview stage adapt automatically.
 */
export const SITES: SiteEntry[] = [
  {
    id: 'portfolio',
    shortcut: '1',
    title: 'Portfolio',
    tagline: 'Interactive macOS desktop portfolio',
    description:
      'Personal desktop workspace featuring engineering projects, experience, terminal shell, and writing across web, Rust, and Swift.',
    urlLabel: 'portfolio.ammararief.dev',
    href: 'https://portfolio.ammararief.dev',
    external: true,
    status: 'Live',
    stack: ['TypeScript', 'React', 'Cloudflare'],
    icon: '/assets/portfolio-icon.png',
    preview: '/assets/portfolio-preview.jpg',
    previewPosition: 'center center',
    glowColor: 'rgba(75, 132, 255, 0.28)',
  },
  {
    id: 'floew',
    shortcut: '2',
    title: 'Floew',
    tagline: 'All-in-one native macOS menu bar utility',
    description:
      'Live browser demo & universal DMG download for Floew v1.4.0 — Fast Launch, Agent Radar, Sound Studio, Menu Bar Lyrics, and Keep Awake.',
    urlLabel: 'ammararief.dev/floew.site/',
    href: 'https://ammararief.dev/floew.site/',
    external: false,
    status: 'Demo',
    stack: ['Swift', 'macOS', 'MIT'],
    icon: '/assets/floew-icon.png',
    preview: '/assets/floew-preview.png',
    previewPosition: 'center top',
    glowColor: 'rgba(35, 95, 240, 0.34)',
  },
]
