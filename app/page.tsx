import { AboutSection } from '@/components/about-section'
import { ContactSection } from '@/components/contact-section'
import { ExperienceSection } from '@/components/experience-section'
import { Hero } from '@/components/hero'
import { ProjectsSection } from '@/components/projects-section'
import { SiteNav } from '@/components/site-nav'
import { SkillsSection } from '@/components/skills-section'
import { profile } from '@/lib/cv-data'

export default function Page() {
  return (
    <div className="min-h-svh">
      <SiteNav />
      <main>
        <Hero />
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <ContactSection />
      </main>
      <footer className="border-t border-border">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-6 py-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-xs text-muted-foreground">
            {profile.firstName} {profile.middleName} {profile.lastName}
          </p>
          <p className="font-mono text-xs text-muted-foreground">
            {profile.title} · {new Date().getFullYear()}
          </p>
        </div>
      </footer>
    </div>
  )
}
