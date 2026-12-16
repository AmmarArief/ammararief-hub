export interface SiteCard {
  id: string
  title: string
  subtitle: string
  href: string
  external?: boolean
  icon: string
  preview: string
  previewPosition?: string
  accent: string
}

/**
 * Add new projects or sites here — the portal grid automatically adapts
 * as more destinations are added.
 */
export const SITES: SiteCard[] = [
  {
    id: 'portfolio',
    title: 'Portfolio',
    subtitle: 'Software Engineer · Web, Rust & Swift',
    href: 'https://portfolio.ammararief.dev',
    external: true,
    icon: '/assets/portfolio-icon.png',
    preview: '/assets/portfolio-preview.jpg',
    previewPosition: 'center center',
    accent: '#4B84FF',
  },
  {
    id: 'floew',
    title: 'Floew',
    subtitle: 'All-in-one native macOS menu bar utility',
    href: 'https://ammararief.dev/floew.site/',
    external: false,
    icon: '/assets/floew-icon.png',
    preview: '/assets/floew-preview.png',
    previewPosition: 'center top',
    accent: '#235FF0',
  },
]
