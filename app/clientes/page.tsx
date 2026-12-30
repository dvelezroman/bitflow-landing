'use client'

import { LandingShell, LandingSubpageHero, LandingTestimonials } from '@/components/landing'

export default function ClientsPage() {
  return (
    <LandingShell>
      <LandingSubpageHero titleKey="subpages.clients.title" leadKey="subpages.clients.lead" />
      <LandingTestimonials />
    </LandingShell>
  )
}