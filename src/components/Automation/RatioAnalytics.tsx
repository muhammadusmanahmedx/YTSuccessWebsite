'use client'

import { motion } from 'framer-motion'
import { analyticsGallery, ratioAnalytics } from '@/lib/site'
import ProofSlot from './ProofSlot'

export default function RatioAnalytics() {
  return (
    <section id="analytics" className="relative scroll-mt-28 py-16 lg:py-24">
      <div className="container">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-primary">
            Ratios &amp; analytics
          </p>
          <h2 className="font-heading text-3xl font-semibold text-white sm:text-4xl">
            The numbers behind the automation
          </h2>
        </div>

        <div className="mb-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ratioAnalytics.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
            >
              <p className="font-heading text-2xl font-semibold text-amber">
                {item.value}
              </p>
              <p className="mt-2 font-heading text-sm font-semibold text-white">
                {item.label}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {analyticsGallery.map((shot, i) => (
            <motion.div
              key={shot.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className={i === 0 ? 'sm:col-span-2 lg:col-span-1' : ''}
            >
              <ProofSlot
                title={shot.title}
                caption={shot.caption}
                pending={shot.pending}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
