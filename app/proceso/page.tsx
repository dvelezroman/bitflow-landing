'use client'

import { LandingShell, LandingSubpageHero, LandingShowcaseFlow, LandingProcess } from '@/components/landing'

export default function ProcessPage() {
  return (
    <LandingShell>
      <LandingSubpageHero titleKey="subpages.process.title" leadKey="subpages.process.lead" />
      <LandingShowcaseFlow />
      <LandingProcess />
    </LandingShell>
  )
}