'use client'

import type { CSSProperties } from 'react'

/* eslint-disable @next/next/no-img-element */
export default function AboutView() {
  return (
    <main>




{/* PARALLAX HERO (parallax-scrolling) */}
<section style={{ position: "relative", minHeight: "880px", overflow: "hidden", background: "#0B0A0D" }}>
{/* layer 1: giant year, moves the most */}
<div className="yt-par" aria-hidden="true" style={{ "--par": "260px", position: "absolute", left: "0", right: "0", top: "110px", textAlign: "center", fontFamily: "var(--font-bricolage), sans-serif", fontSize: "clamp(180px, 30vw, 440px)", fontWeight: "800", lineHeight: "1", letterSpacing: "-0.06em", color: "transparent", WebkitTextStroke: "1px rgba(255,255,255,0.09)", pointerEvents: "none", userSelect: "none" } as CSSProperties}>2018</div>
{/* layer 2: glow + mark */}
<div className="yt-par" aria-hidden="true" style={{ "--par": "170px", position: "absolute", left: "50%", top: "220px", width: "560px", height: "560px", marginLeft: "-280px", borderRadius: "999px", background: "radial-gradient(closest-side, rgba(255,255,255,0.05), rgba(255,255,255,0))", pointerEvents: "none" } as CSSProperties}></div>
<img className="yt-par" aria-hidden="true" src="/brand/logo-mark.png" alt="" style={{ "--par": "120px", position: "absolute", right: "6%", top: "190px", width: "150px", height: "150px", opacity: "0.22", filter: "blur(1px)", pointerEvents: "none" } as CSSProperties} />
{/* layer 3: content */}
<div className="yt-par" style={{ "--par": "70px", position: "relative", zIndex: "2", maxWidth: "1200px", margin: "0 auto", padding: "96px 24px 120px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "56px" } as CSSProperties}>
<div style={{ flex: "1 1 520px", minWidth: "0", display: "flex", flexDirection: "column", gap: "26px" }}>
<span className="yt-load" style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.1em", color: "#FF4D5E" }}>ABOUT YT SUCCESS STUDIO</span>
<h1 className="yt-load" style={{ "--d": ".08s", margin: "0", fontFamily: "var(--font-bricolage), sans-serif", fontWeight: "800", fontSize: "clamp(44px, 6vw, 84px)", lineHeight: "0.98", letterSpacing: "-0.05em" } as CSSProperties}>Growing YouTube channels <span style={{ color: "#FF4D5E" }}>since 2018.</span></h1>
<p className="yt-load" style={{ "--d": ".16s", margin: "0", maxWidth: "560px", fontSize: "18px", lineHeight: "1.65", color: "#B3ABA9" } as CSSProperties}>We started as a hands-on YouTube growth team. Today YT Success Studio is a registered YouTube automation agency, and Success Studio is the app our customers use to order, pay and track every service.</p>
<div className="yt-load" style={{ "--d": ".24s", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "16px" } as CSSProperties}>
<div style={{ display: "inline-flex", alignItems: "center", gap: "14px", padding: "8px 20px 8px 8px", borderRadius: "999px", background: "rgba(46,207,122,0.07)", border: "1px solid rgba(46,207,122,0.25)" }}>
<svg role="img" aria-label="SECP registration seal" width="64" height="64" viewBox="0 0 100 100">
<defs><path id="yt-seal-about" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0"></path></defs>
<circle cx="50" cy="50" r="48" fill="#0C1712" stroke="rgba(46,207,122,0.55)" strokeWidth="1.5"></circle>
<circle cx="50" cy="50" r="29" fill="none" stroke="rgba(46,207,122,0.35)" strokeWidth="1"></circle>
<g className="yt-seal-ring"><text fill="#7FE0AA" fontFamily="JetBrains Mono, monospace" fontSize="10" letterSpacing="2.4"><textPath href="#yt-seal-about">REGISTERED · SECP · PAKISTAN ·</textPath></text></g>
<path d="M50 32l13 5v10c0 9-5.6 15.6-13 18-7.4-2.4-13-9-13-18V37z" fill="#2ECF7A"></path>
<path d="m44 50 4.5 4.5L57 46" stroke="#0C1712" strokeWidth="3.4" fill="none" strokeLinecap="round" strokeLinejoin="round"></path>
</svg>
<span style={{ display: "flex", flexDirection: "column", gap: "3px" }}><span style={{ display: "inline-flex", alignItems: "center", gap: "8px", fontSize: "15px", fontWeight: "800" }}>Registered with SECP <span style={{ padding: "2px 8px", borderRadius: "999px", background: "rgba(46,207,122,0.18)", fontFamily: "var(--font-jetbrains), monospace", fontSize: "10px", letterSpacing: "0.1em", color: "#7FE0AA" }}>VERIFIED</span></span><span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", color: "#8FD9AE" }}>YT Success Studio (Pvt) Ltd.</span></span>
</div>
<span style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", padding: "0 16px", borderRadius: "999px", border: "1px solid rgba(255,255,255,0.12)", color: "#C9C2C0", fontSize: "14px", fontWeight: "700" }}>Based in Pakistan · serving worldwide</span>
</div>
</div>
{/* layer 4: founder card, closest to the viewer */}
<figure className="yt-load" style={{ "--d": ".2s", flex: "1 1 360px", maxWidth: "420px", margin: "0", position: "relative" } as CSSProperties}>
<div style={{ position: "absolute", inset: "8% -6% -6% 8%", borderRadius: "32px", border: "1px solid rgba(255,255,255,0.12)" }}></div>
<img src="/team/ceo.jpg" alt="Usman Ali, Founder and CEO of YT Success Studio" style={{ position: "relative", display: "block", width: "100%", aspectRatio: "4 / 5", objectFit: "cover", borderRadius: "32px" }} />
<figcaption style={{ position: "absolute", left: "20px", right: "20px", bottom: "20px", padding: "18px 20px", borderRadius: "20px", background: "rgba(11,10,13,0.82)", border: "1px solid rgba(255,255,255,0.1)", backdropFilter: "blur(10px)", WebkitBackdropFilter: "blur(10px)", display: "flex", flexDirection: "column", gap: "2px" }}>
<span style={{ fontFamily: "var(--font-bricolage), sans-serif", fontSize: "20px", fontWeight: "700" }}>Usman Ali</span>
<span style={{ fontSize: "14px", color: "#C9C2C0" }}>Founder &amp; CEO</span>
</figcaption>
</figure>
</div>
<div aria-hidden="true" style={{ position: "absolute", left: "0", right: "0", bottom: "0", height: "200px", zIndex: "3", background: "linear-gradient(to bottom, rgba(11,10,13,0), #0B0A0D)", pointerEvents: "none" }}></div>
</section>

{/* JOURNEY */}
<section style={{ borderTop: "1px solid rgba(255,255,255,0.07)", borderBottom: "1px solid rgba(255,255,255,0.07)", background: "#0F0E12" }}>
<div style={{ maxWidth: "1200px", margin: "0 auto", padding: "110px 24px", display: "flex", flexWrap: "wrap", gap: "56px" }}>
<div className="yt-reveal" style={{ flex: "1 1 320px", display: "flex", flexDirection: "column", gap: "16px" }}>
<span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.1em", color: "#FF4D5E" }}>01 — OUR JOURNEY</span>
<h2 style={{ margin: "0", fontFamily: "var(--font-bricolage), sans-serif", fontWeight: "700", fontSize: "clamp(34px, 4.2vw, 54px)", lineHeight: "1.04", letterSpacing: "-0.035em" }}>From a growth desk to a full product.</h2>
</div>
<ol style={{ flex: "2 1 560px", minWidth: "0", listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column" }}>
<li className="yt-reveal" style={{ display: "flex", gap: "28px", paddingBottom: "40px" }}><span style={{ flex: "none", width: "120px", fontFamily: "var(--font-jetbrains), monospace", fontSize: "14px", color: "#8E8684", paddingTop: "4px" }}>2018</span><div style={{ flex: "1", paddingLeft: "28px", borderLeft: "2px solid rgba(255,255,255,0.1)", display: "flex", flexDirection: "column", gap: "8px" }}><h3 style={{ margin: "0", fontSize: "21px", fontWeight: "800" }}>The beginning</h3><p style={{ margin: "0", fontSize: "16px", lineHeight: "1.65", color: "#B3ABA9" }}>A focused YouTube growth operation, helping creators unlock watch time and audience growth with hands-on delivery.</p></div></li>
<li className="yt-reveal" style={{ display: "flex", gap: "28px", paddingBottom: "40px" }}><span style={{ flex: "none", width: "120px", fontFamily: "var(--font-jetbrains), monospace", fontSize: "14px", color: "#8E8684", paddingTop: "4px" }}>2019–2022</span><div style={{ flex: "1", paddingLeft: "28px", borderLeft: "2px solid rgba(255,255,255,0.1)", display: "flex", flexDirection: "column", gap: "8px" }}><h3 style={{ margin: "0", fontSize: "21px", fontWeight: "800" }}>Scaling delivery</h3><p style={{ margin: "0", fontSize: "16px", lineHeight: "1.65", color: "#B3ABA9" }}>Processes for watch time, subscribers and monetization packages matured into a reliable growth engine.</p></div></li>
<li className="yt-reveal" style={{ display: "flex", gap: "28px", paddingBottom: "40px" }}><span style={{ flex: "none", width: "120px", fontFamily: "var(--font-jetbrains), monospace", fontSize: "14px", color: "#8E8684", paddingTop: "4px" }}>2023–2025</span><div style={{ flex: "1", paddingLeft: "28px", borderLeft: "2px solid rgba(255,255,255,0.1)", display: "flex", flexDirection: "column", gap: "8px" }}><h3 style={{ margin: "0", fontSize: "21px", fontWeight: "800" }}>Product &amp; trust</h3><p style={{ margin: "0", fontSize: "16px", lineHeight: "1.65", color: "#B3ABA9" }}>Balance-based ordering, support tickets and operator tooling made every order traceable from request to completion.</p></div></li>
<li className="yt-reveal" style={{ display: "flex", gap: "28px" }}><span style={{ flex: "none", width: "120px", fontFamily: "var(--font-jetbrains), monospace", fontSize: "14px", color: "#FF4D5E", paddingTop: "4px" }}>2026</span><div style={{ flex: "1", paddingLeft: "28px", borderLeft: "2px solid #FF4D5E", display: "flex", flexDirection: "column", gap: "8px" }}><h3 style={{ margin: "0", fontSize: "21px", fontWeight: "800" }}>The Success Studio app</h3><p style={{ margin: "0", fontSize: "16px", lineHeight: "1.65", color: "#B3ABA9" }}>Every service, payment and support ticket moved into one app, built for creators and operators.</p></div></li>
</ol>
</div>
</section>

{/* VALUES */}
<section style={{ maxWidth: "1200px", margin: "0 auto", padding: "110px 24px" }}>
<div className="yt-reveal" style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "48px", maxWidth: "680px" }}>
<span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.1em", color: "#FF4D5E" }}>02 — WHAT WE STAND FOR</span>
<h2 style={{ margin: "0", fontFamily: "var(--font-bricolage), sans-serif", fontWeight: "700", fontSize: "clamp(34px, 4.2vw, 54px)", lineHeight: "1.04", letterSpacing: "-0.035em" }}>Three promises to every customer.</h2>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(280px, 100%), 1fr))", gap: "16px" }}>
<div className="yt-tilt yt-reveal" style={{ boxSizing: "border-box", padding: "36px", borderRadius: "24px", background: "#131217", border: "1px solid rgba(255,255,255,0.08)", borderTop: "3px solid #FF4D5E", display: "flex", flexDirection: "column", gap: "14px" }}><span style={{ fontFamily: "var(--font-bricolage), sans-serif", fontSize: "52px", fontWeight: "800", color: "#FF4D5E", lineHeight: "1" }}>1</span><h3 style={{ margin: "0", fontSize: "22px", fontWeight: "800" }}>Prices you can see</h3><p style={{ margin: "0", fontSize: "15px", lineHeight: "1.6", color: "#B3ABA9" }}>Every price is shown in the app before you pay. No hidden fees.</p></div>
<div className="yt-tilt yt-reveal-late" style={{ boxSizing: "border-box", padding: "36px", borderRadius: "24px", background: "#131217", border: "1px solid rgba(255,255,255,0.08)", borderTop: "3px solid #FF9F2E", display: "flex", flexDirection: "column", gap: "14px" }}><span style={{ fontFamily: "var(--font-bricolage), sans-serif", fontSize: "52px", fontWeight: "800", color: "#FF9F2E", lineHeight: "1" }}>2</span><h3 style={{ margin: "0", fontSize: "22px", fontWeight: "800" }}>Every rupee on record</h3><p style={{ margin: "0", fontSize: "15px", lineHeight: "1.6", color: "#B3ABA9" }}>Top-ups, orders and refunds all show in your balance history.</p></div>
<div className="yt-tilt yt-reveal" style={{ boxSizing: "border-box", padding: "36px", borderRadius: "24px", background: "#131217", border: "1px solid rgba(255,255,255,0.08)", borderTop: "3px solid #2ECF7A", display: "flex", flexDirection: "column", gap: "14px" }}><span style={{ fontFamily: "var(--font-bricolage), sans-serif", fontSize: "52px", fontWeight: "800", color: "#2ECF7A", lineHeight: "1" }}>3</span><h3 style={{ margin: "0", fontSize: "22px", fontWeight: "800" }}>A real team behind it</h3><p style={{ margin: "0", fontSize: "15px", lineHeight: "1.6", color: "#B3ABA9" }}>Our ops team delivers orders and answers your tickets.</p></div>
</div>
</section>
    </main>
  )
}
