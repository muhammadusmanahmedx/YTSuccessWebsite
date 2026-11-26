import type { Metadata } from 'next'
import AutomationHero from '@/components/Automation/AutomationHero'
import AutomationCategories from '@/components/Automation/AutomationCategories'
import AutomationStatement from '@/components/Automation/AutomationStatement'
import AutomationHighlights from '@/components/Automation/AutomationHighlights'
import ChannelResults from '@/components/Automation/ChannelResults'
import MonetizationProof from '@/components/Automation/MonetizationProof'
import RatioAnalytics from '@/components/Automation/RatioAnalytics'
import AutomationCta from '@/components/Automation/AutomationCta'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Automation',
  description: `YouTube automation with ${site.channelsExperience} channels experience — systems, monetization, results, and analytics from ${site.name}.`,
}

export default function AutomationPage() {
  return (
    <main>
      <AutomationHero />
      <AutomationCategories />
      <AutomationStatement />
      <AutomationHighlights />
      <ChannelResults />
      <MonetizationProof />
      <RatioAnalytics />
      <AutomationCta />
    </main>
  )
}
