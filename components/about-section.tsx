import { SectionHeading } from '@/components/section-heading'
import { languages, profile } from '@/lib/cv-data'

export function AboutSection() {
  return (
    <section id="about" className="mx-auto w-full max-w-6xl scroll-mt-24 px-6 py-20">
      <SectionHeading index="01" title="Professional summary" />

      <div className="mt-10 grid gap-10 md:grid-cols-[1fr_18rem]">
        <p className="text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
          {profile.summary}
        </p>

        <div className="flex flex-col gap-8 md:border-l md:border-border md:pl-8">
          <div className="flex flex-col gap-2">
            <p className="label-mono">Based in</p>
            <p className="font-mono text-sm">{profile.location}</p>
            <p className="text-sm text-muted-foreground">{profile.availability}</p>
          </div>
          <div className="flex flex-col gap-2">
            <p className="label-mono">Languages</p>
            {languages.map((language) => (
              <div key={language.name} className="flex flex-col">
                <p className="font-mono text-sm">{language.name}</p>
                <p className="text-sm text-muted-foreground">{language.level}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
