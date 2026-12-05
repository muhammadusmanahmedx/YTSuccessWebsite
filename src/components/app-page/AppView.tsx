'use client'

import { Fragment, type CSSProperties } from 'react'
import { site } from '@/lib/site'
import { useInstallDemo } from './useInstallDemo'

/* eslint-disable @next/next/no-img-element */
export default function AppView() {
  const v = useInstallDemo()
  return (
    <main>




{/* HERO */}
<section style={{ position: "relative", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
<div style={{ position: "relative", maxWidth: "960px", margin: "0 auto", padding: "72px 24px 72px", display: "flex", flexDirection: "column", alignItems: "center", gap: "24px", textAlign: "center" }}>
<img className="yt-load" src="/brand/app-icon.png" alt="Success Studio app icon" style={{ width: "112px", height: "112px", borderRadius: "28px", border: "1px solid rgba(255,255,255,0.1)" }} />
<span className="yt-load" style={{ "--d": ".05s", fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.1em", color: "#FF9F2E" } as CSSProperties}>THE OFFICIAL YT SUCCESS STUDIO APP</span>
<h1 className="yt-load" style={{ "--d": ".1s", margin: "0", fontFamily: "var(--font-bricolage), sans-serif", fontWeight: "800", fontSize: "clamp(40px, 5.6vw, 76px)", lineHeight: "1", letterSpacing: "-0.045em" } as CSSProperties}>Get Success Studio <span style={{ color: "#FF4D5E" }}>for Android.</span></h1>
<p className="yt-load" style={{ "--d": ".14s", margin: "0", maxWidth: "600px", fontSize: "18px", lineHeight: "1.65", color: "#B3ABA9" } as CSSProperties}>Order watch time, subscribers and monetization, top up your balance, and track every channel, all from your phone. Join 5,836+ customers already using it.</p>
<a href={site.apkUrl} download className="yt-cta-glow yt-load" style={{ "--d": ".18s", display: "inline-flex", alignItems: "center", gap: "12px", minHeight: "64px", padding: "0 34px 0 26px", borderRadius: "18px", background: "#E5112A", color: "#FFFFFF" } as CSSProperties}>
<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 4v11"></path><path d="m7 10 5 5 5-5"></path><path d="M5 20h14"></path></svg>
<span style={{ fontSize: "19px", fontWeight: "800" }}>Download APK</span>
</a>
<dl className="yt-load" style={{ "--d": ".22s", margin: "6px 0 0", display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "10px" } as CSSProperties}>
<div style={{ padding: "10px 16px", borderRadius: "14px", background: "#131217", border: "1px solid rgba(255,255,255,0.08)", display: "flex", gap: "8px", fontSize: "14px" }}><dt style={{ color: "#8E8684" }}>Version</dt><dd style={{ margin: "0", fontWeight: "700" }}>1.0.25</dd></div>
<div style={{ padding: "10px 16px", borderRadius: "14px", background: "#131217", border: "1px solid rgba(255,255,255,0.08)", display: "flex", gap: "8px", fontSize: "14px" }}><dt style={{ color: "#8E8684" }}>Size</dt><dd style={{ margin: "0", fontWeight: "700" }}>about 80 MB</dd></div>
<div style={{ padding: "10px 16px", borderRadius: "14px", background: "#131217", border: "1px solid rgba(255,255,255,0.08)", display: "flex", gap: "8px", fontSize: "14px" }}><dt style={{ color: "#8E8684" }}>Price</dt><dd style={{ margin: "0", fontWeight: "700" }}>Free</dd></div>
<div style={{ padding: "10px 16px", borderRadius: "14px", background: "#131217", border: "1px solid rgba(255,255,255,0.08)", display: "flex", gap: "8px", fontSize: "14px" }}><dt style={{ color: "#8E8684" }}>Publisher</dt><dd style={{ margin: "0", fontWeight: "700" }}>YT Success Studio (Pvt) Ltd.</dd></div>
</dl>
<p style={{ margin: "0", fontSize: "13px", color: "#8E8684" }}>Google Play listing coming soon. iPhone version not available yet.</p>
</div>
<div className="yt-reveal" style={{ position: "relative", maxWidth: "960px", margin: "0 auto", padding: "0 24px 80px" }}>
<img src="/brand/app-showcase.png" alt="Success Studio screens: home with balance, and order forms" style={{ display: "block", width: "100%", height: "auto", borderRadius: "28px", border: "1px solid rgba(255,255,255,0.08)" }} />
</div>
</section>

{/* INSTALL WALKTHROUGH */}
<section id="install" style={{ maxWidth: "1200px", margin: "0 auto", padding: "110px 24px" }}>
<div className="yt-reveal" style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "48px", maxWidth: "680px" }}>
<span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.1em", color: "#FF4D5E" }}>01 — INSTALL IN A MINUTE</span>
<h2 style={{ margin: "0", fontFamily: "var(--font-bricolage), sans-serif", fontWeight: "700", fontSize: "clamp(34px, 4.2vw, 54px)", lineHeight: "1.04", letterSpacing: "-0.035em" }}>Watch how to install the APK.</h2>
<p style={{ margin: "0", fontSize: "17px", lineHeight: "1.65", color: "#B3ABA9" }}>Four taps on your Android phone. Follow along, then do the same.</p>
</div>
<div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "56px" }}>

{/* steps */}
<ol style={{ flex: "1 1 420px", minWidth: "0", listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "12px" }}>
{v.steps.map((s, sIndex) => (<Fragment key={sIndex}>
<li className="yt-step" style={{ position: "relative", overflow: "hidden", boxSizing: "border-box", padding: "20px 22px", borderRadius: "20px", background: s.bg, border: `1px solid ${s.border}`, display: "flex", gap: "16px", opacity: s.opacity }}>
<span style={{ flex: "none", display: "inline-flex", width: "40px", height: "40px", alignItems: "center", justifyContent: "center", borderRadius: "999px", background: s.badgeBg, color: s.badgeColor, fontWeight: "800", fontSize: "15px" }}>{s.badge}</span>
<span style={{ display: "flex", flexDirection: "column", gap: "4px" }}><span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "11px", letterSpacing: "0.1em", color: "#FF9F2E" }}>STEP {s.n}</span><span style={{ fontSize: "18px", fontWeight: "800" }}>{s.title}</span><span style={{ fontSize: "15px", lineHeight: "1.55", color: "#B3ABA9" }}>{s.desc}</span></span>
<span style={{ position: "absolute", left: "0", bottom: "0", height: "3px", width: s.progress, background: "#FF4D5E" }} className="yt-fill"></span>
</li>
</Fragment>))}
<li style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "8px" }}>
<a href={site.apkUrl} download className="yt-cta-glow" style={{ display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "54px", padding: "0 24px", borderRadius: "16px", background: "#E5112A", color: "#FFFFFF", fontWeight: "800" }}><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 4v11"></path><path d="m7 10 5 5 5-5"></path><path d="M5 20h14"></path></svg>Download APK</a>
<button type="button" onClick={v.replay} className="yt-glass" style={{ display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "54px", padding: "0 22px", borderRadius: "16px", color: "#F5F1EE", font: "inherit", fontWeight: "700", cursor: "pointer" }}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"></path><path d="M3 3v5h5"></path></svg>Replay</button>
</li>
</ol>

{/* phone */}
<div ref={v.demoRef} className="yt-reveal-late" style={{ flex: "0 1 320px", margin: "0 auto", position: "relative", width: "300px", height: "600px", boxSizing: "border-box", borderRadius: "46px", border: "8px solid #222027", background: "#0F0E12", overflow: "hidden", boxShadow: "0 40px 80px -40px rgba(0,0,0,0.9)" }}>
<div aria-hidden="true" style={{ position: "absolute", left: "50%", top: "10px", width: "80px", height: "22px", marginLeft: "-40px", borderRadius: "999px", background: "#000000", zIndex: "30" }}></div>

{/* scene 1: website */}
{v.scene1 && (<>
<div className="yt-panel-in" style={{ position: "absolute", inset: "0", display: "flex", flexDirection: "column" }}>
<div style={{ margin: "46px 14px 0", padding: "10px 14px", borderRadius: "999px", background: "#1C1A21", fontSize: "12px", color: "#A8A0A0", display: "flex", alignItems: "center", gap: "8px" }}><svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#5BE59A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="11" width="14" height="10" rx="2"></rect><path d="M8 11V7a4 4 0 0 1 8 0v4"></path></svg>ytsuccessstudio.com</div>
<div style={{ flex: "1", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "14px", padding: "0 22px", textAlign: "center" }}>
<img src="/brand/app-icon.png" alt="" style={{ width: "72px", height: "72px", borderRadius: "18px" }} />
<span style={{ fontFamily: "var(--font-bricolage), sans-serif", fontSize: "22px", fontWeight: "700" }}>Success Studio</span>
<span style={{ fontSize: "12px", color: "#A8A0A0" }}>Version 1.0.25 · about 80 MB</span>
{v.btnIdle && (<><span style={{ display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "46px", padding: "0 22px", borderRadius: "14px", background: "#E5112A", color: "#FFFFFF", fontWeight: "800", fontSize: "14px", transform: `scale(${v.btnScale})`, transition: "transform .15s ease" }}><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M12 4v11"></path><path d="m7 10 5 5 5-5"></path><path d="M5 20h14"></path></svg>Download APK</span></>)}
{v.btnBusy && (<><span className="yt-pop" style={{ display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "46px", padding: "0 20px", borderRadius: "14px", background: "#1C1A21", border: "1px solid rgba(255,255,255,0.12)", color: "#FFFFFF", fontWeight: "800", fontSize: "14px" }}><svg className="yt-spinner" aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="rgba(255,255,255,0.15)" strokeWidth="3"></circle><path d="M21 12a9 9 0 0 0-9-9" stroke="#FF4D5E" strokeWidth="3" strokeLinecap="round"></path></svg>Downloading…</span></>)}
</div>
</div>
</>)}

{/* scene 2: download notification */}
{v.scene2 && (<>
<div style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, #17151B, #0F0E12)" }}>
<div style={{ margin: "46px 14px 0", fontSize: "12px", color: "#8E8684", display: "flex", justifyContent: "space-between" }}><span>Notifications</span><span>Clear all</span></div>
<div className="yt-slide-down" style={{ margin: "10px 12px 0", padding: "14px", borderRadius: "18px", background: "#24212A", border: "1px solid rgba(255,255,255,0.08)", display: "flex", flexDirection: "column", gap: "10px", transform: `scale(${v.cardScale})`, transition: "transform .15s ease" }}>
<div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
<span style={{ flex: "none", display: "inline-flex", width: "34px", height: "34px", alignItems: "center", justifyContent: "center", borderRadius: "10px", background: v.dlIconBg, color: v.dlIconColor }}>
{v.dlBusy && (<><svg className="yt-arrow-drop" aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 4v12"></path><path d="m7 11 5 5 5-5"></path></svg></>)}
{v.dlDone && (<><svg className="yt-pop" aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 5 5 9-10"></path></svg></>)}
</span>
<span style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column" }}><span style={{ fontSize: "13px", fontWeight: "800" }}>success-studio.apk</span><span style={{ fontSize: "11px", color: "#A8A0A0" }}>{v.dlText}</span></span>
</div>
<div style={{ height: "5px", borderRadius: "5px", background: "rgba(255,255,255,0.08)", overflow: "hidden" }}><div className="yt-fill" style={{ height: "5px", width: v.dlPct, borderRadius: "5px", background: v.dlBar }}></div></div>
</div>
</div>
</>)}

{/* scene 3: allow from this source */}
{v.scene3 && (<>
<div className="yt-panel-in" style={{ position: "absolute", inset: "0", background: "#0F0E12", display: "flex", flexDirection: "column" }}>
<div style={{ margin: "46px 18px 0", display: "flex", alignItems: "center", gap: "10px", fontSize: "17px", fontWeight: "800" }}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"></path></svg>Install unknown apps</div>
<div style={{ margin: "22px 14px 0", padding: "16px", borderRadius: "16px", background: "#1C1A21", display: "flex", alignItems: "center", gap: "12px" }}>
<span style={{ display: "inline-flex", width: "36px", height: "36px", alignItems: "center", justifyContent: "center", borderRadius: "999px", background: "#2B2930", color: "#C9C2C0" }}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"></circle><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"></path></svg></span>
<span style={{ display: "flex", flexDirection: "column" }}><span style={{ fontWeight: "800", fontSize: "14px" }}>Your browser</span><span style={{ fontSize: "11px", color: "#A8A0A0" }}>Wants to install Success Studio</span></span>
</div>
<div style={{ margin: "12px 14px 0", padding: "16px", borderRadius: "16px", background: "#1C1A21", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
<span style={{ display: "flex", flexDirection: "column" }}><span style={{ fontWeight: "800", fontSize: "14px" }}>Allow from this source</span><span style={{ fontSize: "11px", color: v.allowColor }}>{v.allowText}</span></span>
<span className="yt-toggle-track" style={{ position: "relative", flex: "none", width: "46px", height: "26px", borderRadius: "999px", background: v.trackBg }}><span className="yt-toggle-knob" style={{ position: "absolute", top: "3px", left: v.knobLeft, width: "20px", height: "20px", borderRadius: "999px", background: "#FFFFFF" }}></span></span>
</div>
<p style={{ margin: "18px 22px 0", fontSize: "12px", lineHeight: "1.6", color: "#8E8684" }}>Android asks this once. Allow it, then go back to the install.</p>
</div>
</>)}

{/* scene 4: install dialog */}
{v.scene4 && (<>
<div style={{ position: "absolute", inset: "0", background: "rgba(0,0,0,0.55)", display: "flex", alignItems: "flex-end" }}>
<div className="yt-slide-down" style={{ boxSizing: "border-box", width: "100%", margin: "0 8px 12px", padding: "22px", borderRadius: "26px", background: "#1C1A21", display: "flex", flexDirection: "column", alignItems: "center", gap: "12px", textAlign: "center" }}>
<img src="/brand/app-icon.png" alt="" style={{ width: "60px", height: "60px", borderRadius: "16px" }} />
<span style={{ fontFamily: "var(--font-bricolage), sans-serif", fontSize: "19px", fontWeight: "700" }}>Success Studio</span>
{v.askInstall && (<>
<span style={{ fontSize: "13px", color: "#B3ABA9" }}>Do you want to install this app?</span>
<span style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "8px", width: "100%", marginTop: "6px" }}><span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", minHeight: "42px", borderRadius: "12px", background: "#2B2930", fontWeight: "700", fontSize: "14px" }}>Cancel</span><span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", minHeight: "42px", borderRadius: "12px", background: "#2ECF7A", color: "#0B0A0D", fontWeight: "800", fontSize: "14px", transform: `scale(${v.installScale})`, transition: "transform .15s ease" }}>Install</span></span>
</>)}
{v.installing && (<>
<span style={{ fontSize: "13px", color: "#B3ABA9" }}>Installing…</span>
<div style={{ width: "100%", height: "6px", borderRadius: "6px", background: "rgba(255,255,255,0.08)", overflow: "hidden" }}><div className="yt-fill" style={{ height: "6px", width: v.instPct, borderRadius: "6px", background: "#2ECF7A" }}></div></div>
</>)}
{v.installed && (<>
<span className="yt-pop" style={{ display: "inline-flex", alignItems: "center", gap: "8px", fontSize: "14px", fontWeight: "800", color: "#5BE59A" }}><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 5 5 9-10"></path></svg>App installed</span>
<span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: "100%", minHeight: "42px", marginTop: "4px", borderRadius: "12px", background: "#E5112A", color: "#FFFFFF", fontWeight: "800", fontSize: "14px", transform: `scale(${v.openScale})`, transition: "transform .15s ease" }}>Open</span>
</>)}
</div>
</div>
</>)}

{/* cursor */}
<span className="yt-cursor" aria-hidden="true" style={{ left: `${v.cx}px`, top: `${v.cy}px` }}>
{v.clicking && (<><span className="yt-click-ring"></span></>)}
<svg width="26" height="26" viewBox="0 0 24 24"><path d="M5 3l14 7.5-6.2 1.7L10 18.5z" fill="#FFFFFF" stroke="#0B0A0D" strokeWidth="1.4" strokeLinejoin="round"></path></svg>
</span>
</div>
</div>
</section>

{/* HELP */}
<section style={{ borderTop: "1px solid rgba(255,255,255,0.07)", background: "#0F0E12" }}>
<div style={{ maxWidth: "1200px", margin: "0 auto", padding: "110px 24px", display: "flex", flexWrap: "wrap", gap: "48px" }}>
<div className="yt-reveal" style={{ flex: "1 1 320px", display: "flex", flexDirection: "column", gap: "16px" }}>
<span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.1em", color: "#FF4D5E" }}>02 — TROUBLESHOOTING</span>
<h2 style={{ margin: "0", fontFamily: "var(--font-bricolage), sans-serif", fontWeight: "700", fontSize: "clamp(32px, 3.8vw, 48px)", lineHeight: "1.05", letterSpacing: "-0.035em" }}>Install not working?</h2>
<p style={{ margin: "0", fontSize: "16px", lineHeight: "1.65", color: "#B3ABA9" }}>Still stuck? <a href="https://wa.me/923330537972" style={{ color: "#FF4D5E", fontWeight: "700" }}>WhatsApp us</a> and we will walk you through it.</p>
</div>
<div className="yt-reveal-late" style={{ flex: "2 1 560px", minWidth: "0", display: "flex", flexDirection: "column" }}>
<details open style={{ borderTop: "1px solid rgba(255,255,255,0.1)", padding: "22px 0" }}><summary style={{ cursor: "pointer", fontSize: "18px", fontWeight: "700" }}>Google Play Protect shows a warning</summary><p style={{ margin: "12px 0 0", fontSize: "16px", lineHeight: "1.7", color: "#B3ABA9" }}>This appears for apps installed outside the Play Store. Tap “More details”, then “Install anyway”. Only do this for the file downloaded from this website.</p></details>
<details style={{ borderTop: "1px solid rgba(255,255,255,0.1)", padding: "22px 0" }}><summary style={{ cursor: "pointer", fontSize: "18px", fontWeight: "700" }}>“App not installed”</summary><p style={{ margin: "12px 0 0", fontSize: "16px", lineHeight: "1.7", color: "#B3ABA9" }}>Make sure your phone has enough free space, then download the file again. If an older copy came from somewhere else, uninstall it first.</p></details>
<details style={{ borderTop: "1px solid rgba(255,255,255,0.1)", padding: "22px 0" }}><summary style={{ cursor: "pointer", fontSize: "18px", fontWeight: "700" }}>I can't find the downloaded file</summary><p style={{ margin: "12px 0 0", fontSize: "16px", lineHeight: "1.7", color: "#B3ABA9" }}>Open your Files app and look in Downloads for success-studio.apk.</p></details>
<details style={{ borderTop: "1px solid rgba(255,255,255,0.1)", borderBottom: "1px solid rgba(255,255,255,0.1)", padding: "22px 0" }}><summary style={{ cursor: "pointer", fontSize: "18px", fontWeight: "700" }}>How do I update the app?</summary><p style={{ margin: "12px 0 0", fontSize: "16px", lineHeight: "1.7", color: "#B3ABA9" }}>Download the latest APK from this page and install it over the old one. Your account and balance stay as they are.</p></details>
</div>
</div>
</section>
    </main>
  )
}
