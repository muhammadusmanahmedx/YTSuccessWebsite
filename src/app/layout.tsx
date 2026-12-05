import type { Metadata } from 'next'
import { Bricolage_Grotesque, JetBrains_Mono, Manrope, Sora } from 'next/font/google'
import './globals.css'
import './motion.css'
import Header from '@/components/Layout/Header'
import Footer from '@/components/Layout/Footer'
import MotionProvider from '@/components/motion/MotionProvider'
import { site } from '@/lib/site'

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-bricolage',
  weight: ['500', '600', '700', '800'],
})

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  weight: ['300', '400', '500', '600', '700', '800'],
})

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  weight: ['500'],
})

/** The Success Studio app uses Sora; the app demo phones match it. */
const sora = Sora({
  subsets: ['latin'],
  variable: '--font-sora',
  weight: ['600', '700'],
})

export const metadata: Metadata = {
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  metadataBase: new URL(site.url),
  applicationName: site.name,
  alternates: { canonical: '/' },
  keywords: [
    'YouTube automation',
    'YouTube growth',
    'watch time',
    'YouTube subscribers',
    'channel monetization',
    'YT Success Studio',
    'Success Studio app',
  ],
  robots: { index: true, follow: true },
  icons: {
    icon: '/favicon.png',
    apple: '/brand/app-icon.png',
  },
  openGraph: {
    title: site.name,
    description: site.description,
    type: 'website',
    url: site.url,
    siteName: site.name,
    images: [{ url: '/brand/logo.png', alt: site.name }],
  },
  twitter: {
    card: 'summary_large_image',
    title: site.name,
    description: site.description,
    images: ['/brand/logo.png'],
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${site.url}/#organization`,
      name: site.name,
      legalName: site.legalName,
      url: site.url,
      logo: `${site.url}/brand/logo.png`,
      email: site.email,
      areaServed: 'Worldwide',
    },
    {
      '@type': 'WebSite',
      '@id': `${site.url}/#website`,
      url: site.url,
      name: site.name,
      publisher: { '@id': `${site.url}/#organization` },
    },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${bricolage.variable} ${manrope.variable} ${jetbrains.variable} ${sora.variable} relative font-sans`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <MotionProvider />
        <div id="top" className="yt-page">
          <Header />
          {children}
          <Footer />
        </div>
      </body>
    </html>
  )
}
