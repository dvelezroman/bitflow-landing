import { MetadataRoute } from 'next'
import { ROUTES } from '@/lib/site-routes'

const BASE = 'https://tu-dominio.com'

const PATHS = [
  ROUTES.home,
  ROUTES.services,
  ROUTES.projects,
  ROUTES.cases,
  ROUTES.about,
  ROUTES.process,
  ROUTES.clients,
  ROUTES.faq,
]

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()
  return PATHS.map((path) => ({
    url: `${BASE}${path === '/' ? '' : path}`,
    lastModified,
    changeFrequency: 'monthly' as const,
    priority: path === ROUTES.home ? 1 : 0.8,
  }))
}