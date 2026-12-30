'use client'

import { ReactNode } from 'react'
import { useI18n } from '@/lib/i18n'
import { LandingIntro } from './LandingIntro'
import { LandingHeader } from './LandingHeader'
import { LandingFooter } from './LandingFooter'
import { ChatWidget } from '@/components/chatbot/ChatWidget'

export function LandingShell({
  children,
  showIntro = false,
}: {
  children: ReactNode
  showIntro?: boolean
}) {
  const { language } = useI18n()

  return (
    <main className="page-backdrop relative min-h-dvh overflow-x-hidden text-slate-900">
      {showIntro ? <LandingIntro /> : null}
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-xl focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:shadow-lg"
      >
        {language === 'es' ? 'Saltar al contenido' : 'Skip to content'}
      </a>

      <LandingHeader />

      <div id="contenido">{children}</div>

      <LandingFooter />
      <ChatWidget />
    </main>
  )
}