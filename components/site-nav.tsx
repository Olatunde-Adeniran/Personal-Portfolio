'use client'

import { useEffect, useState } from 'react'
import { navSections, profile } from '@/lib/cv-data'

export function SiteNav() {
  const [active, setActive] = useState<string>('about')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )

    for (const section of navSections) {
      const el = document.getElementById(section.id)
      if (el) observer.observe(el)
    }
    return () => observer.disconnect()
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
        scrolled ? 'border-border bg-background/85 backdrop-blur-md' : 'border-transparent'
      }`}
    >
      <nav
        aria-label="Main navigation"
        className="mx-auto flex w-full max-w-6xl items-center justify-between gap-6 px-6 py-4"
      >
        <a
          href="#top"
          className="font-mono text-sm font-medium tracking-tight text-foreground transition-colors hover:text-primary"
        >
          {profile.firstName.toLowerCase()}
          <span className="text-primary">.</span>
          {profile.lastName.toLowerCase()}
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {navSections.map((section) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                aria-current={active === section.id ? 'true' : undefined}
                className={`rounded-sm px-3 py-1.5 font-mono text-xs uppercase tracking-[0.14em] transition-colors ${
                  active === section.id
                    ? 'text-primary'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {section.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={`mailto:${profile.email}`}
          className="rounded-sm border border-primary/40 px-3 py-1.5 font-mono text-xs uppercase tracking-[0.14em] text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
        >
          Get in touch
        </a>
      </nav>
    </header>
  )
}
