'use client'

import { motion } from 'framer-motion'
import { resultHighlights } from '@/lib/site'

export default function AutomationHighlights() {
  return (
    <section className="relative pb-8 lg:pb-12">
      <div className="container">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {resultHighlights.map((stat, i) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="border-y border-white/10 bg-white/[0.02] px-5 py-6 sm:border sm:rounded-2xl"
            >
              <p className="font-heading text-3xl font-semibold text-primary sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-2 text-sm font-medium text-white">{stat.label}</p>
              <p className="mt-1 text-xs text-muted-foreground">{stat.hint}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
