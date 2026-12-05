'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Bot, Home, Info, LayoutGrid, MessageCircle, Smartphone, type LucideIcon } from 'lucide-react'
import { site } from '@/lib/site'

/* eslint-disable @next/next/no-img-element */

type Item = { name: string; url: string; icon: LucideIcon }

const ITEMS: Item[] = [
  { name: 'Home', url: '/', icon: Home },
  { name: 'Services', url: '/services', icon: LayoutGrid },
  { name: 'Automation', url: '/automation', icon: Bot },
  { name: 'About', url: '/about', icon: Info },
  { name: 'The app', url: '/app', icon: Smartphone },
  { name: 'Contact', url: '/contact', icon: MessageCircle },
]

function activeName(pathname: string) {
  if (pathname === '/') return 'Home'
  const hit = ITEMS.find((i) => i.url !== '/' && pathname.startsWith(i.url))
  return hit?.name ?? ''
}

/** The play-button mascot that rides above the active tab. */
function Mascot({ excited }: { excited: boolean }) {
  return (
    <motion.svg
      width="34"
      height="34"
      viewBox="0 0 34 34"
      fill="none"
      aria-hidden="true"
      animate={excited ? { scale: [1, 1.1, 1], rotate: [0, -5, 5, 0] } : { y: [0, -4, 0] }}
      transition={excited ? { duration: 0.5 } : { duration: 2, repeat: Infinity, ease: 'easeInOut' }}
    >
      <defs>
        <linearGradient id="yt-masc" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FF5A6A" />
          <stop offset="1" stopColor="#D20F26" />
        </linearGradient>
      </defs>
      <path d="M9 5.5c0-2.7 2.9-4.4 5.3-3.1l14 8.4c2.3 1.4 2.3 4.8 0 6.2l-14 8.4C11.9 26.7 9 25 9 22.3z" fill="url(#yt-masc)" />
      <ellipse className="yt-mascot-eye" cx="15" cy="12" rx="1.7" ry="2.3" fill="#FFFFFF" />
      <ellipse className="yt-mascot-eye" cx="20.5" cy="12" rx="1.7" ry="2.3" fill="#FFFFFF" />
      <path
        d={excited ? 'M14.2 16.6c1.8 2 4.6 2 6.4 0' : 'M14.6 17.2c1.6 1.4 3.9 1.4 5.4 0'}
        stroke="#FFFFFF"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path d="M15 29l2.5 3 2.5-3z" fill="#D20F26" />
    </motion.svg>
  )
}

export default function Header() {
  const pathname = usePathname()
  const active = activeName(pathname)
  const [hovered, setHovered] = useState<string | null>(null)

  return (
    <header className="relative z-50 px-4 pb-3 pt-12 text-[#F5F1EE] sm:px-6">
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-x-5 gap-y-4">
        <Link
          href="/"
          className="yt-load flex items-center gap-2.5 rounded-full border border-white/[0.08] bg-[rgba(14,12,17,0.55)] py-1.5 pl-1.5 pr-3.5 backdrop-blur-md"
        >
          <img src="/brand/logo-mark.png" alt="" width={40} height={40} className="size-10 object-contain" />
          <span className="whitespace-nowrap font-heading text-[19px] font-extrabold tracking-[-0.02em]">
            <span className="text-[#FF4D5E]">YT</span> Success Studio
          </span>
        </Link>

        <motion.nav
          aria-label="Main"
          className="yt-nav-pill order-3 flex w-full items-center justify-between gap-0.5 rounded-full p-1.5 md:order-none md:w-auto md:justify-start"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        >
          {ITEMS.map((item) => {
            const Icon = item.icon
            const isActive = active === item.name
            const isHovered = hovered === item.name
            return (
              <Link
                key={item.name}
                href={item.url}
                aria-label={item.name}
                aria-current={isActive ? 'page' : undefined}
                onMouseEnter={() => setHovered(item.name)}
                onMouseLeave={() => setHovered(null)}
                className={`relative inline-flex min-h-11 min-w-11 items-center justify-center rounded-full px-3 text-sm font-bold transition-colors duration-300 lg:px-[18px] ${
                  isActive ? 'text-white' : 'text-[#C9C2C0] hover:text-white'
                }`}
              >
                {isActive ? <span className="yt-nav-glow" /> : null}
                <AnimatePresence>
                  {isHovered && !isActive ? (
                    <motion.span
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      className="absolute inset-0 -z-10 rounded-full bg-white/10"
                    />
                  ) : null}
                </AnimatePresence>
                {isActive ? (
                  <motion.span
                    layoutId="yt-mascot"
                    className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  >
                    <Mascot excited={hovered !== null} />
                  </motion.span>
                ) : null}
                <span className="relative hidden md:inline">{item.name}</span>
                <span className="relative md:hidden">
                  <Icon size={18} strokeWidth={2.4} />
                </span>
              </Link>
            )
          })}
        </motion.nav>

        <a
          href={site.apkUrl}
          download
          className="yt-cta-glow inline-flex min-h-12 items-center gap-2 rounded-full bg-gradient-to-br from-[#F0253B] to-[#C40E22] px-5 text-sm font-extrabold text-white"
        >
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.5 15.3a1 1 0 1 1 0-2 1 1 0 0 1 0 2m-11 0a1 1 0 1 1 0-2 1 1 0 0 1 0 2m11.4-6 2-3.5a.4.4 0 0 0-.7-.4l-2 3.5A12.4 12.4 0 0 0 12 7.9c-1.9 0-3.6.4-5.1 1.1L4.8 5.4a.4.4 0 0 0-.7.4l2 3.5C2.7 11.2.3 14.7 0 18.8h24c-.3-4.1-2.7-7.6-6.1-9.5" />
          </svg>
          Download APK
        </a>
      </div>
    </header>
  )
}
