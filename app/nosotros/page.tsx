'use client'

import { LandingShell, LandingSubpageHero, LandingStory, LandingAbout } from '@/components/landing'

export default function AboutPage() {
  return (
    <LandingShell>
      <LandingSubpageHero titleKey="subpages.about.title" leadKey="subpages.about.lead" />
      <LandingStory />
      <LandingAbout />
    </LandingShell>
  )
}