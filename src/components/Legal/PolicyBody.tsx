import type { PolicyDoc } from '@/lib/policies'
import { POLICY_META } from '@/lib/policies'

/** Renders a policy exactly as the mobile app does: header lines or meta line, sections, copyright. */
export default function PolicyBody({ policy }: { policy: PolicyDoc }) {
  return (
    <div className="surface-box p-6 sm:p-10">
      {policy.header ? (
        <div className="mb-8 space-y-1.5 border-b border-white/10 pb-6 text-[15px] leading-relaxed text-white/75">
          {policy.header.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      ) : (
        <p className="mb-8 border-b border-white/10 pb-6 text-sm text-white/55">
          {POLICY_META.business} · Effective Date: {POLICY_META.effectiveDate}
        </p>
      )}

      <div className="space-y-9">
        {policy.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="mb-3 font-heading text-xl font-semibold text-white">
              {section.heading}
            </h2>
            <div className="space-y-3 text-[15px] leading-relaxed text-white/70">
              {section.blocks.map((block, i) => {
                if ('ul' in block) {
                  return (
                    <ul key={i} className="list-disc space-y-1.5 pl-5 marker:text-primary">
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

      <p className="mt-10 border-t border-white/10 pt-6 text-sm text-white/40">
        © 2026 {POLICY_META.business}. All Rights Reserved.
      </p>
    </div>
  )
}
