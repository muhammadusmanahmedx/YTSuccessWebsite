'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { site } from '@/lib/site'

export default function AutomationCta() {
  return (
    <section className="relative pb-24 pt-8">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-[1.75rem] border border-white/10 bg-gradient-to-br from-primary/20 via-card/80 to-[#0b0707] px-8 py-12 text-center md:px-12"
        >
          <h2 className="font-heading text-3xl font-semibold text-white sm:text-4xl">
            Run automation. Order growth. Same team.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Download the {site.name} app for watch time, subscribers,
            monetization packages, and verified channel deals — backed by{' '}
            {site.channelsExperience} channels of experience.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button
              render={<Link href={site.apkUrl} download />}
              className="h-12 cursor-pointer rounded-full bg-primary px-7 font-semibold text-white hover:bg-primary/85"
            >
              Download app
            </Button>
            <Button
              render={<Link href="/services" />}
              variant="outline"
              className="h-12 cursor-pointer rounded-full border-white/15 px-7 font-semibold text-white hover:border-primary/40"
            >
              Growth services
            </Button>
            <Button
              render={<Link href="/contact" />}
              variant="outline"
              className="h-12 cursor-pointer rounded-full border-white/15 px-7 font-semibold text-white hover:border-primary/40"
            >
              Contact us
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
