'use client'

import { motion } from 'framer-motion'
import { monetizationProof } from '@/lib/site'
import ProofSlot from './ProofSlot'

export default function MonetizationProof() {
  return (
    <section id="monetization" className="relative scroll-mt-28 py-16 lg:py-24">
      <div className="container">
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-amber">
              Monetization
            </p>
            <h2 className="font-heading text-3xl font-semibold text-white sm:text-4xl">
              India &amp; multi-region unlocks
            </h2>
          </div>
          <p className="max-w-sm text-sm text-muted-foreground md:text-right">
            YPP approvals, AdSense milestones, and region-specific proof —
            separate from vanity subscriber counts.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {monetizationProof.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="overflow-hidden rounded-2xl border border-white/10 bg-card/40"
            >
              <ProofSlot
                title={item.title}
                caption={`File: ${item.image.replace('/results/', '')}`}
                pending={item.pending}
                className="rounded-none border-0 border-b border-dashed border-white/10"
              />
              <div className="p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                  {item.region}
                </p>
                <h3 className="mt-1 font-heading text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">{item.body}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
