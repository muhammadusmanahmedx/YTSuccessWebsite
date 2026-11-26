'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { automationCategories, site } from '@/lib/site'
import { Button } from '@/components/ui/button'

export default function AutomationTeaser() {
  return (
    <section className="relative py-20 lg:py-28">
      <div className="container">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-primary">
            Core practice
          </p>
          <h2 className="font-heading text-3xl font-semibold text-white sm:text-4xl md:text-5xl">
            <span className="block text-primary">Automation</span>
            <span className="mt-1 block">
              meets <span className="text-primary">results</span>
            </span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            {site.channelsExperience} channels of YouTube automation experience —
            then growth services and marketplace in the same app.
          </p>
        </div>

        <div className="mb-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {automationCategories.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="overflow-hidden rounded-2xl border border-white/10 bg-card/50"
            >
              <div className="relative aspect-[5/4] bg-[#120a0a]">
                {!cat.pending ? (
                  <Image
                    src={cat.image}
                    alt={cat.title}
                    fill
                    className="object-cover object-center"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                ) : (
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        i % 2 === 0
                          ? 'linear-gradient(160deg, rgba(245,32,39,0.4), #120a0a 70%)'
                          : 'linear-gradient(200deg, rgba(255,176,32,0.25), #120a0a 70%)',
                    }}
                  />
                )}
              </div>
              <div className="border-t border-white/8 px-4 py-3">
                <p className="font-heading text-xs font-semibold uppercase tracking-[0.14em] text-white">
                  {cat.label}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="flex justify-center">
          <Button
            render={<Link href="/automation" />}
            className="h-11 cursor-pointer rounded-full bg-primary px-6 font-semibold text-white hover:bg-primary/85"
          >
            Explore automation &amp; results
            <ArrowRight className="size-4" />
          </Button>
        </div>
      </div>
    </section>
  )
}
