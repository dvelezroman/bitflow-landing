'use client'

import { useMemo, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useI18n } from '@/lib/i18n'
import { PROJECTS, PROJECT_SECTORS, type ProjectSector } from '@/content/media'
import { ROUTES } from '@/lib/site-routes'

function TechChips({ line, label }: { line: string; label: string }) {
  const items = line
    .split('·')
    .map((s) => s.trim())
    .filter(Boolean)
  if (!items.length) return null
  return (
    <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={label}>
      {items.map((tech) => (
        <li
          key={tech}
          className="rounded-full bg-teal-50 px-2.5 py-1 text-[11px] font-semibold tracking-tight text-teal-900 ring-1 ring-teal-100/80"
        >
          {tech}
        </li>
      ))}
    </ul>
  )
}

type LandingProjectsProps = {
  /** Vista home: sin filtros, menos tarjetas, sin chips ni resultado. */
  compact?: boolean
  maxItems?: number
}

export function LandingProjects({ compact = false, maxItems }: LandingProjectsProps) {
  const { t } = useI18n()
  const [sector, setSector] = useState<ProjectSector | 'all'>('all')
  const techAria = t('projects.labels.tech')
  const itemCap = compact ? (maxItems ?? 3) : maxItems

  const visible = useMemo(() => {
    const base = PROJECTS.map((project, index) => ({ ...project, index })).filter(
      (p) => compact || sector === 'all' || p.sector === sector,
    )
    return itemCap ? base.slice(0, itemCap) : base
  }, [sector, compact, itemCap])

  return (
    <section
      id="proyectos-bitflow"
      className="section-pad overflow-x-clip bg-slate-950 text-white scroll-mt-24 md:scroll-mt-28"
    >
      <div className="mx-auto w-full min-w-0 max-w-6xl px-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] sm:px-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-teal-300 sm:text-xs">
          {t('nav.projects')}
        </p>
        <h2 className="mt-3 text-balance font-display text-[1.5rem] font-semibold tracking-tight text-white sm:text-3xl md:text-4xl">
          {compact ? t('projects.teaserTitle') : t('projects.title')}
        </h2>
        <p className="mt-4 max-w-3xl text-[0.9375rem] leading-relaxed text-slate-300 sm:text-lg">
          {compact ? t('projects.teaserSubtitle') : t('projects.subtitle')}
        </p>

        {!compact ? (
          <div
            className="-mx-1 mt-8 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] sm:mt-10 sm:flex-wrap sm:overflow-visible [&::-webkit-scrollbar]:hidden"
            role="tablist"
            aria-label={t('projects.filterAria')}
          >
            <button
              type="button"
              role="tab"
              aria-selected={sector === 'all'}
              onClick={() => setSector('all')}
              className={`shrink-0 rounded-full px-3.5 py-2 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300 ${
                sector === 'all'
                  ? 'bg-white text-slate-900'
                  : 'bg-white/10 text-slate-200 ring-1 ring-white/10 hover:bg-white/15'
              }`}
            >
              {t('projects.filterAll')}
            </button>
            {PROJECT_SECTORS.map((key) => {
              const active = sector === key
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSector(key)}
                  className={`shrink-0 rounded-full px-3.5 py-2 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300 ${
                    active
                      ? 'bg-white text-slate-900'
                      : 'bg-white/10 text-slate-200 ring-1 ring-white/10 hover:bg-white/15'
                  }`}
                >
                  {t(`projects.sectors.${key}`)}
                </button>
              )
            })}
          </div>
        ) : null}

        <div className="mt-8 grid min-w-0 grid-cols-1 gap-6 sm:mt-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {visible.map(({ image, sector: sectorKey, index: i }, pos) => {
            const featured = !compact && sector === 'all' && pos === 0
            return (
              <article
                key={`${sectorKey}-${i}`}
                className={`group flex min-w-0 flex-col overflow-hidden rounded-2xl bg-slate-900/80 ring-1 ring-white/10 ${
                  featured ? 'sm:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div
                  className={`relative overflow-hidden bg-slate-800 ${featured ? 'aspect-[16/9] sm:aspect-[21/9] lg:aspect-[16/8]' : 'aspect-[16/10]'}`}
                >
                  <Image
                    src={image}
                    alt={t(`projects.items.${i}.imageAlt`)}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-[1.04]"
                    sizes={featured ? '(min-width: 1024px) 66vw, 100vw' : '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw'}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/10" />
                  <p className="absolute bottom-3 left-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-slate-900 backdrop-blur-sm">
                    {t(`projects.sectors.${sectorKey}`)}
                  </p>
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <h3 className="text-balance text-[1.0625rem] font-semibold leading-snug text-white sm:text-xl">
                    {t(`projects.items.${i}.title`)}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {t(`projects.items.${i}.summary`)}
                  </p>
                  {!compact ? (
                    <>
                      <TechChips line={t(`projects.items.${i}.stack`)} label={techAria} />
                      <p className="mt-4 border-t border-white/10 pt-4 text-sm font-medium leading-relaxed text-teal-100">
                        {t(`projects.items.${i}.outcome`)}
                      </p>
                    </>
                  ) : null}
                </div>
              </article>
            )
          })}
        </div>

        {compact ? (
          <div className="mt-8 text-center sm:mt-10">
            <Link
              href={ROUTES.projects}
              className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-white px-6 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
            >
              {t('projects.teaserCta')}
            </Link>
          </div>
        ) : (
          <p className="mt-8 rounded-2xl border border-dashed border-teal-400/30 bg-teal-400/5 px-4 py-4 text-center text-[0.9375rem] font-medium leading-relaxed text-slate-200 sm:mt-12 sm:px-8 sm:py-5 sm:text-base">
            {t('projects.pipeline')}
          </p>
        )}
      </div>
    </section>
  )
}