import type { Metadata } from 'next'
import Link from 'next/link'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Delete Your Account',
  description: `How to request deletion of your ${site.name} account and data.`,
}

export default function DeleteAccountPage() {
  return (
    <main className="pb-20 pt-28 sm:pt-36">
      <div className="container max-w-3xl">
        <h1 className="mb-8 font-heading text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Delete Your Account
        </h1>
        <div className="surface-box space-y-9 p-6 sm:p-10">
          <p className="text-[15px] leading-relaxed text-white/75">
            You can ask {site.name} to delete your account and the personal data
            linked to it at any time. This page explains how.
          </p>

          <section>
            <h2 className="mb-3 font-heading text-xl font-semibold text-white">
              How to request deletion
            </h2>
            <ol className="list-decimal space-y-2 pl-5 text-[15px] leading-relaxed text-white/70 marker:text-primary">
              <li>Send a message from the email address registered to your account.</li>
              <li>
                Write &ldquo;Delete my {site.name} account&rdquo; in the subject
                and include your registered name or WhatsApp number so we can
                find your account.
              </li>
              <li>
                Send it to our support email: {site.email}, or message us on
                WhatsApp.
              </li>
              <li>
                We will confirm your identity, then delete your account and
                notify you once it is done.
              </li>
            </ol>
          </section>

          <section>
            <h2 className="mb-3 font-heading text-xl font-semibold text-white">
              What gets deleted
            </h2>
            <ul className="list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-white/70 marker:text-primary">
              <li>Your profile and login details</li>
              <li>Your saved contact details, such as email and WhatsApp number</li>
              <li>Your support tickets and app activity linked to your account</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-3 font-heading text-xl font-semibold text-white">
              What may be kept
            </h2>
            <p className="text-[15px] leading-relaxed text-white/70">
              Some records, such as order and payment history, may be kept for
              the period required by law, accounting, fraud prevention, or to
              resolve disputes. Remaining wallet balance and active orders
              should be settled before deletion. Deletion is permanent and
              cannot be undone.
            </p>
          </section>

          <p className="text-sm text-white/50">
            See our{' '}
            <Link href="/legal/privacy" className="text-primary hover:underline">
              Privacy &amp; Data Protection
            </Link>{' '}
            policy for more detail.
          </p>
        </div>
      </div>
    </main>
  )
}
