import type { Metadata } from 'next'
import HomeView from '@/components/Home/HomeView'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: `${site.name} — ${site.tagline}`,
  description: site.description,
}

export default function HomePage() {
  return <HomeView />
}
