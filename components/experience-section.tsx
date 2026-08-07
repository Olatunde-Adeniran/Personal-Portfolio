import { SectionHeading } from '@/components/section-heading'
import { experience } from '@/lib/cv-data'

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="mx-auto w-full max-w-6xl scroll-mt-24 border-t border-border px-6 py-20"
    >
      <SectionHeading index="02" title="Professional experience" />

      <ol className="mt-12 flex flex-col">
        {experience.map((job) => (
          <li
            key={`${job.company}-${job.period}`}
            className="grid gap-6 border-b border-border py-10 first:pt-0 last:border-b-0 last:pb-0 md:grid-cols-[13rem_1fr] md:gap-10"
          >
            <div className="flex flex-col gap-2">
              <p className="font-mono text-sm text-primary">{job.period}</p>
              <p className="text-sm text-muted-foreground">{job.location}</p>
              {job.current ? (
                <p className="label-mono text-primary">Current</p>
              ) : null}
            </div>

            <div className="flex flex-col gap-5">
              <div className="flex flex-col gap-1">
                <h3 className="text-pretty text-xl font-medium tracking-tight sm:text-2xl">
                  {job.role}
                </h3>
                <p className="font-mono text-sm text-muted-foreground">{job.company}</p>
              </div>

              <ul className="flex flex-col gap-3">
                {job.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-3 text-sm leading-relaxed">
                    <span aria-hidden="true" className="mt-2 h-px w-4 shrink-0 bg-primary/60" />
                    <span className="text-pretty text-muted-foreground">{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
