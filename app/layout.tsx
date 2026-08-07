import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const _inter = Inter({ subsets: ['latin'] })
const _jetbrainsMono = JetBrains_Mono({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Olatunde Isaac Adeniran — Senior Python Backend & Software Engineer',
  description:
    'Senior Software Engineer with 6+ years building Python/Django backends, RESTful APIs, and PostgreSQL architectures, plus CI/CD pipelines and automation integrations.',
  generator: 'v0.app',
  keywords: [
    'Python Engineer',
    'Django Developer',
    'Backend Engineer',
    'REST API',
    'PostgreSQL',
    'Docker',
    'CI/CD',
    'Olatunde Adeniran',
  ],
  authors: [{ name: 'Olatunde Isaac Adeniran' }],
  openGraph: {
    title: 'Olatunde Isaac Adeniran — Senior Python Backend & Software Engineer',
    description:
      'Senior Software Engineer specializing in Python, Django, RESTful APIs, and database architecture.',
    type: 'profile',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#141a26',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
