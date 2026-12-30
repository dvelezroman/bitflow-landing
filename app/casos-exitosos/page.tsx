'use client'

import {
  LandingShell,
  LandingSubpageHero,
  LandingSuccessStories,
  LandingPartners,
} from '@/components/landing'

export default function CasesPage() {
  return (
    <LandingShell>
      <LandingSubpageHero titleKey="subpages.cases.title" leadKey="subpages.cases.lead" />
      <LandingSuccessStories />
      <LandingPartners />
    </LandingShell>
  )
}