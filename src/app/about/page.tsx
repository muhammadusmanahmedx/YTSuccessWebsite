import type { Metadata } from 'next'
import AboutView from '@/components/About/AboutView'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'About',
  description: `${site.name} has grown YouTube channels since 2018. Registered with SECP as ${site.legalName}.`,
}

export default function AboutPage() {
  return <AboutView />
}
