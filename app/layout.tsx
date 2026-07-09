import type { Metadata, Viewport } from 'next'
import { IBM_Plex_Sans, IBM_Plex_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { LanguageProvider } from './lib/LanguageContext'
import { GlobalCursor } from './components/shared/global-cursor'
import './globals.css'

const ibmPlexSans = IBM_Plex_Sans({ 
  subsets: ["latin"],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
})

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
})

import { cvData } from './lib/data'

export const metadata: Metadata = {
  title: `${cvData.name} | Software Engineer | Blueprint`,
  description: cvData.about[0],
  generator: 'v0.app',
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
  themeColor: '#0F1B2D',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="id" className={`${ibmPlexSans.variable} ${ibmPlexMono.variable}`}>
      <body className="font-sans antialiased bg-[var(--blueprint)] text-[var(--paper-ink)] overflow-x-hidden blueprint-grid">
        <LanguageProvider>
          <GlobalCursor />
          {children}
        </LanguageProvider>
        <Analytics />
      </body>
    </html>
  )
}
