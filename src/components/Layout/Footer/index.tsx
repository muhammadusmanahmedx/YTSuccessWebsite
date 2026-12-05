'use client'

import { useEffect, useRef, type MouseEvent } from 'react'
import Link from 'next/link'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { site } from '@/lib/site'
import { useMagnetic } from '@/components/motion/useMagnetic'

/* eslint-disable @next/next/no-img-element */

/** Cinematic footer (motion-footer reference), in the site's colours. */
export default function Footer() {
  const rootRef = useRef<HTMLElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const giantRef = useRef<HTMLDivElement>(null)
  useMagnetic(rootRef)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        giantRef.current,
        { yPercent: 40, scale: 0.85, opacity: 0 },
        { yPercent: 0, scale: 1, opacity: 1, ease: 'power1.out', scrollTrigger: { trigger: rootRef.current, start: 'top 85%', end: 'bottom bottom', scrub: 1 } },
      )
      gsap.fromTo(
        headingRef.current,
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, ease: 'power3.out', scrollTrigger: { trigger: rootRef.current, start: 'top 80%', end: 'top 35%', scrub: 1 } },
      )
    }, rootRef)
    return () => ctx.revert()
  }, [])

  const toTop = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
<footer ref={rootRef} style={{ position: "relative", overflow: "hidden", borderTop: "1px solid rgba(255,255,255,0.07)", background: "#0F0E12", color: "#F5F1EE", fontFamily: "var(--font-manrope), sans-serif" }}>

<div aria-hidden="true" style={{ position: "absolute", inset: "0", pointerEvents: "none", backgroundImage: "linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)", backgroundSize: "72px 72px", backgroundPosition: "center top", WebkitMaskImage: "linear-gradient(to bottom, transparent, #000 25%, #000 70%, transparent)", maskImage: "linear-gradient(to bottom, transparent, #000 25%, #000 70%, transparent)" }}></div>

{/* diagonal marquee */}
<div aria-hidden="true" style={{ position: "relative", zIndex: "2", marginTop: "52px", overflow: "hidden", borderTop: "1px solid rgba(255,255,255,0.08)", borderBottom: "1px solid rgba(255,255,255,0.08)", background: "#131217", padding: "16px 0", transform: "rotate(-2deg) scale(1.1)" }}>
<div className="yt-marquee-track" style={{ fontSize: "13px", fontWeight: "800", letterSpacing: "0.3em", color: "#A8A0A0", textTransform: "uppercase" }}>
<div style={{ display: "flex", alignItems: "center", gap: "48px", padding: "0 24px", whiteSpace: "nowrap" }}><span>YouTube automation</span><span style={{ color: "#FF4D5E" }}>✦</span><span>Watch time</span><span style={{ color: "#FF9F2E" }}>✦</span><span>Subscribers</span><span style={{ color: "#FF4D5E" }}>✦</span><span>Monetization</span><span style={{ color: "#FF9F2E" }}>✦</span><span>Bulk orders</span><span style={{ color: "#FF4D5E" }}>✦</span><span>Live tracking</span><span style={{ color: "#FF9F2E" }}>✦</span><span>5,836+ customers</span><span style={{ color: "#FF4D5E" }}>✦</span></div>
<div style={{ display: "flex", alignItems: "center", gap: "48px", padding: "0 24px", whiteSpace: "nowrap" }}><span>YouTube automation</span><span style={{ color: "#FF4D5E" }}>✦</span><span>Watch time</span><span style={{ color: "#FF9F2E" }}>✦</span><span>Subscribers</span><span style={{ color: "#FF4D5E" }}>✦</span><span>Monetization</span><span style={{ color: "#FF9F2E" }}>✦</span><span>Bulk orders</span><span style={{ color: "#FF4D5E" }}>✦</span><span>Live tracking</span><span style={{ color: "#FF9F2E" }}>✦</span><span>5,836+ customers</span><span style={{ color: "#FF4D5E" }}>✦</span></div>
</div>
</div>

{/* center */}
<div style={{ position: "relative", zIndex: "2", boxSizing: "border-box", width: "100%", maxWidth: "1040px", margin: "0 auto", padding: "80px 24px 48px", display: "flex", flexDirection: "column", alignItems: "center", gap: "30px", textAlign: "center" }}>
<img src="/brand/logo-mark.png" alt="" style={{ width: "64px", height: "64px", objectFit: "contain" }} />
<h2 ref={headingRef} style={{ margin: "0", fontFamily: "var(--font-bricolage), sans-serif", fontSize: "clamp(52px, 8vw, 108px)", fontWeight: "800", letterSpacing: "-0.05em", lineHeight: "0.95" }}>Ready to <span style={{ color: "#FF4D5E" }}>begin?</span></h2>
<p style={{ margin: "-8px 0 0", maxWidth: "540px", fontSize: "18px", lineHeight: "1.6", color: "#B3ABA9" }}>Join 5,836+ customers who order, pay and track in Success Studio, the YT Success Studio app.</p>
<div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "14px" }}>
<a href={site.apkUrl} download className="yt-cta-glow yt-magnetic" style={{ display: "inline-flex", alignItems: "center", gap: "12px", minHeight: "58px", padding: "0 26px 0 20px", borderRadius: "16px", background: "#E5112A", color: "#FFFFFF", textDecoration: "none" }}>
<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 15.3a1 1 0 1 1 0-2 1 1 0 0 1 0 2m-11 0a1 1 0 1 1 0-2 1 1 0 0 1 0 2m11.4-6 2-3.5a.4.4 0 0 0-.7-.4l-2 3.5A12.4 12.4 0 0 0 12 7.9c-1.9 0-3.6.4-5.1 1.1L4.8 5.4a.4.4 0 0 0-.7.4l2 3.5C2.7 11.2.3 14.7 0 18.8h24c-.3-4.1-2.7-7.6-6.1-9.5"></path></svg>
<span style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", lineHeight: "1.15" }}><span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.08em", opacity: "0.85" }}>FOR ANDROID</span><span style={{ fontSize: "17px", fontWeight: "800" }}>Download APK</span></span>
</a>
<a href={site.whatsappUrl} target="_blank" rel="noopener noreferrer" className="yt-glass yt-magnetic" style={{ display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "58px", padding: "0 24px", borderRadius: "16px", color: "#F5F1EE", fontSize: "16px", fontWeight: "700", textDecoration: "none" }}>
<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="#25D366"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.18-1.41-.08-.13-.27-.2-.57-.35m-5.42 7.4h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89a11.82 11.82 0 0 0-3.48-8.41z"></path></svg>
Talk to us on WhatsApp
</a>
</div>

<nav aria-label="Pages" style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "10px", marginTop: "10px" }}>
<Link href="/services" className="yt-magnetic" style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", padding: "0 20px", borderRadius: "999px", border: "1px solid rgba(255,255,255,0.1)", background: "#131217", color: "#D9D3D1", fontSize: "14px", fontWeight: "700", textDecoration: "none" }}>Services</Link>
<Link href="/automation" className="yt-magnetic" style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", padding: "0 20px", borderRadius: "999px", border: "1px solid rgba(255,255,255,0.1)", background: "#131217", color: "#D9D3D1", fontSize: "14px", fontWeight: "700", textDecoration: "none" }}>Automation &amp; results</Link>
<Link href="/about" className="yt-magnetic" style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", padding: "0 20px", borderRadius: "999px", border: "1px solid rgba(255,255,255,0.1)", background: "#131217", color: "#D9D3D1", fontSize: "14px", fontWeight: "700", textDecoration: "none" }}>About us</Link>
<Link href="/app" className="yt-magnetic" style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", padding: "0 20px", borderRadius: "999px", border: "1px solid rgba(255,255,255,0.1)", background: "#131217", color: "#D9D3D1", fontSize: "14px", fontWeight: "700", textDecoration: "none" }}>The app &amp; install guide</Link>
<Link href="/contact" className="yt-magnetic" style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", padding: "0 20px", borderRadius: "999px", border: "1px solid rgba(255,255,255,0.1)", background: "#131217", color: "#D9D3D1", fontSize: "14px", fontWeight: "700", textDecoration: "none" }}>Contact &amp; support</Link>
</nav>

<nav aria-label="Legal" style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "center", gap: "6px 18px", fontSize: "13px" }}>
<Link href="/legal/terms" style={{ color: "#A8A0A0", textDecoration: "none" }}>Terms &amp; Conditions</Link>
<Link href="/legal/privacy" style={{ color: "#A8A0A0", textDecoration: "none" }}>Privacy Policy</Link>
<Link href="/legal/refund" style={{ color: "#A8A0A0", textDecoration: "none" }}>Refund &amp; Cancellation</Link>
<Link href="/legal/delivery" style={{ color: "#A8A0A0", textDecoration: "none" }}>Service Delivery</Link>
<Link href="/legal/payments" style={{ color: "#A8A0A0", textDecoration: "none" }}>Payments &amp; Wallet</Link>
<Link href="/legal/channel-monetization" style={{ color: "#A8A0A0", textDecoration: "none" }}>Channel &amp; Monetization</Link>
<Link href="/delete-account" style={{ color: "#A8A0A0", textDecoration: "none" }}>Delete my account</Link>
</nav>

<div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "center", gap: "12px 22px", fontSize: "14px" }}>
<a href={site.mailtoUrl} style={{ color: "#C9C2C0", textDecoration: "none" }}>contact.ytsuccessstudio@gmail.com</a>
<a href={site.whatsappUrl} style={{ color: "#C9C2C0", textDecoration: "none" }}>+92 333 0537972</a>
<span style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "6px 12px", borderRadius: "999px", background: "rgba(46,207,122,0.06)", border: "1px solid rgba(46,207,122,0.22)", color: "#8FD9AE", fontSize: "12px", fontWeight: "700" }}><svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="#2ECF7A"><path d="M12 2l8 3v6c0 5-3.4 9.3-8 11-4.6-1.7-8-6-8-11V5z"></path></svg>Registered with SECP</span>
</div>
</div>

{/* bottom bar */}
<div style={{ position: "relative", zIndex: "3", boxSizing: "border-box", maxWidth: "1200px", margin: "0 auto", padding: "22px 24px 30px", borderTop: "1px solid rgba(255,255,255,0.07)", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "16px", fontSize: "13px", color: "#8E8684" }}>
<span>© {new Date().getFullYear()} {site.legalName} All rights reserved.</span>
<span>Success Studio is the official app of YT Success Studio.</span>
<span>
  Developed by{' '}
  <a
    href={site.developer.url}
    target="_blank"
    rel="noopener noreferrer"
    className="font-bold text-[#C9C2C0] underline decoration-white/25 underline-offset-4 transition-colors hover:text-white hover:decoration-[#FF4D5E]"
  >
    {site.developer.name}
  </a>
</span>
<a href="#top" aria-label="Back to top" onClick={toTop} className="yt-glass yt-up yt-magnetic" style={{ display: "inline-flex", width: "44px", height: "44px", alignItems: "center", justifyContent: "center", borderRadius: "999px", color: "#C9C2C0" }}>
<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 10l7-7 7 7"></path><path d="M12 3v18"></path></svg>
</a>
</div>

<div ref={giantRef} aria-hidden="true" style={{ position: "relative", zIndex: "0", marginTop: "-6px", textAlign: "center", fontFamily: "var(--font-bricolage), sans-serif", fontSize: "15vw", fontWeight: "800", lineHeight: "0.78", letterSpacing: "-0.05em", whiteSpace: "nowrap", color: "transparent", WebkitTextStroke: "1px rgba(255,255,255,0.07)", background: "linear-gradient(180deg, rgba(255,255,255,0.08) 0%, transparent 70%)", WebkitBackgroundClip: "text", backgroundClip: "text", pointerEvents: "none", userSelect: "none" }}>YT SUCCESS</div>
</footer>

  )
}
