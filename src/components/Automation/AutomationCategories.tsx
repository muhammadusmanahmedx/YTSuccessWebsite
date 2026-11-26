'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { automationCategories } from '@/lib/site'

export default function AutomationCategories() {
  return (
    <section id="what-we-do" className="relative scroll-mt-28 pb-16 lg:pb-24">
      <div className="container">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {automationCategories.map((cat, i) => (
            <motion.article
              key={cat.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.45, delay: i * 0.07 }}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-card/40"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-[#120a0a]">
                {!cat.pending ? (
                  <>
                    <Image
                      src={cat.image}
                      alt={cat.title}
                      fill
                      className="object-cover object-center transition duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                    <p className="absolute inset-x-0 bottom-0 p-5 text-xs leading-relaxed text-white/80">
                      {cat.body}
                    </p>
                  </>
                ) : (
                  <>
                    <div
                      className="absolute inset-0 opacity-90 transition duration-500 group-hover:scale-105"
                      style={{
                        background:
                          i % 2 === 0
                            ? 'linear-gradient(160deg, rgba(245,32,39,0.35) 0%, #120a0a 55%, rgba(255,176,32,0.12) 100%)'
                            : 'linear-gradient(200deg, rgba(255,176,32,0.22) 0%, #120a0a 50%, rgba(245,32,39,0.28) 100%)',
                      }}
                    />
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center">
                      <span className="font-heading text-5xl font-semibold text-white/15 transition group-hover:text-white/25">
                        0{i + 1}
                      </span>
                      <span className="rounded-full border border-white/15 bg-black/40 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white/60">
                        Image slot
                      </span>
                      <p className="max-w-[12rem] text-xs leading-relaxed text-white/55">
                        {cat.body}
                      </p>
                    </div>
                  </>
                )}
              </div>
              <div className="border-t border-white/8 bg-[#140e0e] px-4 py-4">
                <p className="font-heading text-sm font-semibold uppercase tracking-[0.14em] text-white">
                  {cat.label}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">{cat.title}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
