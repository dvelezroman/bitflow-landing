'use client'

import Link from 'next/link'
import { useI18n } from '@/lib/i18n'
import { ROUTES } from '@/lib/site-routes'

const PILLAR_KEYS = ['software', 'ai', 'trace', 'platforms'] as const

export function LandingServicesTeaser() {
  const { t } = useI18n()

  return (
    <section id="servicios" className="section-pad scroll-mt-24 md:scroll-mt-28">
      <div className="section-inner">
        <h2 className="section-title">{t('servicesTeaser.title')}</h2>
        <p className="section-lead max-w-2xl">{t('servicesTeaser.lead')}</p>

        <ul className="mt-8 flex flex-wrap gap-2 sm:mt-10">
          {PILLAR_KEYS.map((key) => (
            <li
              key={key}
              className="rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 shadow-sm"
            >
              {t(`services.${key}.title`)}
            </li>
          ))}
        </ul>

        <Link href={ROUTES.services} className="btn-primary mt-8 inline-flex sm:mt-10">
          {t('servicesTeaser.cta')}
        </Link>
      </div>
    </section>
  )
}