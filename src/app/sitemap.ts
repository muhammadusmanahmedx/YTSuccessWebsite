import type { MetadataRoute } from 'next'
import { site } from '@/lib/site'
import { POLICIES } from '@/lib/policies'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const pages: [string, number, MetadataRoute.Sitemap[number]['changeFrequency']][] = [
    ['', 1, 'weekly'],
    ['/services', 0.9, 'monthly'],
    ['/automation', 0.9, 'monthly'],
    ['/results', 0.8, 'monthly'],
    ['/about', 0.7, 'monthly'],
    ['/contact', 0.7, 'yearly'],
    ['/legal', 0.4, 'yearly'],
    ['/delete-account', 0.3, 'yearly'],
    ...POLICIES.map((p): [string, number, 'yearly'] => [`/legal/${p.slug}`, 0.3, 'yearly']),
  ]
  return pages.map(([path, priority, changeFrequency]) => ({
    url: `${site.url}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  }))
}
