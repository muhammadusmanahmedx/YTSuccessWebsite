import type { Metadata } from 'next'
import AppView from '@/components/app-page/AppView'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Download the Success Studio app',
  description: `Download ${site.appName} for Android (version ${site.appVersion}) and follow the step-by-step install guide.`,
}

export default function AppPage() {
  return <AppView />
}
