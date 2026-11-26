import type { Metadata } from 'next'
import { Manrope, Sora } from 'next/font/google'
import './globals.css'
import Header from '@/components/Layout/Header'
import Footer from '@/components/Layout/Footer'
import ScrollToTop from '@/components/ScrollToTop'
import ScrollUp from '@/components/Common/ScrollUp'
import DownloadAppFloat from '@/components/Common/DownloadAppFloat'
import PageAtmosphere from '@/components/Common/PageAtmosphere'
import Aoscompo from '@/utils/aos'
import { site } from '@/lib/site'

const sora = Sora({
  subsets: ['latin'],
  variable: '--font-sora',
  weight: ['500', '600', '700'],
})

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  weight: ['400', '500', '600', '700'],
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
    'Success Studio',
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
      <body className={`${sora.variable} ${manrope.variable} relative font-sans`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <PageAtmosphere />
        <Aoscompo>
          <ScrollUp />
          <Header />
          {children}
          <Footer />
        </Aoscompo>
        <DownloadAppFloat />
        <ScrollToTop />
      </body>
    </html>
  )
}
