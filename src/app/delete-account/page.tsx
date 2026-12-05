import type { Metadata } from 'next'
import Link from 'next/link'
import LegalShell from '@/components/Legal/LegalShell'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Delete Your Account',
  description: `How to request deletion of your ${site.appName} account and data.`,
}

export default function DeleteAccountPage() {
  return (
    <LegalShell active="delete-account">
      <span className="font-mono text-xs tracking-[0.1em] text-[#FF4D5E]">ACCOUNT</span>
      <h1 className="m-0 font-heading text-[clamp(36px,4.4vw,56px)] font-extrabold leading-[1.04] tracking-[-0.04em]">
        Delete your account
      </h1>
      <div className="h-px bg-white/[0.08]" />
      <p className="m-0 text-[17px] leading-[1.75] text-[#D9D3D1]">
        You can ask {site.name} to delete your {site.appName} account and the personal data linked to it at any time.
        This page explains how.
      </p>

      <section>
        <h2 className="mb-3 font-heading text-2xl font-bold text-white">How to request deletion</h2>
        <ol className="list-decimal space-y-2.5 pl-6 text-[17px] leading-[1.7] text-[#D9D3D1] marker:text-[#FF4D5E]">
          <li>Send a message from the email address registered to your account.</li>
          <li>
            Write &ldquo;Delete my {site.appName} account&rdquo; in the subject and include your registered name or
            WhatsApp number so we can find your account.
          </li>
          <li>
            Send it to our support email: {site.email}, or message us on{' '}
            <a href={site.whatsappUrl} className="text-[#FF4D5E] hover:underline">
              WhatsApp
            </a>
            .
          </li>
          <li>We will confirm your identity, then delete your account and notify you once it is done.</li>
        </ol>
      </section>

      <section>
        <h2 className="mb-3 font-heading text-2xl font-bold text-white">What gets deleted</h2>
        <ul className="list-disc space-y-2 pl-6 text-[17px] leading-[1.7] text-[#D9D3D1] marker:text-[#FF4D5E]">
          <li>Your profile and login details</li>
          <li>Your saved contact details, such as email and WhatsApp number</li>
          <li>Your support tickets and app activity linked to your account</li>
        </ul>
      </section>

      <section>
        <h2 className="mb-3 font-heading text-2xl font-bold text-white">What may be kept</h2>
        <p className="m-0 text-[17px] leading-[1.75] text-[#D9D3D1]">
          Some records, such as order and payment history, may be kept for the period required by law, accounting,
          fraud prevention, or to resolve disputes. Remaining wallet balance and active orders should be settled before
          deletion. Deletion is permanent and cannot be undone.
        </p>
      </section>

      <p className="m-0 text-sm text-white/50">
        See our{' '}
        <Link href="/legal/privacy" className="text-[#FF4D5E] hover:underline">
          Privacy &amp; Data Protection
        </Link>{' '}
        policy for more detail.
      </p>
    </LegalShell>
  )
}
