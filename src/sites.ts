export interface ProjectSlide {
  id: string
  category: string
  headlineLine1: string
  headlineLine2: string
  title: string
  shortLabel: string
  description: string
  urlLabel: string
  href: string
  external?: boolean
  stack: string[]
  icon: string
  backdrop: string
  backdropVideo?: string
  backdropPosition?: string
}

/**
 * Add new projects or sites here — hovering or clicking any card
 * crossfades the full-bleed backdrop, updates the headline, and
 * expands the card into the spotlight view.
 */
export const PROJECTS: ProjectSlide[] = [
  {
    id: 'portfolio',
    category: 'ammararief.dev · Personal Workspace',
    headlineLine1: 'M. Ammar R. Arief',
    headlineLine2: 'Software Engineer',
    title: 'Portfolio',
    shortLabel: 'Interactive Desktop',
    description:
      'Personal macOS-style desktop portfolio showcasing web platforms, native tools, terminal shell, and engineering work from Makassar.',
    urlLabel: 'portfolio.ammararief.dev',
    href: 'https://portfolio.ammararief.dev',
    external: true,
    stack: ['TypeScript', 'React', 'Cloudflare'],
    icon: '/assets/portfolio-icon.png',
    backdrop: '/assets/cover-portfolio.jpg',
    backdropPosition: 'center center',
  },
  {
    id: 'floew',
    category: 'ammararief.dev · macOS Utility',
    headlineLine1: 'Floew',
    headlineLine2: 'Built for your MacBook.',
    title: 'Floew',
    shortLabel: 'macOS Menu Bar App',
    description:
      'Native Swift menu bar cockpit for MacBook — Fast Launch workspaces, Agent Radar, Sound Studio with live Menu Bar Lyrics, and Keep Awake.',
    urlLabel: 'ammararief.dev/floew.site/',
    href: 'https://ammararief.dev/floew.site/',
    external: false,
    stack: ['Swift', 'macOS 14+', 'MIT'],
    icon: '/assets/floew-icon.png',
    backdrop: '/assets/cover-floew.jpg',
    backdropVideo: '/assets/cover-floew.mp4',
    backdropPosition: 'center center',
  },
]
