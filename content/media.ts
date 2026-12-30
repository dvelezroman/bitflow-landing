/**
 * Rutas bajo `public/` — mismo origen que la web, sin depender de Unsplash/Pexels en runtime.
 * Mantén alineado el número de ítems en locales (`successStories.platforms`, `projects.items`) con las entradas de abajo.
 */

const IMG = '/images/landing'

export const MEDIA = {
  hero: {
    main: `${IMG}/hero-main.jpg`,
    secondary: `${IMG}/hero-secondary.jpg`,
  },
  services: {
    software: `${IMG}/service-software.jpg`,
    consulting: `${IMG}/service-consulting.jpg`,
    ai: `${IMG}/service-ai.jpg`,
    trace: `${IMG}/service-trace.jpg`,
    platforms: `${IMG}/service-platforms.jpg`,
  },
  about: {
    team: `${IMG}/about-team.jpg`,
  },
  successStories: {
    platforms: [
      { image: `${IMG}/success-edu.jpg` },
      { image: `${IMG}/success-retail.jpg` },
      { image: `${IMG}/success-agro.jpg` },
      { image: `${IMG}/success-health.jpg` },
      { image: `${IMG}/success-logistics.jpg` },
    ] as const,
  },
} as const

export const PROJECTS = [
  { image: `${IMG}/project-shrimp.jpg`, sector: 'agro' },
  { image: `${IMG}/project-edu.jpg`, sector: 'education' },
  { image: `${IMG}/project-sports.jpg`, sector: 'sports' },
  { image: `${IMG}/project-health.jpg`, sector: 'health' },
  { image: `${IMG}/project-events.jpg`, sector: 'events' },
  { image: `${IMG}/project-gastro.jpg`, sector: 'ai' },
  { image: `${IMG}/project-language.jpg`, sector: 'education' },
  { image: `${IMG}/project-enrollment.jpg`, sector: 'education' },
  { image: `${IMG}/project-whatsapp.jpg`, sector: 'comms' },
  { image: `${IMG}/project-retail.jpg`, sector: 'retail' },
  { image: `${IMG}/project-logistics.jpg`, sector: 'logistics' },
  { image: `${IMG}/project-enterprise.jpg`, sector: 'enterprise' },
] as const

export const PROJECT_SECTORS = [
  'enterprise',
  'agro',
  'education',
  'sports',
  'health',
  'events',
  'ai',
  'comms',
  'retail',
  'logistics',
] as const

export type ProjectSector = (typeof PROJECT_SECTORS)[number]

/** Debe coincidir con `testimonials.items` en locales (es/en). */
export const TESTIMONIAL_COUNT = 6
export const SUCCESS_PLATFORM_COUNT = MEDIA.successStories.platforms.length
export const PROJECT_COUNT = PROJECTS.length
