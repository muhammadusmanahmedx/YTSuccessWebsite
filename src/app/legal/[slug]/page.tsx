import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import PolicyBody from '@/components/Legal/PolicyBody'
import LegalShell from '@/components/Legal/LegalShell'
import { POLICIES, getPolicy } from '@/lib/policies'

export function generateStaticParams() {
  return POLICIES.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const policy = getPolicy(slug)
  return { title: policy?.title ?? 'Policy' }
}

export default async function PolicyPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const policy = getPolicy(slug)
  if (!policy) notFound()

  return (
    <LegalShell active={policy.slug}>
      <PolicyBody policy={policy} />
    </LegalShell>
  )
}
