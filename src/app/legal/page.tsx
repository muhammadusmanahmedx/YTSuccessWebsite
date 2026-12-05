import type { Metadata } from 'next'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import LegalShell from '@/components/Legal/LegalShell'
import { POLICIES, POLICY_META } from '@/lib/policies'

export const metadata: Metadata = {
  title: 'Policies',
  description: 'Terms, privacy, refunds, delivery, payments and channel policies.',
}

export default function LegalIndexPage() {
  return (
    <LegalShell>
      <span className="font-mono text-xs tracking-[0.1em] text-[#FF4D5E]">LEGAL</span>
      <h1 className="m-0 font-heading text-[clamp(36px,4.4vw,56px)] font-extrabold leading-[1.04] tracking-[-0.04em]">
        Policies
      </h1>
      <p className="m-0 font-mono text-[13px] text-[#8E8684]">Effective {POLICY_META.effectiveDate}</p>
      <div className="h-px bg-white/[0.08]" />
      <div className="flex flex-col gap-3">
        {POLICIES.map((policy) => (
          <Link
            key={policy.slug}
            href={`/legal/${policy.slug}`}
            className="yt-lift flex items-center justify-between gap-4 rounded-[20px] border border-white/[0.08] bg-[#131217] p-5"
          >
            <span>
              <span className="block font-heading text-lg font-bold text-white">{policy.title}</span>
              <span className="mt-1 block text-sm text-[#A8A0A0]">{policy.summary}</span>
            </span>
            <ChevronRight className="size-5 shrink-0 text-white/40" />
          </Link>
        ))}
        <Link
          href="/delete-account"
          className="yt-lift flex items-center justify-between gap-4 rounded-[20px] border border-white/[0.08] bg-[#131217] p-5"
        >
          <span>
            <span className="block font-heading text-lg font-bold text-white">Delete my account</span>
            <span className="mt-1 block text-sm text-[#A8A0A0]">How to request deletion of your account and data</span>
          </span>
          <ChevronRight className="size-5 shrink-0 text-white/40" />
        </Link>
      </div>
      <p className="m-0 text-sm text-white/45">Questions? Contact {POLICY_META.supportEmail}</p>
    </LegalShell>
  )
}
