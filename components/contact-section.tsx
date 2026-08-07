import { ArrowUpRight, Mail, Phone } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '@/components/brand-icons'
import { SectionHeading } from '@/components/section-heading'
import { profile } from '@/lib/cv-data'

const channels = [
  {
    label: 'Email',
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: Mail,
    external: false,
  },
  {
    label: 'Phone',
    value: profile.phone,
    href: `tel:${profile.phone.replace(/\s/g, '')}`,
    icon: Phone,
    external: false,
  },
  {
    label: 'LinkedIn',
    value: 'olatunde-adeniran',
    href: profile.linkedin,
    icon: LinkedinIcon,
    external: true,
  },
  {
    label: 'GitHub',
    value: profile.githubHandle,
    href: profile.github,
    icon: GithubIcon,
    external: true,
  },
]

export function ContactSection() {
  return (
    <section
      id="contact"
      className="mx-auto w-full max-w-6xl scroll-mt-24 border-t border-border px-6 py-20"
    >
      <SectionHeading index="06" title="Contact" />

      <div className="mt-12 grid gap-10 md:grid-cols-[1fr_1fr]">
        <div className="flex flex-col gap-4">
          <h3 className="text-balance text-2xl font-medium tracking-tight sm:text-3xl">
            Open to backend and platform engineering roles.
          </h3>
          <p className="text-pretty leading-relaxed text-muted-foreground">
            Based in {profile.location} and working remotely. The fastest way to reach me is email, phone and other social contacts.
          </p>
        </div>

        <ul className="flex min-w-0 flex-col divide-y divide-border border-y border-border">
          {channels.map((channel) => {
            const Icon = channel.icon
            return (
              <li key={channel.label}>
                <a
                  href={channel.href}
                  {...(channel.external
                    ? { target: '_blank', rel: 'noopener noreferrer' }
                    : {})}
                  className="group flex min-w-0 items-center gap-3 py-4 transition-colors hover:text-primary sm:gap-4"
                >
                  <Icon className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />
                  <span className="label-mono hidden w-20 shrink-0 transition-colors group-hover:text-primary sm:inline">
                    {channel.label}
                  </span>
                  <span className="sr-only sm:hidden">{channel.label}</span>
                  <span className="min-w-0 truncate font-mono text-sm">{channel.value}</span>
                  <ArrowUpRight className="ml-auto size-4 shrink-0 text-border transition-colors group-hover:text-primary" />
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
