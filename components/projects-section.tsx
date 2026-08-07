import { SectionHeading } from '@/components/section-heading'
import { projects } from '@/lib/cv-data'

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="mx-auto w-full max-w-6xl scroll-mt-24 border-t border-border px-6 py-20"
    >
      <SectionHeading index="03" title="Key projects" />

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.name}
            className="flex flex-col gap-5 rounded-sm border border-border bg-card p-6 transition-colors hover:border-primary/40 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-pretty text-lg font-medium leading-snug tracking-tight sm:text-xl">
                {project.name}
              </h3>
              <span className="font-mono text-xs text-muted-foreground">{project.index}</span>
            </div>

            <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
              {project.description}
            </p>

            <ul className="mt-auto flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-sm border border-border px-2 py-1 font-mono text-[0.6875rem] text-muted-foreground"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
