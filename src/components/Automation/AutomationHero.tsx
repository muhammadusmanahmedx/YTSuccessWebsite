'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { automationPitch, site } from '@/lib/site'

export default function AutomationHero() {
  return (
    <section className="relative overflow-hidden pb-10 pt-28 sm:pt-36 lg:pb-14 lg:pt-40">
      <div className="container relative">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="mx-auto max-w-4xl text-center"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            {automationPitch.eyebrow}
          </p>
          <h1 className="mt-5 font-heading text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
            <span className="block text-primary">Automation</span>
            <span className="mt-1 block">
              meets{' '}
              <span className="text-primary">{automationPitch.headlineAccent}</span>
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {automationPitch.speech}
          </p>
          <p className="mt-4 font-heading text-sm font-semibold uppercase tracking-[0.16em] text-amber">
            {site.channelsExperience} channels experience · {site.yearsInBusiness}+ years
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Button
              render={<Link href="#what-we-do" />}
              className="h-12 cursor-pointer rounded-full bg-primary px-7 text-base font-semibold text-white hover:bg-primary/85"
            >
              How we work
              <ArrowRight className="size-4" />
            </Button>
            <Button
              render={<Link href="#results" />}
              variant="outline"
              className="h-12 cursor-pointer rounded-full border-white/15 bg-white/5 px-7 text-base font-semibold text-white hover:border-primary/40"
            >
              See results
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
