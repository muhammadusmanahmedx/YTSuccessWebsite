'use client'

import { motion } from 'framer-motion'
import { channelResults } from '@/lib/site'
import ProofSlot from './ProofSlot'

const metricLabels: {
  key: keyof (typeof channelResults)[0]['metrics']
  label: string
}[] = [
  { key: 'subscribers', label: 'Subscribers' },
  { key: 'watchHours', label: 'Watch hours' },
  { key: 'views', label: 'Views' },
  { key: 'revenue', label: 'Revenue' },
  { key: 'ratio', label: 'Key ratio' },
]

export default function ChannelResults() {
  return (
    <section id="results" className="relative scroll-mt-28 py-16 lg:py-24">
      <div className="container">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-primary">
            In action
          </p>
          <h2 className="font-heading text-3xl font-semibold text-white sm:text-4xl md:text-5xl">
            Channel results
          </h2>
          <p className="mt-4 text-muted-foreground">
            Real automation outcomes — monetization, growth curves, and ratios.
            Slots are ready for your Studio screenshots and numbers.
          </p>
        </div>

        <div className="space-y-10">
          {channelResults.map((channel, i) => (
            <motion.article
              key={channel.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="overflow-hidden rounded-[1.75rem] border border-white/10 bg-gradient-to-br from-primary/8 via-card/70 to-transparent p-6 md:p-8 lg:p-10"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
                      {channel.status}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {channel.region} · {channel.niche}
                    </span>
                  </div>
                  <h3 className="mt-3 font-heading text-2xl font-semibold text-white">
                    {channel.name}
                  </h3>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                    {channel.summary}
                  </p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-5">
                {metricLabels.map(({ key, label }) => (
                  <div
                    key={key}
                    className="rounded-xl border border-white/8 bg-black/25 px-3 py-3"
                  >
                    <p className="text-[11px] uppercase tracking-wider text-muted-foreground">
                      {label}
                    </p>
                    <p className="mt-1 font-heading text-lg font-semibold text-white">
                      {channel.metrics[key]}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <ProofSlot
                  title="Channel analytics"
                  caption={`Add ${channel.analyticsImage.replace('/results/', '')}`}
                  pending={channel.pending}
                />
                <ProofSlot
                  title="Monetization / YPP proof"
                  caption={`Add ${channel.monetizationImage.replace('/results/', '')}`}
                  pending={channel.pending}
                />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
