import type { Metadata } from 'next'
import ContactView from '@/components/Contact/ContactView'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Contact',
  description: `Contact ${site.name} on WhatsApp or email, or open a support ticket.`,
}

export default function ContactPage() {
  return <ContactView />
}
