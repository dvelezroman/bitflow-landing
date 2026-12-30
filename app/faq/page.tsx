'use client'

import { LandingShell, LandingSubpageHero, LandingFaq, LandingCta } from '@/components/landing'

export default function FaqPage() {
  return (
    <LandingShell>
      <LandingSubpageHero titleKey="subpages.faq.title" leadKey="subpages.faq.lead" />
      <LandingFaq />
      <LandingCta />
    </LandingShell>
  )
}