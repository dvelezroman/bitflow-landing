'use client'

import { LandingShell, LandingSubpageHero, LandingProjects } from '@/components/landing'

export default function ProjectsPage() {
  return (
    <LandingShell>
      <LandingSubpageHero titleKey="subpages.projects.title" leadKey="subpages.projects.lead" />
      <LandingProjects />
    </LandingShell>
  )
}