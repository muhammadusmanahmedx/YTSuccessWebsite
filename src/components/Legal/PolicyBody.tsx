import Link from 'next/link'
import type { PolicyDoc } from '@/lib/policies'
import { POLICY_META } from '@/lib/policies'

/** Renders a policy exactly as the mobile app does: header lines or meta line, sections, copyright. */
export default function PolicyBody({ policy }: { policy: PolicyDoc }) {
  return (
    <>
      <span className="font-mono text-xs tracking-[0.1em] text-[#FF4D5E]">POLICY</span>
      <h1 className="m-0 font-heading text-[clamp(36px,4.4vw,56px)] font-extrabold leading-[1.04] tracking-[-0.04em]">
        {policy.title}
      </h1>
      {policy.header ? (
        <div className="space-y-1 font-mono text-[13px] text-[#8E8684]">
          {policy.header.map((line) => (
            <p key={line} className="m-0">
              {line}
            </p>
          ))}
        </div>
      ) : (
        <p className="m-0 font-mono text-[13px] text-[#8E8684]">
          {POLICY_META.business} · Effective date: {POLICY_META.effectiveDate}
        </p>
      )}
      <div className="h-px bg-white/[0.08]" />

      <div className="space-y-10">
        {policy.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="mb-3 font-heading text-2xl font-bold tracking-[-0.02em] text-white">
              {section.heading}
            </h2>
            <div className="space-y-3 text-[17px] leading-[1.75] text-[#D9D3D1]">
              {section.blocks.map((block, i) => {
                if ('ul' in block) {
                  return (
                    <ul key={i} className="list-disc space-y-2.5 pl-6 marker:text-[#FF4D5E]">
                      {block.ul.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )
                }
                if ('bold' in block) {
                  return (
                    <p key={i} className="font-semibold text-white">
                      {block.bold}
                    </p>
                  )
                }
                return <p key={i}>{block.p}</p>
              })}
            </div>
          </section>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3.5 rounded-[20px] border border-white/[0.08] bg-[#131217] p-6">
        <span className="flex flex-col gap-1">
          <span className="text-sm text-[#A8A0A0]">Questions about this policy? Contact:</span>
          <a href={`mailto:${POLICY_META.supportEmail}`} className="break-all font-extrabold text-[#F5F1EE] hover:text-[#FF4D5E]">
            {POLICY_META.supportEmail}
          </a>
        </span>
        <Link
          href="/contact"
          className="inline-flex min-h-[46px] items-center rounded-[14px] border border-white/[0.16] px-[18px] text-sm font-bold text-[#F5F1EE] hover:text-[#FF4D5E]"
        >
          Other ways to reach us
        </Link>
      </div>

      <p className="m-0 text-sm text-white/40">© 2026 {POLICY_META.legalName} All Rights Reserved.</p>
    </>
  )
}
