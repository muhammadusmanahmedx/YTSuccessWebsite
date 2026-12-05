'use client'

import { Fragment, type CSSProperties } from 'react'
import Link from 'next/link'
import { site } from '@/lib/site'
import { useServicesState } from './useServicesState'

/* eslint-disable @next/next/no-img-element */
export default function ServicesView() {
  const v = useServicesState()
  return (
    <main>




{/* HERO + GOAL PICKER */}
<section style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)", backgroundSize: "72px 72px", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
<div style={{ maxWidth: "1200px", margin: "0 auto", padding: "64px 24px 96px", display: "flex", flexWrap: "wrap", alignItems: "flex-start", gap: "48px" }}>
<div style={{ flex: "1 1 440px", minWidth: "0", display: "flex", flexDirection: "column", gap: "24px", paddingTop: "12px" }}>
<span className="yt-load" style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.1em", color: "#FF4D5E" }}>SERVICES</span>
<h1 className="yt-load" style={{ "--d": ".08s", margin: "0", fontFamily: "var(--font-bricolage), sans-serif", fontWeight: "800", fontSize: "clamp(40px, 5.4vw, 72px)", lineHeight: "1", letterSpacing: "-0.045em" } as CSSProperties}>Tell us your goal. <span style={{ color: "#FF4D5E" }}>We handle the delivery.</span></h1>
<p className="yt-load" style={{ "--d": ".14s", margin: "0", maxWidth: "520px", fontSize: "18px", lineHeight: "1.65", color: "#B3ABA9" } as CSSProperties}>Four services, one app. Choose what you want for your channel and we will show you the service that gets you there. You order, pay and follow every step in Success Studio.</p>
<div className="yt-load" style={{ "--d": ".2s", display: "flex", flexWrap: "wrap", gap: "10px" } as CSSProperties}>
<span style={{ display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "40px", padding: "0 14px", borderRadius: "999px", background: "#131217", border: "1px solid rgba(255,255,255,0.08)", fontSize: "14px", fontWeight: "700", color: "#D9D3D1" }}><span style={{ width: "7px", height: "7px", borderRadius: "999px", background: "#2ECF7A" }}></span>5,836+ customers</span>
<span style={{ display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "40px", padding: "0 14px", borderRadius: "999px", background: "#131217", border: "1px solid rgba(255,255,255,0.08)", fontSize: "14px", fontWeight: "700", color: "#D9D3D1" }}><span style={{ width: "7px", height: "7px", borderRadius: "999px", background: "#FF9F2E" }}></span>Bulk orders across channels</span>
<span style={{ display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "40px", padding: "0 14px", borderRadius: "999px", background: "#131217", border: "1px solid rgba(255,255,255,0.08)", fontSize: "14px", fontWeight: "700", color: "#D9D3D1" }}><span style={{ width: "7px", height: "7px", borderRadius: "999px", background: "#9DBEFF" }}></span>Live tracking</span>
</div>
</div>

<div className="yt-load" style={{ "--d": ".16s", flex: "1 1 520px", minWidth: "0", boxSizing: "border-box", padding: "26px", borderRadius: "28px", background: "#131217", border: "1px solid rgba(255,255,255,0.09)", display: "flex", flexDirection: "column", gap: "20px" } as CSSProperties}>
<span style={{ fontSize: "14px", fontWeight: "700", color: "#C9C2C0" }}>What do you want for your channel?</span>
<div role="radiogroup" aria-label="Your goal" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "8px" }}>
{v.goals.map((g, gIndex) => (<Fragment key={gIndex}>
<button type="button" role="radio" aria-checked={g.checked} onClick={g.pick} style={{ display: "flex", alignItems: "center", gap: "10px", minHeight: "56px", padding: "0 16px", borderRadius: "14px", border: `1px solid ${g.border}`, background: g.bg, color: g.color, font: "inherit", fontSize: "15px", fontWeight: "700", textAlign: "left", cursor: "pointer" }}><span style={{ flex: "none", width: "10px", height: "10px", borderRadius: "999px", border: `2px solid ${g.dot}`, background: g.dotFill }}></span>{g.label}</button>
</Fragment>))}
</div>
{v.picked.map((p, pIndex) => (<Fragment key={pIndex}>
<div className={p.anim} style={{ boxSizing: "border-box", padding: "24px", borderRadius: "20px", background: "#0B0A0D", border: "1px solid rgba(255,255,255,0.07)", borderTop: `3px solid ${p.color}`, display: "flex", flexDirection: "column", gap: "18px" }}>
<div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
<span style={{ display: "flex", alignItems: "center", gap: "12px" }}><span style={{ display: "inline-flex", width: "44px", height: "44px", alignItems: "center", justifyContent: "center", borderRadius: "12px", background: "rgba(255,255,255,0.06)", color: p.color }}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d={p.icon}></path></svg></span><span style={{ display: "flex", flexDirection: "column" }}><span style={{ fontSize: "12px", fontWeight: "700", color: "#8E8684" }}>We recommend</span><span style={{ fontFamily: "var(--font-bricolage), sans-serif", fontSize: "24px", fontWeight: "700" }}>{p.name}</span></span></span>
</div>
<p style={{ margin: "0", fontSize: "15px", lineHeight: "1.6", color: "#B3ABA9" }}>{p.why}</p>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(200px, 100%), 1fr))", gap: "12px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "6px" }}><span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "10px", letterSpacing: "0.12em", color: "#8E8684" }}>YOU GET</span><span style={{ fontSize: "14px", lineHeight: "1.55", color: "#E4DEDC" }}>{p.get}</span></div>
<div style={{ display: "flex", flexDirection: "column", gap: "6px" }}><span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "10px", letterSpacing: "0.12em", color: "#8E8684" }}>WE NEED FROM YOU</span><span style={{ fontSize: "14px", lineHeight: "1.55", color: "#E4DEDC" }}>{p.need}</span></div>
</div>
<a href={p.href} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "8px", minHeight: "50px", borderRadius: "14px", background: "#E5112A", color: "#FFFFFF", fontWeight: "800", fontSize: "15px" }}>{p.cta} <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"></path><path d="m13 6 6 6-6 6"></path></svg></a>
</div>
</Fragment>))}
</div>
</div>
</section>

{/* ALL SERVICES */}
<section style={{ maxWidth: "1200px", margin: "0 auto", padding: "110px 24px 40px" }}>
<div className="yt-reveal" style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "20px", marginBottom: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "640px" }}>
<span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.1em", color: "#FF4D5E" }}>01 — WHAT WE DO</span>
<h2 style={{ margin: "0", fontFamily: "var(--font-bricolage), sans-serif", fontWeight: "700", fontSize: "clamp(34px, 4.2vw, 54px)", lineHeight: "1.04", letterSpacing: "-0.035em" }}>Four services, each with a clear job.</h2>
</div>
<p style={{ margin: "0", maxWidth: "360px", fontSize: "15px", lineHeight: "1.6", color: "#A8A0A0" }}>Every service is ordered in the app and tracked channel by channel.</p>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(500px, 100%), 1fr))", gap: "16px" }}>
{v.services.map((sv, svIndex) => (<Fragment key={svIndex}>
<article id={sv.id} className="yt-tilt yt-reveal" style={{ boxSizing: "border-box", padding: "32px", borderRadius: "26px", background: "#131217", border: "1px solid rgba(255,255,255,0.08)", display: "flex", flexDirection: "column", gap: "22px" }}>
<div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
<span style={{ display: "inline-flex", width: "50px", height: "50px", alignItems: "center", justifyContent: "center", borderRadius: "14px", background: "rgba(255,255,255,0.05)", color: sv.color }}><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d={sv.icon}></path></svg></span>
<span style={{ padding: "5px 11px", borderRadius: "999px", background: "rgba(255,255,255,0.05)", fontFamily: "var(--font-jetbrains), monospace", fontSize: "10px", letterSpacing: "0.1em", color: sv.color }}>{sv.kicker}</span>
</div>
<div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
<h3 style={{ margin: "0", fontFamily: "var(--font-bricolage), sans-serif", fontSize: "28px", fontWeight: "700", letterSpacing: "-0.02em" }}>{sv.name}</h3>
<p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#B3ABA9" }}>{sv.desc}</p>
</div>
<dl style={{ margin: "0", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(180px, 100%), 1fr))", gap: "1px", borderRadius: "16px", overflow: "hidden", background: "rgba(255,255,255,0.06)" }}>
<div style={{ padding: "16px", background: "#0F0E12", display: "flex", flexDirection: "column", gap: "6px" }}><dt style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "10px", letterSpacing: "0.12em", color: "#8E8684" }}>BEST FOR</dt><dd style={{ margin: "0", fontSize: "14px", lineHeight: "1.5", color: "#E4DEDC" }}>{sv.best}</dd></div>
<div style={{ padding: "16px", background: "#0F0E12", display: "flex", flexDirection: "column", gap: "6px" }}><dt style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "10px", letterSpacing: "0.12em", color: "#8E8684" }}>YOU SEND</dt><dd style={{ margin: "0", fontSize: "14px", lineHeight: "1.5", color: "#E4DEDC" }}>{sv.send}</dd></div>
<div style={{ padding: "16px", background: "#0F0E12", display: "flex", flexDirection: "column", gap: "6px" }}><dt style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "10px", letterSpacing: "0.12em", color: "#8E8684" }}>YOU SEE</dt><dd style={{ margin: "0", fontSize: "14px", lineHeight: "1.5", color: "#E4DEDC" }}>{sv.see}</dd></div>
</dl>
</article>
</Fragment>))}
</div>
</section>

{/* HOW EVERY ORDER RUNS */}
<section style={{ maxWidth: "1200px", margin: "0 auto", padding: "90px 24px" }}>
<div className="yt-reveal" style={{ boxSizing: "border-box", padding: "48px", borderRadius: "32px", background: "#0F0E12", border: "1px solid rgba(255,255,255,0.08)", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "20px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "620px" }}>
<span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.1em", color: "#FF4D5E" }}>02 — HOW EVERY ORDER RUNS</span>
<h2 style={{ margin: "0", fontFamily: "var(--font-bricolage), sans-serif", fontWeight: "700", fontSize: "clamp(30px, 3.6vw, 46px)", lineHeight: "1.06", letterSpacing: "-0.03em" }}>You always know where your order is.</h2>
</div>
<p style={{ margin: "0", maxWidth: "380px", fontSize: "15px", lineHeight: "1.6", color: "#A8A0A0" }}>The same four stages for every service. The app alerts you each time a channel moves.</p>
</div>
<div style={{ position: "relative" }}>
<div style={{ position: "absolute", left: "22px", right: "22px", top: "21px", height: "2px", background: "rgba(255,255,255,0.08)" }}></div>
<div className="yt-line-draw" style={{ position: "absolute", left: "22px", right: "22px", top: "21px", height: "2px", background: "linear-gradient(90deg, #C9C2C0, #9DBEFF, #FFB05C, #5BE59A)" }}></div>
<ol style={{ position: "relative", listStyle: "none", margin: "0", padding: "0", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(200px, 100%), 1fr))", gap: "20px" }}>
<li style={{ display: "flex", flexDirection: "column", gap: "12px" }}><span style={{ display: "inline-flex", width: "44px", height: "44px", alignItems: "center", justifyContent: "center", borderRadius: "999px", background: "#1C1A21", border: "2px solid #C9C2C0", fontWeight: "800", fontSize: "14px" }}>1</span><span style={{ alignSelf: "flex-start", padding: "4px 12px", borderRadius: "999px", background: "rgba(255,255,255,0.07)", color: "#C9C2C0", fontSize: "12px", fontWeight: "800" }}>Queued</span><span style={{ fontSize: "15px", lineHeight: "1.55", color: "#B3ABA9" }}>Your order is placed and paid from your balance. You can still cancel here.</span></li>
<li style={{ display: "flex", flexDirection: "column", gap: "12px" }}><span style={{ display: "inline-flex", width: "44px", height: "44px", alignItems: "center", justifyContent: "center", borderRadius: "999px", background: "#1C1A21", border: "2px solid #9DBEFF", fontWeight: "800", fontSize: "14px" }}>2</span><span style={{ alignSelf: "flex-start", padding: "4px 12px", borderRadius: "999px", background: "rgba(110,160,255,0.15)", color: "#9DBEFF", fontSize: "12px", fontWeight: "800" }}>Processing</span><span style={{ fontSize: "15px", lineHeight: "1.55", color: "#B3ABA9" }}>Our team checks your channel link and requirements, then starts the work.</span></li>
<li style={{ display: "flex", flexDirection: "column", gap: "12px" }}><span style={{ display: "inline-flex", width: "44px", height: "44px", alignItems: "center", justifyContent: "center", borderRadius: "999px", background: "#1C1A21", border: "2px solid #FFB05C", fontWeight: "800", fontSize: "14px" }}>3</span><span style={{ alignSelf: "flex-start", padding: "4px 12px", borderRadius: "999px", background: "rgba(255,159,46,0.15)", color: "#FFB05C", fontSize: "12px", fontWeight: "800" }}>Delivering 64%</span><span style={{ fontSize: "15px", lineHeight: "1.55", color: "#B3ABA9" }}>Progress updates for each channel, so bulk orders never get mixed up.</span></li>
<li style={{ display: "flex", flexDirection: "column", gap: "12px" }}><span style={{ display: "inline-flex", width: "44px", height: "44px", alignItems: "center", justifyContent: "center", borderRadius: "999px", background: "#1C1A21", border: "2px solid #5BE59A", fontWeight: "800", fontSize: "14px" }}>4</span><span style={{ alignSelf: "flex-start", padding: "4px 12px", borderRadius: "999px", background: "rgba(46,207,122,0.15)", color: "#5BE59A", fontSize: "12px", fontWeight: "800" }}>Completed</span><span style={{ fontSize: "15px", lineHeight: "1.55", color: "#B3ABA9" }}>Done and recorded in your history. Questions? Open a ticket on the order.</span></li>
</ol>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(260px, 100%), 1fr))", gap: "12px" }}>
<div style={{ padding: "18px 20px", borderRadius: "16px", background: "#131217", border: "1px solid rgba(255,255,255,0.06)", display: "flex", flexDirection: "column", gap: "4px" }}><span style={{ fontWeight: "800" }}>Bulk orders</span><span style={{ fontSize: "14px", lineHeight: "1.5", color: "#A8A0A0" }}>Many channels in one checkout, each tracked on its own.</span></div>
<div style={{ padding: "18px 20px", borderRadius: "16px", background: "#131217", border: "1px solid rgba(255,255,255,0.06)", display: "flex", flexDirection: "column", gap: "4px" }}><span style={{ fontWeight: "800" }}>Cancel one channel</span><span style={{ fontSize: "14px", lineHeight: "1.5", color: "#A8A0A0" }}>The rest of the order keeps running.</span></div>
<div style={{ padding: "18px 20px", borderRadius: "16px", background: "#131217", border: "1px solid rgba(255,255,255,0.06)", display: "flex", flexDirection: "column", gap: "4px" }}><span style={{ fontWeight: "800" }}>Fair refunds</span><span style={{ fontSize: "14px", lineHeight: "1.5", color: "#A8A0A0" }}>Undelivered parts go back to your balance.</span></div>
</div>
</div>
</section>

{/* WHICH SERVICE FITS */}
<section style={{ maxWidth: "1200px", margin: "0 auto", padding: "20px 24px 90px" }}>
<div className="yt-reveal" style={{ display: "flex", flexDirection: "column", gap: "14px", marginBottom: "32px", maxWidth: "640px" }}>
<span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.1em", color: "#FF4D5E" }}>03 — COMPARE</span>
<h2 style={{ margin: "0", fontFamily: "var(--font-bricolage), sans-serif", fontWeight: "700", fontSize: "clamp(30px, 3.6vw, 46px)", lineHeight: "1.06", letterSpacing: "-0.03em" }}>Which service fits your channel?</h2>
</div>
<div className="yt-reveal" style={{ overflowX: "auto", borderRadius: "24px", border: "1px solid rgba(255,255,255,0.08)", background: "#131217" }}>
<table style={{ width: "100%", minWidth: "760px", borderCollapse: "collapse", fontSize: "15px" }}>
<thead>
<tr style={{ textAlign: "left" }}>
<th scope="col" style={{ padding: "20px 24px", fontFamily: "var(--font-jetbrains), monospace", fontSize: "11px", fontWeight: "500", letterSpacing: "0.1em", color: "#8E8684" }}></th>
<th scope="col" style={{ padding: "20px 24px", fontWeight: "800", color: "#FF9F2E" }}>Watch time</th>
<th scope="col" style={{ padding: "20px 24px", fontWeight: "800", color: "#FF4D5E" }}>Subscribers</th>
<th scope="col" style={{ padding: "20px 24px", fontWeight: "800", color: "#F5C26B" }}>Monetization</th>
<th scope="col" style={{ padding: "20px 24px", fontWeight: "800", color: "#F5F1EE" }}>Automation</th>
</tr>
</thead>
<tbody style={{ color: "#D9D3D1" }}>
<tr style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}><th scope="row" style={{ padding: "18px 24px", textAlign: "left", fontWeight: "700", color: "#A8A0A0" }}>Main goal</th><td style={{ padding: "18px 24px" }}>4,000 public hours</td><td style={{ padding: "18px 24px" }}>1,000 subscribers</td><td style={{ padding: "18px 24px" }}>YPP readiness</td><td style={{ padding: "18px 24px" }}>A channel run for you</td></tr>
<tr style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}><th scope="row" style={{ padding: "18px 24px", textAlign: "left", fontWeight: "700", color: "#A8A0A0" }}>You send</th><td style={{ padding: "18px 24px" }}>Channel link</td><td style={{ padding: "18px 24px" }}>Channel link</td><td style={{ padding: "18px 24px" }}>Channel link</td><td style={{ padding: "18px 24px" }}>A call with our team</td></tr>
<tr style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}><th scope="row" style={{ padding: "18px 24px", textAlign: "left", fontWeight: "700", color: "#A8A0A0" }}>Channel needs</th><td style={{ padding: "18px 24px" }}>Long-form videos</td><td style={{ padding: "18px 24px" }}>A public channel</td><td style={{ padding: "18px 24px" }}>6+ videos of 8+ min</td><td style={{ padding: "18px 24px" }}>Planned with you</td></tr>
<tr style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}><th scope="row" style={{ padding: "18px 24px", textAlign: "left", fontWeight: "700", color: "#A8A0A0" }}>Bulk across channels</th><td style={{ padding: "18px 24px", color: "#5BE59A", fontWeight: "800" }}>Yes</td><td style={{ padding: "18px 24px", color: "#5BE59A", fontWeight: "800" }}>Yes</td><td style={{ padding: "18px 24px", color: "#8E8684" }}>One channel</td><td style={{ padding: "18px 24px", color: "#5BE59A", fontWeight: "800" }}>Yes</td></tr>
<tr style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}><th scope="row" style={{ padding: "18px 24px", textAlign: "left", fontWeight: "700", color: "#A8A0A0" }}>Tracked in the app</th><td style={{ padding: "18px 24px", color: "#5BE59A", fontWeight: "800" }}>Live</td><td style={{ padding: "18px 24px", color: "#5BE59A", fontWeight: "800" }}>Live</td><td style={{ padding: "18px 24px", color: "#5BE59A", fontWeight: "800" }}>Live</td><td style={{ padding: "18px 24px", color: "#5BE59A", fontWeight: "800" }}>Reports</td></tr>
</tbody>
</table>
</div>
</section>

{/* PRICES IN THE APP */}
<section style={{ padding: "0 24px 80px" }}>
<div className="yt-reveal" style={{ maxWidth: "1200px", margin: "0 auto", boxSizing: "border-box", padding: "44px 48px", borderRadius: "32px", border: "1px solid rgba(255,255,255,0.08)", background: "#131217", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "36px" }}>
<img className="yt-float" src="/brand/app-icon.png" alt="Success Studio app icon" style={{ width: "88px", height: "88px", borderRadius: "22px", border: "1px solid rgba(255,255,255,0.08)" }} />
<div style={{ flex: "1 1 420px", minWidth: "0", display: "flex", flexDirection: "column", gap: "10px" }}>
<h2 style={{ margin: "0", fontFamily: "var(--font-bricolage), sans-serif", fontWeight: "700", fontSize: "clamp(26px, 3vw, 36px)", letterSpacing: "-0.03em" }}>Prices live in the app, always current.</h2>
<p style={{ margin: "0", fontSize: "16px", lineHeight: "1.65", color: "#B3ABA9" }}>Success Studio shows the exact price for your order, adds up bulk and package orders, and confirms the total before anything leaves your balance.</p>
</div>
<a href={site.apkUrl} download className="yt-cta-glow" style={{ display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "56px", padding: "0 26px", borderRadius: "16px", background: "#E5112A", color: "#FFFFFF", fontSize: "16px", fontWeight: "800" }}>
<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 4v11"></path><path d="m7 10 5 5 5-5"></path><path d="M5 20h14"></path></svg>
Download APK
</a>
</div>
</section>

{/* GOOD TO KNOW */}
<section style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px 130px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(320px, 100%), 1fr))", gap: "16px" }}>
<div className="yt-reveal" style={{ boxSizing: "border-box", padding: "36px", borderRadius: "24px", border: "1px solid rgba(255,255,255,0.08)", background: "#0F0E12", display: "flex", flexDirection: "column", gap: "18px" }}>
<h3 style={{ margin: "0", fontFamily: "var(--font-bricolage), sans-serif", fontSize: "24px", fontWeight: "700" }}>Before you order</h3>
<ul style={{ margin: "0", paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "10px", fontSize: "15px", lineHeight: "1.6", color: "#C9C2C0" }}>
<li>Use your correct channel link, starting with youtube.com.</li>
<li>Make sure your channel meets the service requirements.</li>
<li>For monetization, have at least 6 videos of 8+ minutes.</li>
</ul>
</div>
<div className="yt-reveal-late" style={{ boxSizing: "border-box", padding: "36px", borderRadius: "24px", border: "1px solid rgba(255,255,255,0.08)", background: "#0F0E12", display: "flex", flexDirection: "column", gap: "18px" }}>
<h3 style={{ margin: "0", fontFamily: "var(--font-bricolage), sans-serif", fontSize: "24px", fontWeight: "700" }}>Cancellations &amp; refunds</h3>
<ul style={{ margin: "0", paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "10px", fontSize: "15px", lineHeight: "1.6", color: "#C9C2C0" }}>
<li>Cancel before an order enters processing.</li>
<li>If part of an order is delivered, refunds cover the undelivered part.</li>
<li>Refunds go back to your Success Studio balance.</li>
</ul>
<Link href="/legal/refund" style={{ fontWeight: "700", color: "#FF4D5E" }}>Read the refund policy</Link>
</div>
</section>
    </main>
  )
}
