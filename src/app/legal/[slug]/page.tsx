import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ChevronLeft } from 'lucide-react'
import PolicyBody from '@/components/Legal/PolicyBody'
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
    <main className="pb-20 pt-28 sm:pt-36">
      <div className="container max-w-3xl">
        <Link
          href="/legal"
          className="mb-6 inline-flex items-center gap-1.5 text-sm text-white/55 transition-colors hover:text-primary"
        >
          <ChevronLeft className="size-4" />
          All policies
        </Link>
        <h1 className="mb-8 font-heading text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          {policy.title}
        </h1>
        <PolicyBody policy={policy} />
      </div>
    </main>
  )
}
