'use client'

import {
  LandingShell,
  LandingHero,
  LandingServicesTeaser,
  LandingProjects,
  LandingTestimonials,
  LandingExploreLinks,
  LandingCta,
  LandingContact,
} from '@/components/landing'

export default function Home() {
  return (
    <LandingShell showIntro>
      <LandingHero />
      <LandingServicesTeaser />
      <LandingProjects compact maxItems={3} />
      <LandingTestimonials limit={3} />
      <LandingExploreLinks />
      <LandingCta />
      <LandingContact />
    </LandingShell>
  )
}