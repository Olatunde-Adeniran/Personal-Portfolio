import { SectionHeading } from '@/components/section-heading'
import { education, skillGroups } from '@/lib/cv-data'

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="mx-auto w-full max-w-6xl scroll-mt-24 border-t border-border px-6 py-20"
    >
      <SectionHeading index="04" title="Core technical skills" />

      <dl className="mt-12 flex flex-col divide-y divide-border border-y border-border">
        {skillGroups.map((group) => (
          <div
            key={group.label}
            className="grid gap-3 py-5 md:grid-cols-[15rem_1fr] md:items-baseline md:gap-10"
          >
            <dt className="label-mono">{group.label}</dt>
            <dd>
              <ul className="flex flex-wrap gap-x-3 gap-y-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="font-mono text-sm text-foreground not-last:after:ml-3 not-last:after:text-muted-foreground/40 not-last:after:content-['/']"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-16">
        <SectionHeading index="05" title="Education" />
        <ul className="mt-8 flex flex-col gap-6">
          {education.map((entry) => (
            <li key={entry.degree} className="flex flex-col gap-1">
              <h3 className="text-lg font-medium tracking-tight">{entry.degree}</h3>
              <p className="font-mono text-sm text-muted-foreground">
                {entry.institution}, {entry.location}
                {entry.period ? ` · ${entry.period}` : ''}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
