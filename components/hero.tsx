import Image from 'next/image'
import { ArrowDownRight, Mail } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '@/components/brand-icons'
import { profile } from '@/lib/cv-data'

const manifest = [
  { key: 'role', value: 'Senior Python Backend Engineer' },
  { key: 'focus', value: 'Django · DRF · REST APIs · PostgreSQL' },
  { key: 'infra', value: 'Docker · GitHub Actions · AWS · DigitalOcean' },
  { key: 'experience', value: `${profile.yearsExperience} years, production systems` },
]

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-border">
      <div aria-hidden="true" className="grid-backdrop absolute inset-0" />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent"
      />

      <div className="relative mx-auto grid w-full max-w-6xl gap-10 px-6 pb-20 pt-20 md:grid-cols-[minmax(0,1fr)_14rem] md:items-start md:gap-12 md:pb-28 md:pt-28 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-16">
        <div className="flex flex-col gap-14">
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-3">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary" />
            </span>
            <p className="label-mono">
              {profile.location} · {profile.availability}
            </p>
          </div>

          <h1 className="text-pretty font-mono text-4xl font-medium leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            {profile.firstName} {profile.middleName}
            <br />
            <span className="text-muted-foreground">{profile.lastName}</span>
          </h1>

          <p className="max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            I build the systems behind the product — Python and Django backends, REST APIs, and
            database architectures that stay fast under load, shipped through pipelines that deploy
            without downtime.
          </p>
        </div>

        <dl className="flex flex-col divide-y divide-border border-y border-border">
          {manifest.map((row) => (
            <div
              key={row.key}
              className="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:gap-8"
            >
              <dt className="label-mono sm:w-32 sm:shrink-0">{row.key}</dt>
              <dd className="font-mono text-sm text-foreground">{row.value}</dd>
            </div>
          ))}
        </dl>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href="#experience"
            className="group inline-flex items-center gap-2 rounded-sm bg-primary px-5 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-primary-foreground transition-opacity hover:opacity-90"
          >
            View experience
            <ArrowDownRight className="size-4 transition-transform group-hover:translate-y-0.5" />
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 rounded-sm border border-border px-5 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
          >
            <Mail className="size-4" />
            Email
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="inline-flex items-center justify-center rounded-sm border border-border p-2.5 text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
          >
            <GithubIcon className="size-4" />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="inline-flex items-center justify-center rounded-sm border border-border p-2.5 text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
          >
            <LinkedinIcon className="size-4" />
          </a>
        </div>
        </div>

        <figure className="order-first flex w-full max-w-[11rem] flex-col gap-3 md:order-none md:sticky md:top-24 md:max-w-none">
          <div className="relative border border-border bg-card p-1.5">
            <span
              aria-hidden="true"
              className="absolute -left-px -top-px size-3 border-l border-t border-primary"
            />
            <span
              aria-hidden="true"
              className="absolute -bottom-px -right-px size-3 border-b border-r border-primary"
            />
            <Image
              src="/images/olatunde-adeniran.jpeg"
              alt={`Portrait of ${profile.firstName} ${profile.lastName}`}
              width={894}
              height={1200}
              priority
              sizes="(min-width: 1024px) 17rem, (min-width: 768px) 14rem, 11rem"
              className="aspect-[3/4] w-full object-cover object-top"
            />
          </div>
          <figcaption className="label-mono flex flex-col gap-1 md:flex-row md:items-center md:justify-between md:gap-2">
            <span>{profile.lastName}, O.</span>
            <span className="text-primary">Lagos, NG</span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
