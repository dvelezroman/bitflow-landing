'use client'

import Link from 'next/link'
import { useI18n } from '@/lib/i18n'
import { ROUTES } from '@/lib/site-routes'

export function LandingSubpageHero({
  titleKey,
  leadKey,
}: {
  titleKey: string
  leadKey: string
}) {
  const { t, language } = useI18n()

  return (
    <header className="border-b border-slate-200/80 bg-white/60 pt-[calc(5rem+env(safe-area-inset-top,0px))] pb-10 sm:pb-12 md:pt-28">
      <div className="section-inner">
        <Link
          href={ROUTES.home}
          className="text-sm font-medium text-teal-700 transition hover:text-teal-900"
        >
          {language === 'es' ? '← Inicio' : '← Home'}
        </Link>
        <h1 className="section-title mt-4">{t(titleKey)}</h1>
        <p className="section-lead max-w-3xl">{t(leadKey)}</p>
      </div>
    </header>
  )
}