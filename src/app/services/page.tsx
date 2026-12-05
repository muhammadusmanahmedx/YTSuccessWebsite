import type { Metadata } from 'next'
import ServicesView from '@/components/Services/ServicesView'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Services',
  description: `Watch time, subscribers, monetization and YouTube automation from ${site.name}. Order and track every service in ${site.appName}, our Android app.`,
}

export default function ServicesPage() {
  return <ServicesView />
}
