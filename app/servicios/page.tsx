'use client'

import { LandingShell, LandingSubpageHero, LandingServices } from '@/components/landing'

export default function ServicesPage() {
  return (
    <LandingShell>
      <LandingSubpageHero titleKey="subpages.services.title" leadKey="subpages.services.lead" />
      <LandingServices />
    </LandingShell>
  )
}