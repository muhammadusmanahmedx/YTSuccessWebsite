import type { Metadata } from 'next'
import AutomationView from '@/components/Automation/AutomationView'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Automation & results',
  description: `YouTube automation is our core: niche, packaging, uploads and growth toward monetization, run by ${site.name}.`,
}

export default function AutomationPage() {
  return <AutomationView />
}
