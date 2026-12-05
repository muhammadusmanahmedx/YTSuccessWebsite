'use client'

import { Fragment, type CSSProperties } from 'react'
import Link from 'next/link'
import { site } from '@/lib/site'
import ResultsChart, { CustomersChart } from './ResultsChart'
import { useHomeState } from './useHomeState'
import { useAppDemo } from './useAppDemo'

/* eslint-disable @next/next/no-img-element */
function useHomeView() {
  return { ...useHomeState(), ...useAppDemo() }
}

export default function HomeView() {
  const v = useHomeView()
  return (
    <main>




{/* HERO */}
<section style={{ position: "relative", backgroundImage: "linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)", backgroundSize: "72px 72px", backgroundPosition: "center top" }}>
<div style={{ maxWidth: "1200px", margin: "0 auto", padding: "64px 24px 96px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "48px" }}>
<div style={{ flex: "1 1 500px", minWidth: "0", display: "flex", flexDirection: "column", gap: "28px" }}>

<div className="yt-load" style={{ position: "relative", alignSelf: "flex-start", paddingTop: "34px" }}>
<div aria-hidden="true" style={{ position: "absolute", left: "0", top: "-14px", width: "170px", height: "50px", pointerEvents: "none" }}>
<svg width="170" height="50" viewBox="0 0 170 50" fill="none" style={{ position: "absolute", inset: "0" }}><path d="M 160 46 H 120 C 110 46 104 42 104 34 V 32 C 104 24 99 20 91 20 H 46 C 38 20 34 16 34 8 V 0" stroke="rgba(255,255,255,0.09)" strokeWidth="1"></path></svg>
<span className="yt-badge-light yt-badge-trail"></span>
<span className="yt-badge-light"></span>
</div>
<Link href="/app" className="yt-badge" style={{ display: "inline-flex", alignItems: "center", gap: "12px", minHeight: "40px", padding: "0 16px", borderRadius: "999px", border: "1px solid rgba(255,255,255,0.12)", background: "#0B0A0D", color: "#E4DEDC", fontSize: "13px", fontWeight: "600" }}>
<span style={{ position: "relative", display: "inline-flex", width: "8px", height: "8px" }}><span className="yt-ping" style={{ position: "absolute", inset: "0", borderRadius: "999px", background: "#FF9F2E" }}></span><span style={{ position: "relative", width: "8px", height: "8px", borderRadius: "999px", background: "#FF9F2E" }}></span></span>
<span style={{ width: "1px", height: "16px", background: "rgba(255,255,255,0.14)" }}></span>
Success Studio 1.0.25 is out for Android
<svg className="yt-badge-chev" aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#8E8684" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m9 6 6 6-6 6"></path></svg>
</Link>
</div>

<h1 className="yt-load" style={{ "--d": ".08s", margin: "0", fontFamily: "var(--font-bricolage), sans-serif", fontWeight: "800", fontSize: "clamp(34px, 5.6vw, 76px)", lineHeight: "1", letterSpacing: "-0.045em" } as CSSProperties}><span style={{ whiteSpace: "nowrap" }}>YouTube growth,</span><br /><span style={{ color: "#FF4D5E", whiteSpace: "nowrap" }}>built to monetize.</span></h1>
<p className="yt-load" style={{ "--d": ".16s", margin: "0", maxWidth: "540px", fontSize: "18px", lineHeight: "1.65", color: "#B3ABA9" } as CSSProperties}>YT Success Studio runs YouTube automation, watch time, subscriber and monetization services for creators and channel operators. You order, pay and track everything in <strong style={{ color: "#F5F1EE", fontWeight: "700" }}>Success Studio</strong>, our Android app.</p>
<div className="yt-load" style={{ "--d": ".24s", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "14px" } as CSSProperties}>
<a href={site.apkUrl} download className="yt-cta-glow" style={{ display: "inline-flex", alignItems: "center", gap: "12px", minHeight: "58px", padding: "0 26px 0 20px", borderRadius: "16px", background: v.accent, color: "#FFFFFF" }}>
<svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 15.3a1 1 0 1 1 0-2 1 1 0 0 1 0 2m-11 0a1 1 0 1 1 0-2 1 1 0 0 1 0 2m11.4-6 2-3.5a.4.4 0 0 0-.7-.4l-2 3.5A12.4 12.4 0 0 0 12 7.9c-1.9 0-3.6.4-5.1 1.1L4.8 5.4a.4.4 0 0 0-.7.4l2 3.5C2.7 11.2.3 14.7 0 18.8h24c-.3-4.1-2.7-7.6-6.1-9.5"></path></svg>
<span style={{ display: "flex", flexDirection: "column", lineHeight: "1.15" }}><span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.08em", opacity: "0.85" }}>FOR ANDROID</span><span style={{ fontSize: "17px", fontWeight: "800" }}>Download APK</span></span>
</a>
<Link href="/services" className="yt-glass" style={{ display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "58px", padding: "0 24px", borderRadius: "16px", color: "#F5F1EE", fontSize: "16px", fontWeight: "700" }}>
Explore services
<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"></path><path d="m13 6 6 6-6 6"></path></svg>
</Link>
</div>
<div className="yt-load" style={{ "--d": ".32s", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "16px 22px" } as CSSProperties}>
<Link href="/about" style={{ display: "inline-flex", alignItems: "center", gap: "14px", padding: "8px 18px 8px 8px", borderRadius: "999px", background: "rgba(46,207,122,0.06)", border: "1px solid rgba(46,207,122,0.22)" }}>
<svg role="img" aria-label="SECP registration seal" width="56" height="56" viewBox="0 0 100 100">
<defs><path id="yt-seal-main" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0"></path></defs>
<circle cx="50" cy="50" r="48" fill="#0C1712" stroke="rgba(46,207,122,0.55)" strokeWidth="1.5"></circle>
<circle cx="50" cy="50" r="29" fill="none" stroke="rgba(46,207,122,0.35)" strokeWidth="1"></circle>
<g className="yt-seal-ring"><text fill="#7FE0AA" fontFamily="JetBrains Mono, monospace" fontSize="10" letterSpacing="2.4"><textPath href="#yt-seal-main">REGISTERED · SECP · PAKISTAN ·</textPath></text></g>
<path d="M50 32l13 5v10c0 9-5.6 15.6-13 18-7.4-2.4-13-9-13-18V37z" fill="#2ECF7A"></path>
<path d="m44 50 4.5 4.5L57 46" stroke="#0C1712" strokeWidth="3.4" fill="none" strokeLinecap="round" strokeLinejoin="round"></path>
</svg>
<span style={{ display: "flex", flexDirection: "column", gap: "2px" }}><span style={{ fontSize: "14px", fontWeight: "800", color: "#F5F1EE" }}>Registered with SECP</span><span style={{ fontSize: "12px", fontWeight: "600", color: "#8FD9AE" }}>YT Success Studio (Pvt) Ltd.</span></span>
</Link>
<p style={{ margin: "0", fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", color: "#8E8684", letterSpacing: "0.02em" }}>Free · Version 1.0.25 · Google Play listing coming soon</p>
</div>
</div>

<div style={{ flex: "1 1 500px", minWidth: "0", position: "relative", display: "flex", justifyContent: "center" }}>
<img className="yt-par yt-load" src="/brand/app-showcase.png" alt="Success Studio app: home screen with balance, and watch time and monetization order screens" style={{ "--par": "-50px", "--d": ".2s", position: "relative", width: "667px", maxWidth: "640px", height: "433px", borderRadius: "28px" } as CSSProperties} />
</div>
</div>
</section>

{/* PAYMENT STRIP */}
<section aria-label="Payment methods" style={{ borderTop: "1px solid rgba(255,255,255,0.07)", borderBottom: "1px solid rgba(255,255,255,0.07)", background: "#0F0E12" }}>
<div className="yt-reveal" style={{ maxWidth: "1200px", margin: "0 auto", padding: "28px 24px", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "20px 32px" }}>
<span style={{ display: "inline-flex", alignItems: "center", gap: "10px", fontFamily: "var(--font-jetbrains), monospace", fontSize: "13px", fontWeight: "500", letterSpacing: "0.08em", color: "#FF9F2E" }}>
<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M13 2 4 14h7l-1 8 9-12h-7z"></path></svg>
TOP UP WITH WHAT YOU ALREADY USE
</span>
<div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "14px 30px", fontSize: "16px", fontWeight: "700", color: "#E4DEDC" }}>
<span className="yt-lift" style={{ display: "inline-flex", alignItems: "center", gap: "10px" }}><img src="/images/payments/pay-easypaisa.png" alt="" style={{ width: "36px", height: "36px", borderRadius: "10px", background: "#1C1A21", objectFit: "contain" }} />EasyPaisa</span>
<span className="yt-lift" style={{ display: "inline-flex", alignItems: "center", gap: "10px" }}><img src="/images/payments/pay-jazzcash.png" alt="" style={{ width: "36px", height: "36px", borderRadius: "10px", background: "#1C1A21", objectFit: "contain" }} />JazzCash</span>
<span className="yt-lift" style={{ display: "inline-flex", alignItems: "center", gap: "10px" }}><img src="/images/payments/pay-meezan.png" alt="" style={{ width: "36px", height: "36px", borderRadius: "999px", objectFit: "contain" }} />Meezan Bank</span>
<span className="yt-lift" style={{ display: "inline-flex", alignItems: "center", gap: "10px" }}><img src="/images/payments/pay-ubl.png" alt="" style={{ width: "36px", height: "36px", borderRadius: "10px", objectFit: "cover" }} />UBL</span>
<span className="yt-lift" style={{ display: "inline-flex", alignItems: "center", gap: "10px" }}><img src="/images/payments/pay-binance.png" alt="" style={{ width: "36px", height: "36px", borderRadius: "10px", background: "#1C1A21", objectFit: "contain" }} />Binance</span>
</div>
</div>
</section>

{/* SERVICES DECK */}
<section style={{ maxWidth: "1200px", margin: "0 auto", padding: "120px 24px 80px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "56px" }}>
<div className="yt-reveal" style={{ flex: "1 1 420px", minWidth: "0", display: "flex", flexDirection: "column", gap: "22px" }}>
<span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.1em", color: "#FF4D5E" }}>01 — SERVICES</span>
<h2 style={{ margin: "0", fontFamily: "var(--font-bricolage), sans-serif", fontWeight: "700", fontSize: "clamp(34px, 4.2vw, 54px)", lineHeight: "1.04", letterSpacing: "-0.035em" }}>Everything your channel needs, ordered from one app.</h2>
<p style={{ margin: "0", maxWidth: "460px", fontSize: "16px", lineHeight: "1.65", color: "#B3ABA9" }}>Single or bulk orders across many channels, with live delivery tracking. Prices are always current inside Success Studio.</p>
<div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
{v.serviceList.map((s, sIndex) => (<Fragment key={sIndex}>
<button type="button" onClick={s.pick} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", minHeight: "52px", padding: "0 18px", borderRadius: "14px", border: `1px solid ${s.border}`, background: s.bg, color: "#F5F1EE", font: "inherit", fontSize: "15px", fontWeight: "700", cursor: "pointer", textAlign: "left" }}>
<span style={{ display: "inline-flex", alignItems: "center", gap: "12px" }}><span style={{ width: "8px", height: "8px", borderRadius: "999px", background: s.color }}></span>{s.name}</span>
<span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "11px", color: "#8E8684" }}>{s.hint}</span>
</button>
</Fragment>))}
</div>
<Link href="/services" style={{ alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: "8px", fontWeight: "700", color: "#FF4D5E" }}>See every service <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"></path><path d="m13 6 6 6-6 6"></path></svg></Link>
</div>
<div className="yt-deck yt-reveal-late" style={{ flex: "1 1 460px", minWidth: "0", height: "480px" }}>
{v.deck.map((c, cIndex) => (<Fragment key={cIndex}>
<button type="button" onClick={c.pick} aria-label={`Show ${c.name}`} className={`yt-card ${c.backCls}`} style={{ "--pos": c.pos, zIndex: c.z, top: "40px", width: "min(380px, 86%)", boxSizing: "border-box", padding: "30px", border: "1px solid rgba(255,255,255,0.1)", borderTop: `4px solid ${c.color}`, borderRadius: "22px", background: "#16141A", color: "#F5F1EE", font: "inherit", textAlign: "left", display: "flex", flexDirection: "column", gap: "20px", boxShadow: "0 24px 48px -28px rgba(0,0,0,0.9)" } as CSSProperties}>
<span style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
<span style={{ display: "inline-flex", alignItems: "center", gap: "12px" }}>
<span style={{ display: "inline-flex", width: "46px", height: "46px", alignItems: "center", justifyContent: "center", borderRadius: "999px", background: "rgba(255,255,255,0.06)", color: c.color }}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d={c.icon}></path></svg></span>
<span style={{ fontSize: "14px", fontWeight: "700", color: "#A8A0A0" }}>YT Success Studio</span>
</span>
<span style={{ padding: "5px 10px", borderRadius: "999px", background: "rgba(255,255,255,0.06)", fontFamily: "var(--font-jetbrains), monospace", fontSize: "10px", letterSpacing: "0.08em", color: c.color }}>{c.kicker}</span>
</span>
<span style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
<span style={{ fontFamily: "var(--font-bricolage), sans-serif", fontSize: "28px", fontWeight: "700", letterSpacing: "-0.02em" }}>{c.name}</span>
<span style={{ fontSize: "15px", lineHeight: "1.6", color: "#B3ABA9" }}>{c.desc}</span>
</span>
<span style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
<span style={{ padding: "4px 11px", borderRadius: "999px", background: "rgba(255,255,255,0.06)", fontSize: "12px", fontWeight: "600", color: "#C9C2C0" }}>{c.tag1}</span>
<span style={{ padding: "4px 11px", borderRadius: "999px", background: "rgba(255,255,255,0.06)", fontSize: "12px", fontWeight: "600", color: "#C9C2C0" }}>{c.tag2}</span>
</span>
<span style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: "14px", borderTop: "1px solid rgba(255,255,255,0.07)", fontSize: "13px", color: "#8E8684" }}><span>Order in Success Studio</span><span style={{ color: c.color, fontWeight: "800" }}>→</span></span>
</button>
</Fragment>))}
</div>
</section>

{/* HOW IT WORKS */}
<section style={{ maxWidth: "1200px", margin: "0 auto", padding: "80px 24px 110px" }}>
<div className="yt-reveal" style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "24px", marginBottom: "56px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "16px", maxWidth: "640px" }}>
<span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.1em", color: "#FF4D5E" }}>02 — HOW IT WORKS</span>
<h2 style={{ margin: "0", fontFamily: "var(--font-bricolage), sans-serif", fontWeight: "700", fontSize: "clamp(34px, 4.2vw, 54px)", lineHeight: "1.04", letterSpacing: "-0.035em" }}>From download to delivered in four steps.</h2>
</div>
<Link href="/app" className="yt-glass" style={{ display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "48px", padding: "0 20px", borderRadius: "999px", fontSize: "15px", fontWeight: "700" }}>Start with step 1 <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"></path><path d="m13 6 6 6-6 6"></path></svg></Link>
</div>
<div style={{ position: "relative" }}>
<div style={{ position: "absolute", left: "0", right: "0", top: "27px", height: "2px", background: "rgba(255,255,255,0.08)" }}></div>
<div className="yt-line-draw" style={{ position: "absolute", left: "0", right: "0", top: "27px", height: "2px", background: "linear-gradient(90deg, rgba(255,77,94,0.25), #FF4D5E 70%, #FF9F2E)" }}></div>
<ol style={{ position: "relative", listStyle: "none", margin: "0", padding: "0", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(230px, 100%), 1fr))", gap: "24px" }}>
<li className="yt-reveal" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
<span style={{ display: "inline-flex", width: "56px", height: "56px", alignItems: "center", justifyContent: "center", borderRadius: "999px", background: "#131217", border: "1px solid rgba(255,255,255,0.16)", fontFamily: "var(--font-bricolage), sans-serif", fontSize: "20px", fontWeight: "800" }}>01</span>
<h3 style={{ margin: "0", fontSize: "20px", fontWeight: "800" }}>Download the app</h3>
<p style={{ margin: "0", fontSize: "15px", lineHeight: "1.6", color: "#B3ABA9" }}>Install Success Studio from the APK and create your account.</p>
<span style={{ alignSelf: "flex-start", padding: "6px 12px", borderRadius: "999px", background: "#17151B", border: "1px solid rgba(255,255,255,0.08)", fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", color: "#C9C2C0" }}>Android APK · free</span>
</li>
<li className="yt-reveal-late" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
<span style={{ display: "inline-flex", width: "56px", height: "56px", alignItems: "center", justifyContent: "center", borderRadius: "999px", background: "#131217", border: "1px solid rgba(255,255,255,0.16)", fontFamily: "var(--font-bricolage), sans-serif", fontSize: "20px", fontWeight: "800" }}>02</span>
<h3 style={{ margin: "0", fontSize: "20px", fontWeight: "800" }}>Top up your balance</h3>
<p style={{ margin: "0", fontSize: "15px", lineHeight: "1.6", color: "#B3ABA9" }}>Send the amount, upload the screenshot, and our team approves it.</p>
<span style={{ alignSelf: "flex-start", padding: "6px 12px", borderRadius: "999px", background: "#17151B", border: "1px solid rgba(255,255,255,0.08)", fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", color: "#C9C2C0" }}>EasyPaisa · Bank · Binance</span>
</li>
<li className="yt-reveal" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
<span style={{ display: "inline-flex", width: "56px", height: "56px", alignItems: "center", justifyContent: "center", borderRadius: "999px", background: "#131217", border: "1px solid rgba(255,255,255,0.16)", fontFamily: "var(--font-bricolage), sans-serif", fontSize: "20px", fontWeight: "800" }}>03</span>
<h3 style={{ margin: "0", fontSize: "20px", fontWeight: "800" }}>Place your order</h3>
<p style={{ margin: "0", fontSize: "15px", lineHeight: "1.6", color: "#B3ABA9" }}>Paste your channel link, choose a quantity and confirm.</p>
<span style={{ alignSelf: "flex-start", padding: "6px 12px", borderRadius: "999px", background: "#17151B", border: "1px solid rgba(255,255,255,0.08)", fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", color: "#C9C2C0" }}>One channel or many</span>
</li>
<li className="yt-reveal-late" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
<span style={{ display: "inline-flex", width: "56px", height: "56px", alignItems: "center", justifyContent: "center", borderRadius: "999px", background: v.accent, color: "#FFFFFF", fontFamily: "var(--font-bricolage), sans-serif", fontSize: "20px", fontWeight: "800" }}>04</span>
<h3 style={{ margin: "0", fontSize: "20px", fontWeight: "800" }}>Track delivery</h3>
<p style={{ margin: "0", fontSize: "15px", lineHeight: "1.6", color: "#B3ABA9" }}>Follow each channel live, get alerts on updates, and open a ticket anytime.</p>
<span style={{ alignSelf: "flex-start", padding: "6px 12px", borderRadius: "999px", background: "rgba(46,207,122,0.1)", border: "1px solid rgba(46,207,122,0.3)", fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", color: "#2ECF7A" }}>Live status &amp; alerts</span>
</li>
</ol>
</div>
</section>

{/* WHY US: TRUST + LIVE PANELS */}
<section ref={v.trustRef} style={{ borderTop: "1px solid rgba(255,255,255,0.07)", borderBottom: "1px solid rgba(255,255,255,0.07)", background: "#0F0E12" }}>
<div style={{ maxWidth: "1200px", margin: "0 auto", padding: "110px 24px", display: "flex", flexDirection: "column", gap: "40px" }}>
<div className="yt-reveal" style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "24px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "16px", maxWidth: "720px" }}>
<span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.1em", color: "#FF4D5E" }}>03 — WHY SUCCESS STUDIO</span>
<h2 style={{ margin: "0", fontFamily: "var(--font-bricolage), sans-serif", fontWeight: "700", fontSize: "clamp(34px, 4.2vw, 54px)", lineHeight: "1.04", letterSpacing: "-0.035em" }}>Trusted by 5,836+ creators and channel operators.</h2>
<p style={{ margin: "0", maxWidth: "600px", fontSize: "17px", lineHeight: "1.65", color: "#B3ABA9" }}>Real orders, real channels. Here is what we have delivered for our customers, and what their channels went on to earn on YouTube.</p>
</div>
<span style={{ display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "36px", padding: "0 14px", borderRadius: "999px", border: "1px solid rgba(255,255,255,0.12)", background: "#0B0A0D", fontFamily: "var(--font-jetbrains), monospace", fontSize: "11px", letterSpacing: "0.1em", color: "#E4DEDC" }}><span style={{ position: "relative", display: "inline-flex", width: "8px", height: "8px" }}><span className="yt-ping" style={{ position: "absolute", inset: "0", borderRadius: "999px", background: "#2ECF7A" }}></span><span style={{ position: "relative", width: "8px", height: "8px", borderRadius: "999px", background: "#2ECF7A" }}></span></span>LIVE FROM SUCCESS STUDIO</span>
</div>

{/* trust stats */}
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(250px, 100%), 1fr))", gap: "14px" }}>
{v.stats.map((st, stIndex) => (<Fragment key={stIndex}>
<div className="yt-reveal" style={{ boxSizing: "border-box", minHeight: "170px", padding: "26px", borderRadius: "22px", background: "#131217", border: "1px solid rgba(255,255,255,0.08)", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "16px" }}>
<span style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "10px" }}><span style={{ width: "10px", height: "10px", borderRadius: "3px", background: st.color }}></span><span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "10px", letterSpacing: "0.12em", color: st.tagColor }}>{st.tag}</span></span>
<span style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
<span style={{ fontFamily: "var(--font-bricolage), sans-serif", fontSize: "44px", fontWeight: "800", letterSpacing: "-0.03em", lineHeight: "1", fontVariantNumeric: "tabular-nums" }}>{st.value}</span>
<span style={{ fontSize: "14px", lineHeight: "1.45", color: "#B3ABA9" }}>{st.label}</span>
</span>
</div>
</Fragment>))}
</div>

{/* tabs */}
<div role="tablist" aria-label="Live panels" className="yt-reveal" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))", gap: "8px", padding: "6px", borderRadius: "20px", background: "#0B0A0D", border: "1px solid rgba(255,255,255,0.08)" }}>
{v.tabs.map((t, tIndex) => (<Fragment key={tIndex}>
<button type="button" role="tab" aria-selected={t.selected} onClick={t.pick} style={{ position: "relative", overflow: "hidden", display: "flex", alignItems: "center", gap: "12px", minHeight: "56px", padding: "0 18px", border: "0", borderRadius: "14px", background: t.bg, color: t.color, font: "inherit", fontSize: "15px", fontWeight: "800", textAlign: "left", cursor: "pointer" }}>
<span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "11px", color: t.numColor }}>{t.num}</span>{t.title}
{t.active && (<>
<span style={{ position: "absolute", left: "12px", right: "12px", bottom: "0", height: "2px", background: "rgba(255,255,255,0.08)" }}><span className={v.progressCls} style={{ display: "block", height: "2px", background: "#FF4D5E" }}></span></span>
</>)}
</button>
</Fragment>))}
</div>

{/* stage */}
<div className="yt-stage" style={{ boxSizing: "border-box", padding: "24px", borderRadius: "32px", background: "#131217", border: "1px solid rgba(255,255,255,0.08)" }}>

{/* PANEL A: results for customers (peak-chart) */}
{v.showA && (<>
<div className="yt-panel-in" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(360px, 100%), 1fr))", gap: "24px", alignItems: "stretch" }}>
<ResultsChart metric={v.metric} period={v.period} onPeriodChange={v.setPeriod} />
<div style={{ display: "flex", flexDirection: "column", gap: "14px", padding: "8px 6px" }}>
<h3 style={{ margin: "0", fontFamily: "var(--font-bricolage), sans-serif", fontSize: "28px", fontWeight: "700", letterSpacing: "-0.02em" }}>Results for our customers</h3>
<p style={{ margin: "0", fontSize: "15px", lineHeight: "1.65", color: "#B3ABA9" }}>Pick a result to see it on the chart. These are our customers' numbers, not ours.</p>
<div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
{v.metrics.map((m, mIndex) => (<Fragment key={mIndex}>
<button type="button" onClick={m.pick} aria-pressed={m.selected} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "14px", minHeight: "76px", padding: "0 20px", borderRadius: "18px", border: `1px solid ${m.border}`, background: m.bg, color: "#F5F1EE", font: "inherit", textAlign: "left", cursor: "pointer" }}>
<span style={{ display: "flex", flexDirection: "column", gap: "3px" }}><span style={{ fontSize: "16px", fontWeight: "800" }}>{m.label}</span><span style={{ fontSize: "13px", color: "#A8A0A0" }}>{m.sub}</span></span>
<span style={{ fontFamily: "var(--font-bricolage), sans-serif", fontSize: "24px", fontWeight: "700", color: m.valueColor }}>{m.value}</span>
</button>
</Fragment>))}
</div>
<p style={{ margin: "auto 0 0", padding: "14px 16px", borderRadius: "14px", background: "rgba(255,255,255,0.03)", fontSize: "13px", lineHeight: "1.6", color: "#A8A0A0" }}>Channel earnings are what our customers' YouTube channels earned through the YouTube Partner Program. They are not Success Studio revenue.</p>
</div>
</div>
</>)}

{/* PANEL: every channel tracked, live */}
{v.showB && (<>
<div className="yt-panel-in" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(360px, 100%), 1fr))", gap: "24px", alignItems: "center" }}>
<div className="yt-track-card" style={{ boxSizing: "border-box", width: "100%", minWidth: "0", padding: "20px", borderRadius: "26px", background: "#0B0A0D", border: "1px solid rgba(255,255,255,0.06)", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "10px" }}>
<div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "14px", paddingBottom: "4px" }}>
<span style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
<span style={{ display: "inline-flex", alignItems: "center", gap: "8px", fontSize: "12px", color: "#A8A0A0" }}><span style={{ position: "relative", display: "inline-flex", width: "7px", height: "7px" }}><span className="yt-ping" style={{ position: "absolute", inset: "0", borderRadius: "999px", background: "#FF4D5E" }}></span><span style={{ position: "relative", width: "7px", height: "7px", borderRadius: "999px", background: "#FF4D5E" }}></span></span>Live · order YT-10482</span>
<span style={{ fontFamily: "var(--font-bricolage), sans-serif", fontSize: "19px", fontWeight: "700" }}>Bulk order · 4 channels</span>
</span>
<span style={{ position: "relative", flex: "none", width: "60px", height: "60px" }}>
<svg aria-hidden="true" width="60" height="60" viewBox="0 0 64 64"><circle cx="32" cy="32" r="27" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="6"></circle><circle cx="32" cy="32" r="27" fill="none" stroke="#FF4D5E" strokeWidth="6" strokeLinecap="round" pathLength="100" strokeDasharray={`${v.overallPct} 100`} transform="rotate(-90 32 32)" style={{ transition: "stroke-dasharray .9s cubic-bezier(.2,1,.3,1)" }}></circle></svg>
<span style={{ position: "absolute", inset: "0", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "13px", fontWeight: "800" }}>{v.overallPct}%</span>
</span>
</div>
{v.rows.map((r, rIndex) => (<Fragment key={rIndex}>
<div className={r.flash} style={{ padding: "10px 14px", borderRadius: "16px", background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.06)", display: "flex", alignItems: "center", gap: "12px" }}>
<span style={{ flex: "none", width: "34px", height: "34px", borderRadius: "999px", background: r.avatarBg, color: r.avatarColor, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "14px", fontWeight: "800" }}>{r.initial}</span>
<span style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "6px" }}>
<span style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "10px" }}>
<span style={{ minWidth: "0", display: "flex", flexDirection: "column" }}><span style={{ fontWeight: "800", fontSize: "14px" }}>{r.handle}</span><span style={{ fontSize: "12px", color: "#A8A0A0", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{r.svc}</span></span>
<span style={{ flex: "none", padding: "4px 11px", borderRadius: "999px", background: r.bg, color: r.color, fontSize: "11px", fontWeight: "800" }}>{r.status}</span>
</span>
<span style={{ display: "flex", alignItems: "center", gap: "10px" }}><span style={{ flex: "1", height: "5px", borderRadius: "5px", background: "rgba(255,255,255,0.06)", overflow: "hidden" }}><span className="yt-bar" style={{ display: "block", height: "5px", width: r.width, borderRadius: "5px", background: r.color }}></span></span><span style={{ flex: "none", width: "36px", textAlign: "right", fontFamily: "var(--font-jetbrains), monospace", fontSize: "11px", color: "#C9C2C0" }}>{r.width}</span></span>
</span>
</div>
</Fragment>))}
</div>
<div style={{ minWidth: "0", display: "flex", flexDirection: "column", justifyContent: "center", gap: "14px", padding: "8px 6px" }}>
<h3 style={{ margin: "0", fontFamily: "var(--font-bricolage), sans-serif", fontSize: "28px", fontWeight: "700", letterSpacing: "-0.02em" }}>Every channel tracked</h3>
<p style={{ margin: "0", fontSize: "15px", lineHeight: "1.65", color: "#B3ABA9" }}>Order for one channel or fifty. Each channel moves on its own, so you always know exactly where every order stands.</p>
<div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "12px" }}>
<div style={{ padding: "16px 18px", borderRadius: "18px", background: "#0B0A0D", border: "1px solid rgba(255,255,255,0.06)", display: "flex", flexDirection: "column", gap: "2px" }}><span style={{ fontSize: "13px", color: "#A8A0A0" }}>Active orders</span><span style={{ fontFamily: "var(--font-bricolage), sans-serif", fontSize: "34px", fontWeight: "700" }}>{v.activeOrders}</span></div>
<div style={{ padding: "16px 18px", borderRadius: "18px", background: "#0B0A0D", border: "1px solid rgba(255,255,255,0.06)", display: "flex", flexDirection: "column", gap: "2px" }}><span style={{ fontSize: "13px", color: "#A8A0A0" }}>Completed today</span><span style={{ fontFamily: "var(--font-bricolage), sans-serif", fontSize: "34px", fontWeight: "700", color: "#5BE59A" }}>{v.doneToday}</span></div>
</div>
<ul style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "10px" }}>
<li style={{ display: "flex", alignItems: "flex-start", gap: "12px", padding: "12px 14px", borderRadius: "14px", background: "rgba(255,255,255,0.025)" }}><span style={{ flex: "none", width: "28px", height: "28px", borderRadius: "9px", background: "rgba(229,17,42,0.14)", color: "#FF4D5E", display: "flex", alignItems: "center", justifyContent: "center" }}><svg aria-hidden="true" width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6.8 14a1.4 1.4 0 0 0 2.4 0"></path><path d="M2.2 10.2c-.4.5 0 1.1.5 1.1h10.6c.6 0 .9-.6.5-1.1-.9-.9-1.8-1.9-1.8-4.9a4 4 0 0 0-8 0c0 3-1 4-1.8 4.9z"></path></svg></span><span style={{ display: "flex", flexDirection: "column", gap: "2px" }}><span style={{ fontWeight: "800", fontSize: "14px" }}>An alert at every step</span><span style={{ fontSize: "13px", color: "#A8A0A0" }}>Notified the moment a channel changes status.</span></span></li>
<li style={{ display: "flex", alignItems: "flex-start", gap: "12px", padding: "12px 14px", borderRadius: "14px", background: "rgba(255,255,255,0.025)" }}><span style={{ flex: "none", width: "28px", height: "28px", borderRadius: "9px", background: "rgba(46,207,122,0.14)", color: "#5BE59A", display: "flex", alignItems: "center", justifyContent: "center" }}><svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"></path><path d="M3 3v5h5"></path></svg></span><span style={{ display: "flex", flexDirection: "column", gap: "2px" }}><span style={{ fontWeight: "800", fontSize: "14px" }}>Fair, partial refunds</span><span style={{ fontSize: "13px", color: "#A8A0A0" }}>Cancel one channel and only that part returns to your balance.</span></span></li>
</ul>
</div>
</div>
</>)}

{/* PANEL: 5,836+ people in the app */}
{v.showC && (<>
<div className="yt-panel-in" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(360px, 100%), 1fr))", gap: "24px", alignItems: "center" }}>
<CustomersChart />
<div style={{ display: "flex", flexDirection: "column", gap: "14px", padding: "8px 6px" }}>
<h3 style={{ margin: "0", fontFamily: "var(--font-bricolage), sans-serif", fontSize: "28px", fontWeight: "700", letterSpacing: "-0.02em" }}>Real people, right now</h3>
<p style={{ margin: "0", fontSize: "15px", lineHeight: "1.65", color: "#B3ABA9" }}>{v.usersText} creators and operators order, pay and track in Success Studio, with a real team answering them.</p>
<div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "12px" }}>
<div style={{ padding: "16px 18px", borderRadius: "18px", background: "#0B0A0D", border: "1px solid rgba(255,255,255,0.06)", display: "flex", flexDirection: "column", gap: "2px" }}><span style={{ display: "inline-flex", alignItems: "center", gap: "7px", fontSize: "13px", color: "#A8A0A0" }}><span style={{ position: "relative", display: "inline-flex", width: "7px", height: "7px" }}><span className="yt-ping" style={{ position: "absolute", inset: "0", borderRadius: "999px", background: "#2ECF7A" }}></span><span style={{ position: "relative", width: "7px", height: "7px", borderRadius: "999px", background: "#2ECF7A" }}></span></span>Online now</span><span style={{ fontFamily: "var(--font-bricolage), sans-serif", fontSize: "34px", fontWeight: "700", color: "#5BE59A" }}>{v.onlineText}</span></div>
<div style={{ padding: "16px 18px", borderRadius: "18px", background: "#0B0A0D", border: "1px solid rgba(255,255,255,0.06)", display: "flex", flexDirection: "column", gap: "2px" }}><span style={{ fontSize: "13px", color: "#A8A0A0" }}>Support on duty</span><span style={{ fontFamily: "var(--font-bricolage), sans-serif", fontSize: "34px", fontWeight: "700" }}>{v.agents}<span style={{ fontSize: "14px", fontWeight: "600", color: "#A8A0A0" }}> · {v.replyTime} reply</span></span></div>
</div>
<span style={{ marginTop: "4px", fontFamily: "var(--font-jetbrains), monospace", fontSize: "11px", letterSpacing: "0.1em", color: "#8E8684" }}>HAPPENING NOW</span>
{v.feedA && (<>
<div className="yt-feed-in" style={{ display: "flex", alignItems: "center", gap: "12px", padding: "13px 16px", borderRadius: "16px", background: "rgba(46,207,122,0.08)", border: "1px solid rgba(46,207,122,0.22)" }}><span style={{ width: "8px", height: "8px", borderRadius: "999px", background: "#2ECF7A" }}></span><span style={{ flex: "1", fontWeight: "700" }}>{v.feedTop.text}</span><span style={{ fontSize: "12px", color: "#8E9A93" }}>just now</span></div>
</>)}
{v.feedB && (<>
<div className="yt-feed-in" style={{ display: "flex", alignItems: "center", gap: "12px", padding: "13px 16px", borderRadius: "16px", background: "rgba(46,207,122,0.08)", border: "1px solid rgba(46,207,122,0.22)" }}><span style={{ width: "8px", height: "8px", borderRadius: "999px", background: "#2ECF7A" }}></span><span style={{ flex: "1", fontWeight: "700" }}>{v.feedTop.text}</span><span style={{ fontSize: "12px", color: "#8E9A93" }}>just now</span></div>
</>)}
{v.feedRest.slice(0, 2).map((f, fIndex) => (<Fragment key={fIndex}>
<div style={{ display: "flex", alignItems: "center", gap: "12px", padding: "13px 16px", borderRadius: "16px", background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.05)" }}><span style={{ width: "8px", height: "8px", borderRadius: "999px", background: "rgba(255,255,255,0.25)" }}></span><span style={{ flex: "1", color: "#C9C2C0" }}>{f.text}</span><span style={{ fontSize: "12px", color: "#8E8684" }}>{f.ago}</span></div>
</Fragment>))}
</div>
</div>
</>)}


</div>

</div>
</section>

{/* APP */}
<section style={{ padding: "110px 24px" }}>
<div className="yt-reveal" style={{ maxWidth: "1200px", margin: "0 auto", boxSizing: "border-box", borderRadius: "32px", border: "1px solid rgba(255,255,255,0.08)", background: "#131217", overflow: "hidden", display: "flex", flexWrap: "wrap" }}>
<div style={{ flex: "1 1 520px", minWidth: "0", boxSizing: "border-box", padding: "56px", display: "flex", flexDirection: "column", gap: "28px" }}>
<span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.1em", color: "#FF4D5E" }}>04 — THE APP</span>
<h2 style={{ margin: "0", fontFamily: "var(--font-bricolage), sans-serif", fontWeight: "700", fontSize: "clamp(32px, 3.8vw, 48px)", lineHeight: "1.05", letterSpacing: "-0.035em" }}>Meet Success Studio, the YT Success Studio app.</h2>
<p style={{ margin: "0", fontSize: "17px", lineHeight: "1.65", color: "#B3ABA9" }}>Every service we offer lives in one app: order, pay, track and get support without leaving your phone.</p>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(200px, 100%), 1fr))", gap: "12px" }}>
<div className="yt-lift" style={{ padding: "16px", borderRadius: "16px", background: "#0F0E12", border: "1px solid rgba(255,255,255,0.06)", display: "flex", flexDirection: "column", gap: "6px" }}><span style={{ fontWeight: "800" }}>One balance</span><span style={{ fontSize: "14px", color: "#A8A0A0" }}>PKR or USD, with full history</span></div>
<div className="yt-lift" style={{ padding: "16px", borderRadius: "16px", background: "#0F0E12", border: "1px solid rgba(255,255,255,0.06)", display: "flex", flexDirection: "column", gap: "6px" }}><span style={{ fontWeight: "800" }}>Bulk orders</span><span style={{ fontSize: "14px", color: "#A8A0A0" }}>Many channels, one checkout</span></div>
<div className="yt-lift" style={{ padding: "16px", borderRadius: "16px", background: "#0F0E12", border: "1px solid rgba(255,255,255,0.06)", display: "flex", flexDirection: "column", gap: "6px" }}><span style={{ fontWeight: "800" }}>Live tracking</span><span style={{ fontSize: "14px", color: "#A8A0A0" }}>Alerts when status changes</span></div>
<div className="yt-lift" style={{ padding: "16px", borderRadius: "16px", background: "#0F0E12", border: "1px solid rgba(255,255,255,0.06)", display: "flex", flexDirection: "column", gap: "6px" }}><span style={{ fontWeight: "800" }}>Support tickets</span><span style={{ fontSize: "14px", color: "#A8A0A0" }}>With screenshots</span></div>
</div>
<div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "14px" }}>
<a href={site.apkUrl} download className="yt-cta-glow" style={{ display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "56px", padding: "0 26px", borderRadius: "16px", background: v.accent, color: "#FFFFFF", fontSize: "17px", fontWeight: "800" }}>
<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 4v11"></path><path d="m7 10 5 5 5-5"></path><path d="M5 20h14"></path></svg>
Download APK
</a>
<Link href="/app" style={{ fontSize: "15px", fontWeight: "700", color: "#C9C2C0" }}>How to install</Link>
</div>
</div>
<div style={{ flex: "1 1 420px", minWidth: "0", position: "relative", background: "#0F0E12", borderLeft: "1px solid rgba(255,255,255,0.06)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "18px", padding: "40px 24px", boxSizing: "border-box" }}>
<div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "6px" }}>
{v.demoTabs.map((d, dIndex) => (<Fragment key={dIndex}>
<button type="button" onClick={d.pick} style={{ display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "36px", padding: "0 14px", borderRadius: "999px", border: `1px solid ${d.border}`, background: d.bg, color: d.color, font: "inherit", fontSize: "13px", fontWeight: "700", cursor: "pointer" }}><span style={{ width: "7px", height: "7px", borderRadius: "999px", background: d.dot }}></span>{d.label}</button>
</Fragment>))}
</div>
<div ref={v.demoRef} role="img" aria-label="Animated walkthrough of the Success Studio app: adding funds, placing an order and tracking delivery" style={{ position: "relative", width: "300px", height: "600px", boxSizing: "border-box", borderRadius: "46px", border: "8px solid #222027", background: "#0d0808", overflow: "hidden", fontFamily: "var(--font-manrope), sans-serif", color: "#fbf8f5" }}>
<div aria-hidden="true" style={{ position: "absolute", left: "50%", top: "9px", width: "78px", height: "20px", marginLeft: "-39px", borderRadius: "999px", background: "#000000", zIndex: "40" }}></div>

{/* shared app header */}
<div style={{ position: "absolute", left: "0", right: "0", top: "0", height: "78px", boxSizing: "border-box", padding: "36px 10px 0", display: "flex", alignItems: "flex-start", justifyContent: "space-between", background: "rgba(13,8,8,0.92)", borderBottom: "1px solid #302626" }}>
<span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
<svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#f8f8f8" strokeWidth="1.6" strokeLinecap="round"><path d="M8 9h8M8 12h8M8 15h8"></path></svg>
<img src="/brand/app-icon.png" alt="" style={{ width: "28px", height: "28px", borderRadius: "8px" }} />
<span style={{ fontFamily: "var(--font-sora), sans-serif", fontSize: "14px", fontWeight: "700" }}>Success Studio</span>
</span>
<span style={{ position: "relative", display: "inline-flex", width: "30px", height: "30px", alignItems: "center", justifyContent: "center" }}><svg aria-hidden="true" width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="#F8F8F8" strokeWidth="1.33" strokeLinecap="round" strokeLinejoin="round"><path d="M6.845 14C6.962 14.203 7.131 14.371 7.333 14.488C7.536 14.605 7.766 14.667 8 14.667C8.234 14.667 8.464 14.605 8.667 14.488C8.869 14.371 9.038 14.203 9.155 14"></path><path d="M2.175 10.217C2.088 10.313 2.03 10.432 2.009 10.559C1.988 10.687 2.005 10.817 2.057 10.936C2.109 11.054 2.195 11.154 2.303 11.225C2.411 11.296 2.537 11.333 2.667 11.333H13.333C13.463 11.333 13.589 11.296 13.697 11.225C13.806 11.155 13.891 11.055 13.943 10.936C13.996 10.818 14.012 10.687 13.992 10.56C13.971 10.432 13.914 10.314 13.827 10.218C12.94 9.304 12 8.333 12 5.333C12 4.272 11.579 3.255 10.828 2.505C10.078 1.755 9.061 1.333 8 1.333C6.939 1.333 5.922 1.755 5.172 2.505C4.421 3.255 4 4.272 4 5.333C4 8.333 3.059 9.304 2.175 10.217Z"></path></svg>{v.bellDot && (<><span style={{ position: "absolute", top: "5px", right: "6px", width: "7px", height: "7px", borderRadius: "4px", background: "#f51d31" }}></span></>)}</span>
</div>

{/* HOME SCREEN */}
{v.sHome && (<>
<div style={{ position: "absolute", left: "0", right: "0", top: "78px", bottom: "54px" }}>
<span style={{ position: "absolute", left: "14px", top: "16px", fontFamily: "var(--font-sora), sans-serif", fontSize: "16px", fontWeight: "700", letterSpacing: "-0.3px" }}>Hey, Ahmed</span>
<span style={{ position: "absolute", right: "14px", top: "10px", display: "flex", gap: "2px", padding: "3px", borderRadius: "11px", border: "1px solid #231e1e", background: "#110c0c" }}><span style={{ minWidth: "38px", height: "26px", borderRadius: "8px", background: "#f51d31", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "11px", fontWeight: "600" }}>PKR</span><span style={{ minWidth: "38px", height: "26px", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "11px", fontWeight: "600", color: "#9b8f8d" }}>USD</span></span>
<div style={{ position: "absolute", left: "14px", right: "14px", top: "54px", height: "112px", boxSizing: "border-box", padding: "16px 18px", borderRadius: "18px", background: "linear-gradient(135deg, #f51d31, #ff5a63)", display: "flex", flexDirection: "column", justifyContent: "space-between", transform: `scale(${v.pWallet})`, transition: "transform .15s ease" }}>
<span style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}><span style={{ display: "flex", flexDirection: "column", gap: "3px" }}><span style={{ fontSize: "11px", fontWeight: "500", color: "rgba(252,252,252,0.82)" }}>Available balance</span><span style={{ fontFamily: "var(--font-sora), sans-serif", fontSize: "24px", fontWeight: "700" }}>{v.balanceText}</span><span style={{ fontSize: "10px", fontWeight: "500", color: "rgba(252,252,252,0.78)" }}>$1 = Rs 280 · live rate</span></span><svg aria-hidden="true" width="34" height="34" viewBox="0 0 20 20" fill="none" stroke="#FCFCFC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15.833 5.833V3.333C15.833 2.873 15.46 2.5 15 2.5H4.167C3.246 2.5 2.5 3.246 2.5 4.167C2.5 5.087 3.246 5.833 4.167 5.833H16.667C17.127 5.833 17.5 6.206 17.5 6.667V10M17.5 10H15C14.08 10 13.333 10.746 13.333 11.667C13.333 12.587 14.08 13.333 15 13.333H17.5C17.96 13.333 18.333 12.96 18.333 12.5V10.833C18.333 10.373 17.96 10 17.5 10Z"></path><path d="M2.5 4.167V15.833C2.5 16.754 3.246 17.5 4.167 17.5H16.667C17.127 17.5 17.5 17.127 17.5 16.667V13.333"></path></svg></span>
<span style={{ fontSize: "12px", fontWeight: "600" }}>Manage wallet →</span>
</div>
<div style={{ position: "absolute", left: "14px", right: "14px", top: "178px", height: "48px", boxSizing: "border-box", padding: "0 12px", display: "flex", alignItems: "center", justifyContent: "space-between", borderRadius: "14px", border: "1px solid #231e1e", background: "#110c0c" }}><span style={{ display: "flex", alignItems: "center", gap: "9px" }}><span style={{ width: "28px", height: "28px", borderRadius: "9px", background: "rgba(245,32,39,0.12)", display: "flex", alignItems: "center", justifyContent: "center" }}><svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="#F52027" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M10.667 4.667H14.667V8.667"></path><path d="M14.667 4.667L9 10.333L5.667 7L1.333 11.333"></path></svg></span><span style={{ fontSize: "13px", fontWeight: "600" }}>Active orders</span></span><span style={{ fontFamily: "var(--font-sora), sans-serif", fontSize: "16px", fontWeight: "700", color: "#f51d31" }}>0</span></div>
<span style={{ position: "absolute", left: "14px", top: "240px", fontFamily: "var(--font-sora), sans-serif", fontSize: "14px", fontWeight: "600" }}>Services</span>
<div style={{ position: "absolute", left: "14px", right: "14px", top: "266px", display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "10px" }}>
<div style={{ boxSizing: "border-box", height: "86px", padding: "12px", borderRadius: "16px", border: "1px solid #231e1e", background: "#110c0c", display: "flex", flexDirection: "column", gap: "6px", transform: `scale(${v.pWatch})`, transition: "transform .15s ease" }}><span style={{ width: "30px", height: "30px", borderRadius: "10px", background: "rgba(245,32,39,0.12)", display: "flex", alignItems: "center", justifyContent: "center" }}><svg aria-hidden="true" width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="#F51D31" strokeWidth="1.67"><circle cx="10" cy="10" r="8.333"></circle><path d="M7.5 7.5v5l5.4-2.5z" strokeLinejoin="round"></path></svg></span><span style={{ fontSize: "13px", fontWeight: "600" }}>Watch time</span><span style={{ fontSize: "10px", color: "#9b8f8d", marginTop: "-4px" }}>Boost hours</span></div>
<div style={{ boxSizing: "border-box", height: "86px", padding: "12px", borderRadius: "16px", border: "1px solid #231e1e", background: "#110c0c", display: "flex", flexDirection: "column", gap: "6px" }}><span style={{ width: "30px", height: "30px", borderRadius: "10px", background: "rgba(245,32,39,0.12)", display: "flex", alignItems: "center", justifyContent: "center" }}><svg aria-hidden="true" width="16" height="16" viewBox="0 0 12 12" fill="none" stroke="#F51D31" strokeWidth="1.1" strokeLinecap="round"><path d="M8.5 10.5v-1a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v1"></path><circle cx="4.5" cy="3.5" r="2"></circle><path d="M11.5 10.5v-1a2 2 0 0 0-1.5-1.95M8 1.55a2 2 0 0 1 0 3.9"></path></svg></span><span style={{ fontSize: "13px", fontWeight: "600" }}>Subscribers</span><span style={{ fontSize: "10px", color: "#9b8f8d", marginTop: "-4px" }}>Grow your channel</span></div>
<div style={{ boxSizing: "border-box", height: "86px", padding: "12px", borderRadius: "16px", border: "1px solid #231e1e", background: "#110c0c", display: "flex", flexDirection: "column", gap: "6px" }}><span style={{ width: "30px", height: "30px", borderRadius: "10px", background: "rgba(245,32,39,0.12)", display: "flex", alignItems: "center", justifyContent: "center" }}><svg aria-hidden="true" width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="#F51D31" strokeWidth="1.67" strokeLinecap="round"><circle cx="10" cy="10" r="7.5"></circle><path d="M10 5.5v9M12.25 7.75c0-.83-.92-1.5-2.25-1.5s-2.25.67-2.25 1.5.92 1.5 2.25 1.5 2.25.67 2.25 1.5-.92 1.5-2.25 1.5-2.25-.67-2.25-1.5"></path></svg></span><span style={{ fontSize: "13px", fontWeight: "600" }}>Monetization</span><span style={{ fontSize: "10px", color: "#9b8f8d", marginTop: "-4px" }}>Unlock revenue</span></div>
<div style={{ boxSizing: "border-box", height: "86px", padding: "12px", borderRadius: "16px", border: "1px solid #231e1e", background: "#110c0c", display: "flex", flexDirection: "column", gap: "6px" }}><span style={{ width: "30px", height: "30px", borderRadius: "10px", background: "rgba(245,32,39,0.12)", display: "flex", alignItems: "center", justifyContent: "center" }}><svg aria-hidden="true" width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="#F51D31" strokeWidth="1.67" strokeLinecap="round"><path d="M2.5 7.083c0-.92.746-1.666 1.667-1.666h11.666c.92 0 1.667.746 1.667 1.666v1.25a1.667 1.667 0 0 0 0 3.334v1.25c0 .92-.746 1.666-1.667 1.666H4.167c-.92 0-1.667-.746-1.667-1.666v-1.25a1.667 1.667 0 0 0 0-3.334z"></path><path d="M8.333 5.417v1.25M8.333 9.167v1.666M8.333 13.333v1.25"></path></svg></span><span style={{ fontSize: "13px", fontWeight: "600" }}>Tickets</span><span style={{ fontSize: "10px", color: "#9b8f8d", marginTop: "-4px" }}>Get support</span></div>
</div>
</div>
</>)}

{/* ORDERS SCREEN */}
{v.sOrders && (<>
<div className="yt-panel-in" style={{ position: "absolute", left: "0", right: "0", top: "78px", bottom: "54px" }}>
<span style={{ position: "absolute", left: "14px", top: "14px", fontFamily: "var(--font-sora), sans-serif", fontSize: "17px", fontWeight: "700" }}>Orders</span>
<div style={{ position: "absolute", left: "14px", top: "48px", display: "flex", gap: "6px", fontSize: "11px", fontWeight: "600" }}>
<span style={{ height: "28px", padding: "0 12px", borderRadius: "999px", background: "#f51d31", display: "flex", alignItems: "center" }}>All</span>
<span style={{ height: "28px", padding: "0 12px", borderRadius: "999px", border: "1px solid #231e1e", background: "#110c0c", color: "#9b8f8d", display: "flex", alignItems: "center" }}>Pending</span>
<span style={{ height: "28px", padding: "0 12px", borderRadius: "999px", border: "1px solid #231e1e", background: "#110c0c", color: "#9b8f8d", display: "flex", alignItems: "center" }}>In progress</span>
<span style={{ height: "28px", padding: "0 12px", borderRadius: "999px", border: "1px solid #231e1e", background: "#110c0c", color: "#9b8f8d", display: "flex", alignItems: "center" }}>Done</span>
</div>
<div style={{ position: "absolute", left: "14px", right: "14px", top: "90px", boxSizing: "border-box", borderRadius: "16px", border: "1px solid #231e1e", background: "#170f10", overflow: "hidden", display: "flex" }}>
<span style={{ flex: "none", width: "3px", background: v.stColor, transition: "background-color .4s ease" }}></span>
<div style={{ flex: "1", padding: "12px", display: "flex", flexDirection: "column", gap: "9px" }}>
<div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "6px" }}><span style={{ display: "flex", alignItems: "center", gap: "6px" }}><span style={{ fontFamily: "var(--font-sora), sans-serif", fontSize: "12px", fontWeight: "700" }}>YT-10482</span><span style={{ padding: "2px 7px", borderRadius: "999px", background: "rgba(255,255,255,0.06)", fontSize: "9px", fontWeight: "700", color: "#a49494" }}>Single</span></span><span style={{ display: "inline-flex", alignItems: "center", gap: "4px", padding: "3px 8px", borderRadius: "999px", background: v.stBg, color: v.stColor, fontSize: "10px", fontWeight: "700" }}><span style={{ width: "6px", height: "6px", borderRadius: "999px", background: v.stColor }}></span>{v.stLabel}</span></div>
<div style={{ display: "flex", flexDirection: "column", gap: "2px" }}><span style={{ fontSize: "13px", fontWeight: "600" }}>Watch time · 1,000 hours</span><span style={{ fontSize: "11px", color: "#a49494" }}>youtube.com/@yourchannel</span></div>
<div style={{ display: "flex", flexDirection: "column", gap: "5px" }}><span style={{ display: "flex", justifyContent: "space-between", fontSize: "10px" }}><span style={{ color: "#a49494" }}>{v.progLabel}</span><span style={{ fontWeight: "700" }}>{v.progPct}</span></span><span style={{ height: "6px", borderRadius: "999px", background: "rgba(255,255,255,0.08)", overflow: "hidden" }}><span className="yt-fill" style={{ display: "block", height: "6px", width: v.progPct, borderRadius: "999px", background: v.progColor }}></span></span></div>
<span style={{ fontSize: "10px", color: "#a49494" }}>Placed just now</span>
</div>
</div>
<div style={{ position: "absolute", left: "14px", right: "14px", top: "262px", boxSizing: "border-box", borderRadius: "16px", border: "1px solid #231e1e", background: "#170f10", overflow: "hidden", display: "flex", opacity: "0.75" }}>
<span style={{ flex: "none", width: "3px", background: "#2ecf7a" }}></span>
<div style={{ flex: "1", padding: "12px", display: "flex", flexDirection: "column", gap: "6px" }}><div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}><span style={{ fontFamily: "var(--font-sora), sans-serif", fontSize: "12px", fontWeight: "700" }}>YT-10391</span><span style={{ padding: "3px 8px", borderRadius: "999px", background: "rgba(46,207,122,0.12)", color: "#2ecf7a", fontSize: "10px", fontWeight: "700" }}>Completed</span></div><span style={{ fontSize: "13px", fontWeight: "600" }}>Subscribers · 500</span><span style={{ fontSize: "10px", color: "#a49494" }}>Placed 12 days ago</span></div>
</div>
</div>
</>)}

{/* tab bar */}
<div style={{ position: "absolute", left: "0", right: "0", bottom: "0", height: "54px", display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", background: "rgba(23,15,16,0.98)", borderTop: "1px solid #302626", fontSize: "10px", fontWeight: "500" }}>
<span style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "2px", color: v.tabHome }}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12.5 17.5v-6.667a.833.833 0 0 0-.833-.833H8.333a.833.833 0 0 0-.833.833V17.5"></path><path d="M2.5 8.333a1.667 1.667 0 0 1 .591-1.273l5.833-5a1.667 1.667 0 0 1 2.152 0l5.833 5a1.667 1.667 0 0 1 .591 1.273v7.5a1.667 1.667 0 0 1-1.667 1.667H4.167A1.667 1.667 0 0 1 2.5 15.833z"></path></svg>Home</span>
<span style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "2px", color: v.tabOrders }}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.67" strokeLinecap="round" strokeLinejoin="round"><path d="M9.167 18.108a1.667 1.667 0 0 0 1.666 0l5.834-3.333a1.667 1.667 0 0 0 .833-1.442V6.667a1.667 1.667 0 0 0-.833-1.442L10.833 1.892a1.667 1.667 0 0 0-1.666 0L3.333 5.225A1.667 1.667 0 0 0 2.5 6.667v6.666a1.667 1.667 0 0 0 .833 1.442z"></path><path d="M10 18.333V10M2.742 5.833 10 10l7.258-4.167M6.25 3.558l7.5 4.292"></path></svg>Orders</span>
<span style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "2px", color: "#a49494" }}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M2.5 7.083c0-.92.746-1.666 1.667-1.666h11.666c.92 0 1.667.746 1.667 1.666v1.25a1.667 1.667 0 0 0 0 3.334v1.25c0 .92-.746 1.666-1.667 1.666H4.167c-.92 0-1.667-.746-1.667-1.666v-1.25a1.667 1.667 0 0 0 0-3.334z"></path></svg>Tickets</span>
<span style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "2px", color: "#a49494" }}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.67" strokeLinecap="round" strokeLinejoin="round"><path d="M15.833 5.833V3.333C15.833 2.873 15.46 2.5 15 2.5H4.167C3.246 2.5 2.5 3.246 2.5 4.167C2.5 5.087 3.246 5.833 4.167 5.833H16.667C17.127 5.833 17.5 6.206 17.5 6.667V10M17.5 10H15C14.08 10 13.333 10.746 13.333 11.667C13.333 12.587 14.08 13.333 15 13.333H17.5C17.96 13.333 18.333 12.96 18.333 12.5V10.833C18.333 10.373 17.96 10 17.5 10Z"></path><path d="M2.5 4.167V15.833C2.5 16.754 3.246 17.5 4.167 17.5H16.667C17.127 17.5 17.5 17.127 17.5 16.667V13.333"></path></svg>Wallet</span>
</div>

{/* TOP-UP SHEET */}
{v.sTopup && (<>
<div className="yt-fade-in" style={{ position: "absolute", inset: "0", zIndex: "10", background: "rgba(0,0,0,0.6)" }}></div>
<div className="yt-sheet-up" style={{ position: "absolute", zIndex: "11", left: "0", right: "0", top: "70px", bottom: "0", boxSizing: "border-box", borderRadius: "22px 22px 0 0", border: "1px solid #231e1e", background: "#1a1414" }}>
<span style={{ position: "absolute", left: "50%", top: "8px", width: "36px", height: "4px", marginLeft: "-18px", borderRadius: "999px", background: "#231e1e" }}></span>
<span style={{ position: "absolute", left: "16px", top: "18px", fontFamily: "var(--font-sora), sans-serif", fontSize: "16px", fontWeight: "700" }}>{v.tuTitle}</span>
<span style={{ position: "absolute", left: "16px", top: "42px", fontSize: "11px", color: "#9b8f8d" }}>{v.tuHint}</span>
<span style={{ position: "absolute", right: "14px", top: "16px", width: "30px", height: "30px", borderRadius: "12px", border: "1px solid #231e1e", background: "#060404", display: "flex", alignItems: "center", justifyContent: "center" }}><svg aria-hidden="true" width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="#fbf8f5" strokeWidth="1.6" strokeLinecap="round"><path d="M4 4l8 8M12 4l-8 8"></path></svg></span>

{v.tuStep1 && (<>
<div style={{ position: "absolute", left: "14px", right: "14px", top: "70px", display: "grid", gridTemplateColumns: "repeat(5, minmax(0, 1fr))", gap: "5px" }}>
<span style={{ height: "32px", borderRadius: "12px", border: "1px solid #231e1e", background: "#060404", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "10px", fontWeight: "600", color: "#9b8f8d" }}>Rs 500</span>
<span style={{ height: "32px", borderRadius: "12px", border: "1px solid #231e1e", background: "#060404", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "10px", fontWeight: "600", color: "#9b8f8d" }}>Rs 1,000</span>
<span style={{ height: "32px", borderRadius: "12px", border: "1px solid #231e1e", background: "#060404", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "10px", fontWeight: "600", color: "#9b8f8d" }}>Rs 2,500</span>
<span style={{ height: "32px", borderRadius: "12px", border: `1px solid ${v.p5kBorder}`, background: v.p5kBg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "10px", fontWeight: "600", color: v.p5kColor, transform: `scale(${v.p5k})`, transition: "transform .15s ease" }}>Rs 5,000</span>
<span style={{ height: "32px", borderRadius: "12px", border: "1px solid #231e1e", background: "#060404", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "10px", fontWeight: "600", color: "#9b8f8d" }}>Others</span>
</div>
<span style={{ position: "absolute", left: "14px", right: "14px", top: "112px", height: "44px", boxSizing: "border-box", padding: "0 13px", borderRadius: "16px", border: "1px solid #231e1e", background: "#060404", display: "flex", alignItems: "center", gap: "8px" }}><span style={{ fontSize: "14px", color: "#9b8f8d" }}>Rs</span><span style={{ fontSize: "16px", fontWeight: "600", color: v.amtColor }}>{v.amtText}</span></span>
<span style={{ position: "absolute", left: "16px", top: "162px", fontSize: "11px", color: "#9b8f8d" }}>Minimum top-up Rs 500</span>
<span style={{ position: "absolute", left: "16px", top: "184px", fontSize: "11px", fontWeight: "500", color: "#9b8f8d" }}>Pay via</span>
<div style={{ position: "absolute", left: "14px", right: "14px", top: "204px", display: "flex", flexDirection: "column", gap: "6px" }}>
<span style={{ height: "40px", boxSizing: "border-box", padding: "0 12px", borderRadius: "14px", border: `1px solid ${v.mBorder}`, background: v.mBg, display: "flex", alignItems: "center", gap: "10px", transform: `scale(${v.pEasy})`, transition: "transform .15s ease" }}><span style={{ width: "28px", height: "28px", borderRadius: "10px", background: "#1a1414", display: "flex", alignItems: "center", justifyContent: "center" }}><img src="/images/payments/pay-easypaisa.png" alt="" style={{ width: "20px", height: "20px", objectFit: "contain" }} /></span><span style={{ flex: "1", fontSize: "13px", fontWeight: "600" }}>EasyPaisa</span><span style={{ width: "14px", height: "14px", borderRadius: "999px", border: `2px solid ${v.radioBorder}`, background: v.radioBg }}></span></span>
<span style={{ height: "40px", boxSizing: "border-box", padding: "0 12px", borderRadius: "14px", border: "1px solid #231e1e", background: "#060404", display: "flex", alignItems: "center", gap: "10px" }}><span style={{ width: "28px", height: "28px", borderRadius: "10px", background: "#1a1414", display: "flex", alignItems: "center", justifyContent: "center" }}><img src="/images/payments/pay-jazzcash.png" alt="" style={{ width: "20px", height: "20px", objectFit: "contain" }} /></span><span style={{ flex: "1", fontSize: "13px", fontWeight: "600" }}>JazzCash</span><span style={{ width: "14px", height: "14px", borderRadius: "999px", border: "2px solid #3a3232" }}></span></span>
<span style={{ height: "40px", boxSizing: "border-box", padding: "0 12px", borderRadius: "14px", border: "1px solid #231e1e", background: "#060404", display: "flex", alignItems: "center", gap: "10px" }}><span style={{ width: "28px", height: "28px", borderRadius: "10px", background: "#1a1414", display: "flex", alignItems: "center", justifyContent: "center" }}><img src="/images/payments/pay-meezan.png" alt="" style={{ width: "20px", height: "20px", objectFit: "contain" }} /></span><span style={{ flex: "1", fontSize: "13px", fontWeight: "600" }}>Meezan Bank</span><span style={{ width: "14px", height: "14px", borderRadius: "999px", border: "2px solid #3a3232" }}></span></span>
<span style={{ height: "40px", boxSizing: "border-box", padding: "0 12px", borderRadius: "14px", border: "1px solid #231e1e", background: "#060404", display: "flex", alignItems: "center", gap: "10px" }}><span style={{ width: "28px", height: "28px", borderRadius: "10px", background: "#1a1414", display: "flex", alignItems: "center", justifyContent: "center" }}><img src="/images/payments/pay-ubl.png" alt="" style={{ width: "20px", height: "20px", objectFit: "cover", borderRadius: "5px" }} /></span><span style={{ flex: "1", fontSize: "13px", fontWeight: "600" }}>UBL</span><span style={{ width: "14px", height: "14px", borderRadius: "999px", border: "2px solid #3a3232" }}></span></span>
<span style={{ height: "40px", boxSizing: "border-box", padding: "0 12px", borderRadius: "14px", border: "1px solid #231e1e", background: "#060404", display: "flex", alignItems: "center", gap: "10px" }}><span style={{ width: "28px", height: "28px", borderRadius: "10px", background: "#1a1414", display: "flex", alignItems: "center", justifyContent: "center" }}><img src="/images/payments/pay-binance.png" alt="" style={{ width: "20px", height: "20px", objectFit: "contain" }} /></span><span style={{ flex: "1", fontSize: "13px", fontWeight: "600" }}>Binance</span><span style={{ width: "14px", height: "14px", borderRadius: "999px", border: "2px solid #3a3232" }}></span></span>
</div>
</>)}

{v.tuStep2 && (<>
<div className="yt-panel-in" style={{ position: "absolute", left: "14px", right: "14px", top: "70px", display: "flex", flexDirection: "column", gap: "12px" }}>
<div style={{ padding: "14px", borderRadius: "18px", border: "1px solid #231e1e", background: "#060404", display: "flex", flexDirection: "column", alignItems: "center", gap: "2px" }}><span style={{ fontSize: "11px", color: "#9b8f8d" }}>Send exactly</span><span style={{ fontFamily: "var(--font-sora), sans-serif", fontSize: "24px", fontWeight: "700" }}>Rs 5,000</span><span style={{ fontSize: "12px", fontWeight: "500", color: "#9b8f8d" }}>via EasyPaisa</span></div>
<div style={{ borderRadius: "18px", border: "1px solid #231e1e", background: "#060404", overflow: "hidden" }}>
<div style={{ height: "52px", boxSizing: "border-box", padding: "0 12px", display: "flex", alignItems: "center", gap: "10px", borderBottom: "1px solid #231e1e" }}><span style={{ flex: "1", display: "flex", flexDirection: "column" }}><span style={{ fontSize: "10px", color: "#9b8f8d" }}>Account title</span><span style={{ fontSize: "13px", fontWeight: "600" }}>YT Success Studio</span></span><span style={{ padding: "6px 10px", borderRadius: "11px", border: "1px solid #231e1e", background: "#1a1414", fontSize: "11px", fontWeight: "600" }}>Copy</span></div>
<div style={{ height: "52px", boxSizing: "border-box", padding: "0 12px", display: "flex", alignItems: "center", gap: "10px" }}><span style={{ flex: "1", display: "flex", flexDirection: "column" }}><span style={{ fontSize: "10px", color: "#9b8f8d" }}>Account number</span><span style={{ fontSize: "13px", fontWeight: "600" }}>03•• ••• ••••</span></span><span style={{ padding: "6px 10px", borderRadius: "11px", border: `1px solid ${v.copyBorder}`, background: v.copyBg, color: v.copyColor, fontSize: "11px", fontWeight: "600", transform: `scale(${v.pCopy})`, transition: "transform .15s ease" }}>{v.copyText}</span></div>
</div>
<span style={{ fontSize: "11px", lineHeight: "1.5", color: "#9b8f8d" }}>Send the exact amount from your EasyPaisa account, then upload the screenshot.</span>
</div>
</>)}

{v.tuStep3 && (<>
<div className="yt-panel-in" style={{ position: "absolute", left: "14px", right: "14px", top: "70px", display: "flex", flexDirection: "column", gap: "12px" }}>
<span style={{ fontSize: "12px", lineHeight: "1.55", color: "#9b8f8d" }}>Upload a clear screenshot of your EasyPaisa payment. The system will review and credit your wallet.</span>
{v.noProof && (<><div style={{ height: "118px", borderRadius: "18px", border: "1px dashed #3a3232", background: "#060404", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "6px", transform: `scale(${v.pUpload})`, transition: "transform .15s ease" }}><span style={{ width: "38px", height: "38px", borderRadius: "12px", background: "rgba(245,32,39,0.12)", display: "flex", alignItems: "center", justifyContent: "center" }}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f52027" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"></rect><circle cx="9" cy="9" r="2"></circle><path d="m21 15-5-5L5 21"></path></svg></span><span style={{ fontSize: "13px", fontWeight: "600" }}>Upload screenshot</span><span style={{ fontSize: "10px", color: "#9b8f8d" }}>PNG or JPG from your gallery</span></div></>)}
{v.hasProof && (<><div className="yt-pop" style={{ height: "52px", boxSizing: "border-box", padding: "0 12px", borderRadius: "16px", border: "1px solid #231e1e", background: "#060404", display: "flex", alignItems: "center", gap: "10px" }}><span style={{ width: "30px", height: "30px", borderRadius: "10px", background: "rgba(245,32,39,0.12)", display: "flex", alignItems: "center", justifyContent: "center" }}><svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#f52027" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"></rect><circle cx="9" cy="9" r="2"></circle><path d="m21 15-5-5L5 21"></path></svg></span><span style={{ flex: "1", fontSize: "12px", fontWeight: "600" }}>payment-proof.jpg</span><span style={{ fontSize: "10px", color: "#9b8f8d" }}>Tap to view</span></div></>)}
<span style={{ height: "40px", borderRadius: "14px", border: "1px solid #231e1e", background: "#110c0c", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "12px", fontWeight: "600" }}>{v.galleryText}</span>
</div>
</>)}

<span style={{ position: "absolute", left: "14px", right: "14px", bottom: "24px", height: "46px", borderRadius: "14px", background: "linear-gradient(135deg, #f52027, #c20011)", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", fontSize: "14px", fontWeight: "700", transform: `scale(${v.pCta})`, transition: "transform .15s ease" }}>{v.ctaBusy && (<><svg className="yt-spinner" aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="rgba(255,255,255,0.25)" strokeWidth="3"></circle><path d="M21 12a9 9 0 0 0-9-9" stroke="#ffffff" strokeWidth="3" strokeLinecap="round"></path></svg></>)}{v.tuCta}</span>
</div>
</>)}

{/* PLACE ORDER SHEET */}
{v.sOrder && (<>
<div className="yt-fade-in" style={{ position: "absolute", inset: "0", zIndex: "10", background: "rgba(0,0,0,0.6)" }}></div>
<div className="yt-sheet-up" style={{ position: "absolute", zIndex: "11", left: "0", right: "0", top: "70px", bottom: "0", boxSizing: "border-box", borderRadius: "22px 22px 0 0", border: "1px solid #231e1e", background: "#1a1414" }}>
<span style={{ position: "absolute", left: "50%", top: "8px", width: "36px", height: "4px", marginLeft: "-18px", borderRadius: "999px", background: "#231e1e" }}></span>
{v.orderForm && (<>
<span style={{ position: "absolute", left: "16px", top: "20px", fontFamily: "var(--font-sora), sans-serif", fontSize: "16px", fontWeight: "700" }}>Place an order</span>
<span style={{ position: "absolute", right: "14px", top: "16px", width: "30px", height: "30px", borderRadius: "12px", border: "1px solid #231e1e", background: "#060404", display: "flex", alignItems: "center", justifyContent: "center" }}><svg aria-hidden="true" width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="#fbf8f5" strokeWidth="1.6" strokeLinecap="round"><path d="M4 4l8 8M12 4l-8 8"></path></svg></span>
<div style={{ position: "absolute", left: "14px", right: "14px", top: "56px", height: "36px", boxSizing: "border-box", padding: "3px", borderRadius: "12px", background: "#201819", display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "3px", fontSize: "12px", fontWeight: "600" }}><span style={{ borderRadius: "9px", background: "#0d0808", display: "flex", alignItems: "center", justifyContent: "center" }}>Single</span><span style={{ display: "flex", alignItems: "center", justifyContent: "center", color: "#9b8f8d" }}>Bulk</span></div>
<span style={{ position: "absolute", left: "16px", top: "104px", fontSize: "11px", fontWeight: "500", color: "#9b8f8d" }}>Service</span>
<span style={{ position: "absolute", left: "14px", right: "14px", top: "122px", height: "40px", boxSizing: "border-box", padding: "0 12px", borderRadius: "14px", border: "1px solid #261c1d", background: "rgba(13,8,8,0.7)", display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: "13px", fontWeight: "600" }}>Watch time<svg aria-hidden="true" width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="#fbf8f5" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="m4 6 4 4 4-4"></path></svg></span>
<span style={{ position: "absolute", left: "16px", top: "172px", fontSize: "11px", fontWeight: "500", color: "#9b8f8d" }}>Channel link</span>
<span style={{ position: "absolute", left: "14px", right: "14px", top: "190px", height: "40px", boxSizing: "border-box", padding: "0 12px", borderRadius: "14px", border: `1px solid ${v.linkBorder}`, background: "rgba(13,8,8,0.7)", display: "flex", alignItems: "center", fontSize: "12px", whiteSpace: "nowrap", overflow: "hidden", color: v.linkColor }}>{v.linkText}</span>
<span style={{ position: "absolute", left: "16px", top: "234px", fontSize: "10px", color: "#9b8f8d" }}>Paste any YouTube URL starting with youtube.com</span>
<span style={{ position: "absolute", left: "16px", top: "256px", fontSize: "11px", fontWeight: "500", color: "#9b8f8d" }}>Quantity</span>
<span style={{ position: "absolute", left: "14px", right: "14px", top: "274px", height: "42px", boxSizing: "border-box", padding: "0 5px", borderRadius: "14px", border: "1px solid #261c1d", background: "rgba(13,8,8,0.7)", display: "flex", alignItems: "center", justifyContent: "space-between" }}><span style={{ width: "32px", height: "32px", borderRadius: "10px", background: "#201819", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "16px" }}>−</span><span style={{ fontSize: "14px", fontWeight: "700" }}>{v.qtyText} <span style={{ fontSize: "11px", fontWeight: "500", color: "#9b8f8d" }}>hours</span></span><span style={{ width: "32px", height: "32px", borderRadius: "10px", background: "#201819", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "16px", transform: `scale(${v.pPlus})`, transition: "transform .15s ease" }}>+</span></span>
<span style={{ position: "absolute", left: "16px", top: "320px", fontSize: "10px", color: "#9b8f8d" }}>Min 500 hours · Tap to type any amount</span>
<span style={{ position: "absolute", left: "16px", top: "342px", fontSize: "11px", fontWeight: "500", color: "#9b8f8d" }}>Total videos of 8+ min on channel</span>
<span style={{ position: "absolute", left: "14px", right: "14px", top: "360px", height: "38px", boxSizing: "border-box", padding: "0 12px", borderRadius: "14px", border: `1px solid ${v.vidBorder}`, background: "rgba(13,8,8,0.7)", display: "flex", alignItems: "center", fontSize: "13px", color: v.vidColor }}>{v.vidText}</span>
<div style={{ position: "absolute", left: "0", right: "0", top: "410px", height: "1px", background: "#231e1e" }}></div>
<span style={{ position: "absolute", left: "16px", right: "16px", top: "418px", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "12px", color: "#9b8f8d" }}>Total<span style={{ fontFamily: "var(--font-sora), sans-serif", fontSize: "14px", fontWeight: "700", color: "#fbf8f5", filter: "blur(5px)" }}>Rs 00,000</span></span>
<span style={{ position: "absolute", left: "14px", right: "14px", bottom: "24px", height: "46px", borderRadius: "14px", background: "linear-gradient(135deg, #f52027, #c20011)", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", fontSize: "14px", fontWeight: "700", transform: `scale(${v.pPlace})`, transition: "transform .15s ease" }}>{v.placing && (<><svg className="yt-spinner" aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="rgba(255,255,255,0.25)" strokeWidth="3"></circle><path d="M21 12a9 9 0 0 0-9-9" stroke="#ffffff" strokeWidth="3" strokeLinecap="round"></path></svg></>)}{v.placeText}</span>
</>)}
{v.orderSuccess && (<>
<div className="yt-pop" style={{ position: "absolute", left: "14px", right: "14px", top: "40px", padding: "22px 16px", borderRadius: "22px", border: "1px solid #231e1e", background: "#110c0c", display: "flex", flexDirection: "column", alignItems: "center", gap: "8px", textAlign: "center" }}>
<span style={{ width: "72px", height: "72px", borderRadius: "999px", background: "rgba(46,207,122,0.14)", display: "flex", alignItems: "center", justifyContent: "center" }}><svg aria-hidden="true" width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#2ecf7a" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 5 5 9-10" pathLength="1" className="yt-draw-a"></path></svg></span>
<span style={{ fontFamily: "var(--font-sora), sans-serif", fontSize: "16px", fontWeight: "700" }}>Order placed successfully</span>
<span style={{ fontSize: "12px", lineHeight: "1.5", color: "#d7cbc9" }}>Watch time · 1,000 hours<br />YT-10482</span>
<span style={{ fontSize: "11px", lineHeight: "1.5", color: "#9b8f8d" }}>You can track progress in Orders. Our team will start delivery after review.</span>
</div>
<span style={{ position: "absolute", left: "14px", right: "14px", bottom: "24px", height: "46px", borderRadius: "14px", background: "linear-gradient(135deg, #f52027, #c20011)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "14px", fontWeight: "700", transform: `scale(${v.pDone})`, transition: "transform .15s ease" }}>Done</span>
</>)}
</div>
</>)}

{/* notification banner */}
{v.notif && (<>
<div className="yt-slide-down" style={{ position: "absolute", zIndex: "20", left: "8px", right: "8px", top: "36px", padding: "10px 12px", borderRadius: "16px", background: "#24201f", border: "1px solid rgba(255,255,255,0.1)", boxShadow: "0 12px 24px -10px rgba(0,0,0,0.8)", display: "flex", alignItems: "center", gap: "10px" }}><img src="/brand/app-icon.png" alt="" style={{ width: "28px", height: "28px", borderRadius: "8px" }} /><span style={{ display: "flex", flexDirection: "column", minWidth: "0" }}><span style={{ fontSize: "12px", fontWeight: "700" }}>{v.notifTitle}</span><span style={{ fontSize: "10px", color: "#c9bfbd" }}>{v.notifBody}</span></span></div>
</>)}

<span className="yt-cursor" aria-hidden="true" style={{ left: `${v.acx}px`, top: `${v.acy}px` }}>
{v.aClick && (<><span className="yt-click-ring"></span></>)}
<svg width="26" height="26" viewBox="0 0 24 24"><path d="M5 3l14 7.5-6.2 1.7L10 18.5z" fill="#FFFFFF" stroke="#0B0A0D" strokeWidth="1.4" strokeLinejoin="round"></path></svg>
</span>
</div>
<span style={{ fontSize: "12px", color: "#8E8684" }}>The real Success Studio app · plays on a loop</span>
</div>
</div>
</section>

{/* AUTOMATION TEASER */}
<section style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px 110px", display: "flex", flexDirection: "column", gap: "48px" }}>
<div className="yt-reveal" style={{ display: "flex", flexWrap: "wrap", gap: "32px", alignItems: "flex-end", justifyContent: "space-between" }}>
<div style={{ maxWidth: "680px", display: "flex", flexDirection: "column", gap: "16px" }}>
<span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.1em", color: "#FF4D5E" }}>05 — AUTOMATION</span>
<h2 style={{ margin: "0", fontFamily: "var(--font-bricolage), sans-serif", fontWeight: "700", fontSize: "clamp(34px, 4.2vw, 54px)", lineHeight: "1.04", letterSpacing: "-0.035em" }}>Beyond one-off orders: channels built to grow and earn.</h2>
</div>
<Link href="/automation" className="yt-glass" style={{ display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "48px", padding: "0 20px", borderRadius: "999px", fontSize: "15px", fontWeight: "700" }}>See automation &amp; results <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"></path><path d="m13 6 6 6-6 6"></path></svg></Link>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(260px, 100%), 1fr))", gap: "16px" }}>
<div className="yt-tilt yt-reveal" style={{ borderRadius: "24px", border: "1px solid rgba(255,255,255,0.08)", borderTop: "3px solid #E5112A", background: "#121015", padding: "32px", display: "flex", flexDirection: "column", gap: "12px" }}><span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "11px", letterSpacing: "0.1em", color: "#8E8684" }}>AUTOMATION</span><h3 style={{ margin: "0", fontFamily: "var(--font-bricolage), sans-serif", fontSize: "22px", fontWeight: "700" }}>Channel systems</h3><p style={{ margin: "0", fontSize: "15px", lineHeight: "1.6", color: "#B3ABA9" }}>Repeatable workflows for faceless and operator-led channels at scale.</p></div>
<div className="yt-tilt yt-reveal-late" style={{ borderRadius: "24px", border: "1px solid rgba(255,255,255,0.08)", borderTop: "3px solid #FF9F2E", background: "#121015", padding: "32px", display: "flex", flexDirection: "column", gap: "12px" }}><span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "11px", letterSpacing: "0.1em", color: "#8E8684" }}>MONETIZATION</span><h3 style={{ margin: "0", fontFamily: "var(--font-bricolage), sans-serif", fontSize: "22px", fontWeight: "700" }}>YPP unlocks</h3><p style={{ margin: "0", fontSize: "15px", lineHeight: "1.6", color: "#B3ABA9" }}>India and multi-region monetization paths with watch hours and subscribers.</p></div>
<div className="yt-tilt yt-reveal" style={{ borderRadius: "24px", border: "1px solid rgba(255,255,255,0.08)", borderTop: "3px solid #FF4D5E", background: "#121015", padding: "32px", display: "flex", flexDirection: "column", gap: "12px" }}><span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "11px", letterSpacing: "0.1em", color: "#8E8684" }}>GROWTH</span><h3 style={{ margin: "0", fontFamily: "var(--font-bricolage), sans-serif", fontSize: "22px", fontWeight: "700" }}>Delivery ops</h3><p style={{ margin: "0", fontSize: "15px", lineHeight: "1.6", color: "#B3ABA9" }}>Watch time, subscribers and packages, ordered and tracked in the app.</p></div>
</div>
</section>

{/* TESTIMONIALS */}
<section style={{ borderTop: "1px solid rgba(255,255,255,0.07)", background: "#0F0E12" }}>
<div style={{ maxWidth: "1200px", margin: "0 auto", padding: "110px 24px", display: "flex", flexWrap: "wrap", gap: "48px" }}>
<div className="yt-reveal" style={{ flex: "1 1 320px", minWidth: "0", display: "flex", flexDirection: "column", gap: "20px" }}>
<span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.1em", color: "#FF4D5E" }}>06 — CUSTOMERS</span>
<h2 style={{ margin: "0", fontFamily: "var(--font-bricolage), sans-serif", fontWeight: "700", fontSize: "clamp(34px, 4.2vw, 54px)", lineHeight: "1.04", letterSpacing: "-0.035em" }}>Creators who grow with us.</h2>
<p style={{ margin: "0", fontSize: "16px", lineHeight: "1.65", color: "#B3ABA9" }}>From single creators to teams running dozens of channels, here is what customers say about ordering through Success Studio.</p>
<div style={{ marginTop: "8px", padding: "24px", borderRadius: "22px", background: "#131217", border: "1px solid rgba(255,255,255,0.08)", display: "flex", alignItems: "center", gap: "18px" }}>
<span style={{ fontFamily: "var(--font-bricolage), sans-serif", fontSize: "48px", fontWeight: "800", letterSpacing: "-0.03em", lineHeight: "1" }}>5,836+</span>
<span style={{ fontSize: "14px", lineHeight: "1.5", color: "#B3ABA9" }}>customers order, pay and track in Success Studio</span>
</div>
</div>
<div style={{ flex: "2 1 560px", minWidth: "0", display: "flex", flexDirection: "column", gap: "16px" }}>
<figure className="yt-reveal" style={{ margin: "0", boxSizing: "border-box", padding: "36px", borderRadius: "26px", background: "#131217", border: "1px solid rgba(255,255,255,0.08)", display: "flex", flexDirection: "column", gap: "26px" }}>
<svg aria-hidden="true" width="36" height="28" viewBox="0 0 36 28" fill="#FF4D5E"><path d="M0 28V16C0 7 5 1.6 13.4 0l1.6 3.6C10.2 5 8 8.2 8 12.4h6V28zm21 0V16C21 7 26 1.6 34.4 0L36 3.6C31.2 5 29 8.2 29 12.4h6V28z"></path></svg>
<blockquote style={{ margin: "0", fontFamily: "var(--font-bricolage), sans-serif", fontSize: "clamp(22px, 2.4vw, 28px)", fontWeight: "600", lineHeight: "1.35", letterSpacing: "-0.01em", color: "#F5F1EE" }}>Watch time landed on schedule and the monetization package was clear from day one. Support actually replied with updates.</blockquote>
<figcaption style={{ display: "flex", alignItems: "center", gap: "12px" }}><span style={{ display: "inline-flex", width: "44px", height: "44px", alignItems: "center", justifyContent: "center", borderRadius: "999px", background: "#2A0F14", color: "#FF4D5E", fontWeight: "800", fontSize: "14px" }}>AR</span><span style={{ display: "flex", flexDirection: "column" }}><span style={{ fontWeight: "800" }}>Ahmed R.</span><span style={{ fontSize: "13px", color: "#8E8684" }}>Channel operator</span></span></figcaption>
</figure>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(260px, 100%), 1fr))", gap: "16px" }}>
<figure className="yt-reveal-late" style={{ margin: "0", boxSizing: "border-box", padding: "28px", borderRadius: "22px", background: "#131217", border: "1px solid rgba(255,255,255,0.08)", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "22px" }}>
<blockquote style={{ margin: "0", fontSize: "16px", lineHeight: "1.65", color: "#E4DEDC" }}>“We run multiple channels. Bulk ordering from the app saved us hours, and pricing stayed consistent with what was quoted.”</blockquote>
<figcaption style={{ display: "flex", alignItems: "center", gap: "12px" }}><span style={{ display: "inline-flex", width: "40px", height: "40px", alignItems: "center", justifyContent: "center", borderRadius: "999px", background: "#2B1D0D", color: "#FF9F2E", fontWeight: "800", fontSize: "14px" }}>SK</span><span style={{ display: "flex", flexDirection: "column" }}><span style={{ fontWeight: "700" }}>Sara K.</span><span style={{ fontSize: "13px", color: "#8E8684" }}>Network manager</span></span></figcaption>
</figure>
<figure className="yt-reveal-late" style={{ margin: "0", boxSizing: "border-box", padding: "28px", borderRadius: "22px", background: "#131217", border: "1px solid rgba(255,255,255,0.08)", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "22px" }}>
<blockquote style={{ margin: "0", fontSize: "16px", lineHeight: "1.65", color: "#E4DEDC" }}>“JazzCash top-ups were approved quickly. Tracking orders in the app beats chasing people on chat.”</blockquote>
<figcaption style={{ display: "flex", alignItems: "center", gap: "12px" }}><span style={{ display: "inline-flex", width: "40px", height: "40px", alignItems: "center", justifyContent: "center", borderRadius: "999px", background: "#12261C", color: "#2ECF7A", fontWeight: "800", fontSize: "14px" }}>ZA</span><span style={{ display: "flex", flexDirection: "column" }}><span style={{ fontWeight: "700" }}>Zainab A.</span><span style={{ fontSize: "13px", color: "#8E8684" }}>Reseller</span></span></figcaption>
</figure>
</div>
</div>
</div>
</section>

{/* FAQ */}
<section style={{ maxWidth: "1200px", margin: "0 auto", padding: "110px 24px 130px", display: "flex", flexWrap: "wrap", gap: "48px" }}>
<div className="yt-reveal" style={{ flex: "1 1 320px", display: "flex", flexDirection: "column", gap: "16px" }}>
<span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.1em", color: "#FF4D5E" }}>07 — FAQ</span>
<h2 style={{ margin: "0", fontFamily: "var(--font-bricolage), sans-serif", fontWeight: "700", fontSize: "clamp(34px, 4.2vw, 54px)", lineHeight: "1.04", letterSpacing: "-0.035em" }}>Questions, answered.</h2>
<p style={{ margin: "0", fontSize: "16px", lineHeight: "1.65", color: "#B3ABA9" }}>Something else? <Link href="/contact" style={{ color: "#FF4D5E", fontWeight: "700" }}>Message our team</Link>.</p>
</div>
<div className="yt-reveal-late" style={{ flex: "2 1 560px", minWidth: "0", display: "flex", flexDirection: "column" }}>
<details open style={{ borderTop: "1px solid rgba(255,255,255,0.1)", padding: "24px 0" }}><summary style={{ cursor: "pointer", fontSize: "19px", fontWeight: "700" }}>What does YT Success Studio specialise in?</summary><p style={{ margin: "14px 0 0", fontSize: "16px", lineHeight: "1.7", color: "#B3ABA9" }}>YouTube automation is our core. Alongside it we offer watch time, subscribers and monetization packages, all ordered in the Success Studio app.</p></details>
<details style={{ borderTop: "1px solid rgba(255,255,255,0.1)", padding: "24px 0" }}><summary style={{ cursor: "pointer", fontSize: "19px", fontWeight: "700" }}>How do I place an order?</summary><p style={{ margin: "14px 0 0", fontSize: "16px", lineHeight: "1.7", color: "#B3ABA9" }}>Download the Success Studio APK, create an account, top up your balance with EasyPaisa, JazzCash, bank transfer or Binance, then order the service you need.</p></details>
<details style={{ borderTop: "1px solid rgba(255,255,255,0.1)", padding: "24px 0" }}><summary style={{ cursor: "pointer", fontSize: "19px", fontWeight: "700" }}>Where can I see prices?</summary><p style={{ margin: "14px 0 0", fontSize: "16px", lineHeight: "1.7", color: "#B3ABA9" }}>Inside the Success Studio app. Every price is shown before you pay, and the app adds up bulk and package orders for you.</p></details>
<details style={{ borderTop: "1px solid rgba(255,255,255,0.1)", padding: "24px 0" }}><summary style={{ cursor: "pointer", fontSize: "19px", fontWeight: "700" }}>Is the APK safe to install?</summary><p style={{ margin: "14px 0 0", fontSize: "16px", lineHeight: "1.7", color: "#B3ABA9" }}>Yes. The APK on this website is published by YT Success Studio. Android asks you once to allow installs from your browser. Only download it from this website.</p></details>
<details style={{ borderTop: "1px solid rgba(255,255,255,0.1)", borderBottom: "1px solid rgba(255,255,255,0.1)", padding: "24px 0" }}><summary style={{ cursor: "pointer", fontSize: "19px", fontWeight: "700" }}>Do you help with monetization?</summary><p style={{ margin: "14px 0 0", fontSize: "16px", lineHeight: "1.7", color: "#B3ABA9" }}>Yes. Our monetization package combines watch hours, subscribers and dedicated support to move your channel toward YouTube Partner Program readiness.</p></details>
</div>
</section>
    </main>
  )
}
