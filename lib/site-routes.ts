/** Rutas internas (con trailing slash, alineado a `next.config` export). */
export const ROUTES = {
  home: '/',
  services: '/servicios/',
  projects: '/proyectos/',
  cases: '/casos-exitosos/',
  about: '/nosotros/',
  process: '/proceso/',
  clients: '/clientes/',
  faq: '/faq/',
  contact: '/#contacto',
} as const

export function isHomePath(pathname: string) {
  return pathname === '/' || pathname === ''
}