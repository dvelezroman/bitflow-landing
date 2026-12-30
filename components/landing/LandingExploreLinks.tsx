'use client'

import Link from 'next/link'
import { useI18n } from '@/lib/i18n'
import { ROUTES } from '@/lib/site-routes'

const LINKS = [
  { href: ROUTES.services, titleKey: 'explore.items.services.title', descKey: 'explore.items.services.desc' },
  { href: ROUTES.projects, titleKey: 'explore.items.projects.title', descKey: 'explore.items.projects.desc' },
  { href: ROUTES.cases, titleKey: 'explore.items.cases.title', descKey: 'explore.items.cases.desc' },
  { href: ROUTES.about, titleKey: 'explore.items.about.title', descKey: 'explore.items.about.desc' },
  { href: ROUTES.process, titleKey: 'explore.items.process.title', descKey: 'explore.items.process.desc' },
  { href: ROUTES.faq, titleKey: 'explore.items.faq.title', descKey: 'explore.items.faq.desc' },
] as const

export function LandingExploreLinks() {
  const { t } = useI18n()

  return (
    <section className="section-pad border-b border-slate-200/70 bg-white/50">
      <div className="section-inner">
        <h2 className="section-title">{t('explore.title')}</h2>
        <p className="section-lead">{t('explore.subtitle')}</p>

        <ul className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 lg:grid-cols-3">
          {LINKS.map(({ href, titleKey, descKey }) => (
            <li key={href}>
              <Link
                href={href}
                className="group flex h-full flex-col rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm transition hover:border-teal-300/60 hover:shadow-soft sm:p-6"
              >
                <span className="font-semibold text-slate-900 group-hover:text-teal-900">{t(titleKey)}</span>
                <span className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{t(descKey)}</span>
                <span className="mt-4 text-sm font-semibold text-teal-700">{t('explore.linkLabel')} →</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}