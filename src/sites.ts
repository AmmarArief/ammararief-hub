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
  repo?: string
  external?: boolean
  stack: string[]
  icon: string
  backdrop: string
  backdropVideo?: string
  backdropPosition?: string
}

/**
 * All live websites from https://ammararief.my.id/projects.
 * Hovering or clicking any card crossfades the full-bleed backdrop,
 * updates the headline, and smoothly expands the card.
 */
export const PROJECTS: ProjectSlide[] = [
  {
    id: 'main-portfolio',
    category: 'ammararief.my.id · Main Portfolio',
    headlineLine1: 'M. Ammar R. Arief',
    headlineLine2: 'Software Engineer',
    title: 'Main Portfolio',
    shortLabel: 'ammararief.my.id',
    description:
      'Primary developer portfolio & engineering hub — full project archive, experience, tech stack, GitHub activity, and writing.',
    urlLabel: 'ammararief.my.id',
    href: 'https://ammararief.my.id/',
    external: true,
    stack: ['Next.js', 'TypeScript', 'Cloudflare'],
    icon: '/assets/marfolio-icon.webp',
    backdrop: '/assets/cover-main-portfolio.jpg',
    backdropPosition: 'center center',
  },
  {
    id: 'portfolio',
    category: 'ammararief.dev · Desktop Portfolio',
    headlineLine1: 'Portfolio Ala Mac',
    headlineLine2: 'Interactive macOS Desktop',
    title: 'Portfolio Ala Mac',
    shortLabel: 'macOS Desktop OS',
    description:
      'Personal macOS-style desktop portfolio with nine working apps, one window manager, terminal shell, and blog.',
    urlLabel: 'portfolio.ammararief.dev',
    href: 'https://portfolio.ammararief.dev',
    repo: 'https://github.com/AmmarArief/ammararief-dev',
    external: true,
    stack: ['React 19', 'TypeScript', 'Cloudflare'],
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
    repo: 'https://github.com/AmmarArief/Floew',
    external: false,
    stack: ['Swift', 'macOS 14+', 'MIT'],
    icon: '/assets/floew-icon.png',
    backdrop: '/assets/cover-floew.jpg',
    backdropVideo: '/assets/cover-floew.mp4',
    backdropPosition: 'center center',
  },
  {
    id: 'kostku',
    category: 'Web Application · SaaS',
    headlineLine1: 'KostKu',
    headlineLine2: 'Calm Kost Management.',
    title: 'KostKu',
    shortLabel: 'Boarding House App',
    description:
      'Self-hosted boarding-house management dashboard unifying room occupancy maps, monthly invoices, cashflow reports, and WhatsApp reminders.',
    urlLabel: 'kostku-demo.marprojector.workers.dev',
    href: 'https://kostku-demo.marprojector.workers.dev',
    repo: 'https://github.com/AmmarArief/kostku-template',
    external: true,
    stack: ['Next.js 16', 'TypeScript', 'Cloudflare D1'],
    icon: '/assets/kostku-icon.png',
    backdrop: 'https://media.ammararief.my.id/covers/kostku-v3.jpg',
    backdropVideo: 'https://media.ammararief.my.id/videos/demo_kostku4.mp4',
    backdropPosition: 'center center',
  },
  {
    id: 'delisert',
    category: 'Web Application · Commerce',
    headlineLine1: 'Delisert.mks',
    headlineLine2: 'Modern Food Delivery.',
    title: 'Delisert.mks',
    shortLabel: 'Food Delivery Platform',
    description:
      'Full-stack food delivery platform and admin dashboard built with TanStack Start, end-to-end type-safe tRPC APIs, Drizzle ORM, and Cloudflare D1.',
    urlLabel: 'delisert.me',
    href: 'https://delisert.me',
    repo: 'https://github.com/AmmarArief/Delisert.mks',
    external: true,
    stack: ['TanStack Start', 'tRPC', 'Cloudflare D1'],
    icon: '/assets/delisert-icon.png',
    backdrop: 'https://media.ammararief.my.id/covers/delisert-v3.jpg',
    backdropPosition: 'center center',
  },
  {
    id: 'marprojector',
    category: 'Web Application · Portfolio',
    headlineLine1: 'MARPROJECTOR',
    headlineLine2: 'Interactive Web Craft.',
    title: 'MARPROJECTOR',
    shortLabel: 'Next.js Portfolio',
    description:
      'Personal developer portfolio featuring GSAP ScrollTrigger choreography, smooth scrolling interactions, and selected experiments.',
    urlLabel: 'marprojector.ammararief.my.id',
    href: 'https://marprojector.ammararief.my.id/',
    repo: 'https://github.com/AmmarArief/mar-portfolio',
    external: true,
    stack: ['Next.js', 'TypeScript', 'GSAP'],
    icon: '/assets/marprojector-icon.png',
    backdrop: 'https://ammararief.my.id/projects/mar-portfolio-preview.jpg',
    backdropVideo: 'https://media.ammararief.my.id/videos/marprojectorlast.mp4',
    backdropPosition: 'center center',
  },
  {
    id: 'marlynk',
    category: 'Web Application · Utility',
    headlineLine1: 'MarLynk',
    headlineLine2: 'Short Links, Smarter Sharing.',
    title: 'MarLynk',
    shortLabel: 'URL Shortener & QR',
    description:
      'Open-source URL shortener and QR code generator with custom slugs, click analytics, guest mode, OAuth, and automatic link expiration.',
    urlLabel: 'marlynk.ammararief.my.id',
    href: 'https://marlynk.ammararief.my.id/',
    repo: 'https://github.com/AmmarArief/MarLynk',
    external: true,
    stack: ['Next.js', 'React', 'TypeScript'],
    icon: '/assets/marlynk-icon.png',
    backdrop: 'https://ammararief.my.id/projects/marlynk-preview.jpg',
    backdropVideo: 'https://media.ammararief.my.id/videos/marlynk.mp4',
    backdropPosition: 'center center',
  },
  {
    id: 'markassar-info',
    category: 'Web Application · Local Portal',
    headlineLine1: 'MARkassar Info',
    headlineLine2: 'Makassar in Real Time.',
    title: 'MARkassar Info',
    shortLabel: 'News & Lifestyle Portal',
    description:
      'Real-time local news and lifestyle directory for Makassar and South Sulawesi powered by live OpenStreetMap data for tourism, culinary, and events.',
    urlLabel: 'markassar-info.vercel.app',
    href: 'https://markassar-info.vercel.app/',
    repo: 'https://github.com/AmmarArief/MARkassar-Info',
    external: true,
    stack: ['Next.js', 'OSM', 'Tailwind'],
    icon: '/assets/markassar-icon.png',
    backdrop: 'https://ammararief.my.id/projects/markassar-info-preview.jpg',
    backdropVideo: 'https://media.ammararief.my.id/videos/markassarinfolast.mp4',
    backdropPosition: 'center center',
  },
  {
    id: 'mardocs-ai',
    category: 'Web Application · AI',
    headlineLine1: 'MarDocs AI',
    headlineLine2: 'Read Less. Understand More.',
    title: 'MarDocs AI',
    shortLabel: 'AI Document Analysis',
    description:
      'AI-powered document analysis and conversation platform — upload PDF, DOCX, TXT, or CSV files and get cited answers in natural language.',
    urlLabel: 'mardocs.ammararief.my.id',
    href: 'https://mardocs.ammararief.my.id/',
    repo: 'https://github.com/AmmarArief/MarDocs-AI',
    external: true,
    stack: ['Next.js', 'AI / RAG', 'TypeScript'],
    icon: '/assets/mardocs-icon.png',
    backdrop: 'https://ammararief.my.id/projects/mardocs-ai-preview.jpg',
    backdropVideo: 'https://media.ammararief.my.id/videos/mardocs_last.mp4',
    backdropPosition: 'center center',
  },
]
