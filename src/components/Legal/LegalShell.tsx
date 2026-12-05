import Link from 'next/link'
import type { ReactNode } from 'react'
import { POLICIES } from '@/lib/policies'

/** Policy pages: sidebar of every policy, content on the right. */
export default function LegalShell({ active, children }: { active?: string; children: ReactNode }) {
  return (
    <main>
      <section className="mx-auto flex max-w-[1200px] flex-wrap gap-12 px-6 pb-28 pt-16">
        <nav aria-label="Policies" className="flex max-w-xs flex-[1_1_260px] flex-col gap-1.5">
          <span className="mb-2.5 font-mono text-[11px] tracking-[0.1em] text-[#8E8684]">POLICIES</span>
          {POLICIES.map((p) => {
            const on = p.slug === active
            return (
              <Link
                key={p.slug}
                href={`/legal/${p.slug}`}
                aria-current={on ? 'page' : undefined}
                className={`rounded-[14px] border px-4 py-3 text-[15px] transition-colors ${
                  on
                    ? 'border-[rgba(255,77,94,0.35)] bg-[#131217] font-extrabold text-white'
                    : 'border-transparent font-semibold text-[#C9C2C0] hover:text-white'
                }`}
              >
                {p.title}
              </Link>
            )
          })}
          <Link
            href="/delete-account"
            aria-current={active === 'delete-account' ? 'page' : undefined}
            className={`rounded-[14px] border px-4 py-3 text-[15px] transition-colors ${
              active === 'delete-account'
                ? 'border-[rgba(255,77,94,0.35)] bg-[#131217] font-extrabold text-white'
                : 'border-transparent font-semibold text-[#C9C2C0] hover:text-white'
            }`}
          >
            Delete my account
          </Link>
        </nav>
        <article className="flex min-w-0 max-w-[760px] flex-[3_1_560px] flex-col gap-5">{children}</article>
      </section>
    </main>
  )
}
