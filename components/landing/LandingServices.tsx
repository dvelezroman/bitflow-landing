'use client'

import Image from 'next/image'
import { useI18n } from '@/lib/i18n'
import { MEDIA } from '@/content/media'

const cards = [
  {
    key: 'software' as const,
    media: MEDIA.services.software,
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
    ),
  },
  {
    key: 'ai' as const,
    media: MEDIA.services.ai,
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.091zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z"
      />
    ),
  },
  {
    key: 'trace' as const,
    media: MEDIA.services.trace,
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244"
      />
    ),
  },
  {
    key: 'platforms' as const,
    media: MEDIA.services.platforms,
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
    ),
  },
]

export function LandingServices() {
  const { t } = useI18n()

  return (
    <section id="servicios" className="section-pad">
      <div className="section-inner">
        <h2 className="section-title">{t('services.title')}</h2>
        <p className="section-lead">{t('services.subtitle')}</p>

        <div className="mt-10 rounded-2xl border border-slate-800 bg-slate-900 px-5 py-7 text-slate-100 sm:mt-12 sm:px-8 sm:py-9">
          <h3 className="font-display text-lg font-semibold tracking-tight text-white md:text-xl">
            {t('services.engineering.title')}
          </h3>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-300 md:text-base">
            {t('services.engineering.intro')}
          </p>
          <ul className="mt-6 space-y-3 border-t border-slate-700/80 pt-6 text-sm text-slate-200 md:text-[0.9375rem]">
            {[0, 1, 2].map((i) => (
              <li key={i} className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-400" aria-hidden />
                <span>{t(`services.engineering.points.${i}`)}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 grid gap-8 sm:mt-14 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {cards.map((card) => (
            <article key={card.key} className="group flex flex-col">
              <div className="media-frame">
                <Image
                  src={card.media}
                  alt={t(`services.${card.key}.imageAlt`)}
                  width={800}
                  height={340}
                  className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
                />
              </div>
              <div className="mt-5 flex items-start gap-3">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-slate-800 ring-1 ring-teal-100">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                    {card.icon}
                  </svg>
                </span>
                <div className="min-w-0">
                  <h3 className="text-lg font-semibold text-slate-900">{t(`services.${card.key}.title`)}</h3>
                  <p className="mt-2 leading-relaxed text-slate-600">{t(`services.${card.key}.description`)}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
