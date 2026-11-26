'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { automationPitch, site } from '@/lib/site'

const floatSlots = [
  { label: 'YPP', rotate: '-6deg', delay: 0 },
  { label: '100+', rotate: '5deg', delay: 0.08 },
  { label: 'Analytics', rotate: '-3deg', delay: 0.14 },
  { label: 'India', rotate: '7deg', delay: 0.2 },
]

export default function AutomationStatement() {
  return (
    <section className="relative overflow-hidden py-20 lg:py-28">
      <div className="container relative">
        {/* Floating “polaroid” accents */}
        <div className="pointer-events-none absolute inset-0 hidden lg:block">
          {floatSlots.map((slot, i) => (
            <motion.div
              key={slot.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: slot.delay, duration: 0.5 }}
              className="absolute rounded-lg border border-white/12 bg-card/90 px-4 py-3 shadow-xl shadow-black/40 backdrop-blur-sm"
              style={{
                transform: `rotate(${slot.rotate})`,
                top: i < 2 ? `${12 + i * 8}%` : `${58 + (i - 2) * 10}%`,
                left: i % 2 === 0 ? '2%' : 'auto',
                right: i % 2 === 1 ? '2%' : 'auto',
              }}
            >
              <p className="font-heading text-sm font-semibold text-primary">
                {slot.label}
              </p>
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                Proof slot
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative z-10 mx-auto max-w-3xl text-center"
        >
          <p className="font-heading text-2xl font-semibold leading-snug text-white sm:text-3xl md:text-4xl md:leading-snug">
            Beyond one-off orders, our{' '}
            <span className="text-primary">automation practice</span> builds
            channels that can grow,{' '}
            <span className="text-amber">monetize</span>, and exit — with{' '}
            <span className="text-primary">analytics</span> you can verify.
          </p>
          <p className="mx-auto mt-6 max-w-xl text-muted-foreground">
            {site.channelsExperience} channels of hands-on experience. Then we
            package the same growth engines — watch time, subscribers,
            monetization, marketplace — inside the app.
          </p>
          <Button
            render={<Link href="#results" />}
            className="mt-8 h-12 cursor-pointer rounded-none bg-white px-6 font-semibold text-background hover:bg-white/90"
          >
            Our results
            <span className="ml-2 flex size-8 items-center justify-center bg-primary text-white">
              <ArrowUpRight className="size-4" />
            </span>
          </Button>
          <p className="sr-only">{automationPitch.statement}</p>
        </motion.div>
      </div>
    </section>
  )
}
