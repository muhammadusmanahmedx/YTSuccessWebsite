import type { Metadata } from 'next'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { POLICIES, POLICY_META } from '@/lib/policies'

export const metadata: Metadata = {
  title: 'Policies',
  description: 'Terms, privacy, refunds, delivery, payments and channel policies.',
}

const GROUPS = [
  { label: 'Terms', slugs: ['terms'] },
  { label: 'Privacy & Payments', slugs: ['privacy', 'refund', 'payments'] },
  { label: 'Services', slugs: ['delivery', 'channel-monetization'] },
]

export default function LegalIndexPage() {
  return (
    <main className="pb-20 pt-28 sm:pt-36">
      <div className="container max-w-3xl">
        <h1 className="font-heading text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Policies
        </h1>
        <p className="mb-10 mt-3 text-white/55">
          Effective {POLICY_META.effectiveDate}. Select a policy to read it.
        </p>

        {GROUPS.map((group) => (
          <section key={group.label} className="mb-8">
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary">
              {group.label}
            </h2>
            <div className="space-y-3">
              {POLICIES.filter((p) => group.slugs.includes(p.slug)).map((policy) => (
                <Link
                  key={policy.slug}
                  href={`/legal/${policy.slug}`}
                  className="surface-box flex items-center justify-between gap-4 p-5 transition-colors hover:border-primary/40"
                >
                  <div>
                    <p className="font-heading text-lg font-medium text-white">
                      {policy.title}
                    </p>
                    <p className="mt-1 text-sm text-white/50">{policy.summary}</p>
                  </div>
                  <ChevronRight className="size-5 shrink-0 text-white/40" />
                </Link>
              ))}
            </div>
          </section>
        ))}

        <section className="mb-8">
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary">
            Account
          </h2>
          <Link
            href="/delete-account"
            className="surface-box flex items-center justify-between gap-4 p-5 transition-colors hover:border-primary/40"
          >
            <div>
              <p className="font-heading text-lg font-medium text-white">
                Delete Account
              </p>
              <p className="mt-1 text-sm text-white/50">
                How to request deletion of your account and data
              </p>
            </div>
            <ChevronRight className="size-5 shrink-0 text-white/40" />
          </Link>
        </section>

        <p className="mt-8 text-sm text-white/45">
          Questions? Contact {POLICY_META.supportEmail}
        </p>
      </div>
    </main>
  )
}
