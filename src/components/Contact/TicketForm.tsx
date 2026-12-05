'use client'

import { useState, type CSSProperties, type FormEvent } from 'react'
import OrbInput from './OrbInput'
import { site } from '@/lib/site'

const PLACEHOLDERS = [
  'Where is my order?',
  'How do I top up with EasyPaisa?',
  'Can I cancel one channel in a bulk order?',
  'I need an update on my refund',
]

const label: CSSProperties = { display: 'flex', flexDirection: 'column', gap: 8, fontSize: 13, fontWeight: 700, color: '#C9C2C0' }
const field: CSSProperties = {
  minHeight: 50,
  boxSizing: 'border-box',
  padding: '0 16px',
  borderRadius: 14,
  border: '1px solid rgba(255,255,255,0.12)',
  background: '#0B0A0D',
  color: '#F5F1EE',
  font: 'inherit',
  fontWeight: 500,
  fontSize: 15,
}

type Kind = 'Query' | 'Complaint'

export default function TicketForm() {
  const [kind, setKind] = useState<Kind>('Query')
  const [subject, setSubject] = useState('')
  const [name, setName] = useState('')
  const [whatsapp, setWhatsapp] = useState('')
  const [email, setEmail] = useState('')
  const [orderId, setOrderId] = useState('')
  const [details, setDetails] = useState('')
  const [busy, setBusy] = useState<'email' | 'whatsapp' | null>(null)
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null)

  const send = async (channel: 'email' | 'whatsapp') => {
    if (busy) return
    setBusy(channel)
    setStatus(null)
    const message = [
      subject,
      '',
      details,
      kind === 'Complaint' && orderId ? `Order ID: ${orderId}` : '',
      whatsapp ? `WhatsApp: ${whatsapp}` : '',
    ]
      .filter(Boolean)
      .join('\n')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          message,
          topics: kind,
          channel: channel === 'whatsapp' ? 'both' : 'email',
        }),
      })
      const data = (await res.json()) as {
        error?: string
        warning?: string
        whatsappUrl?: string
        mailtoUrl?: string
        emailSent?: boolean
      }
      if (channel === 'whatsapp' && data.whatsappUrl) {
        window.open(data.whatsappUrl, '_blank', 'noopener,noreferrer')
      }
      if (!res.ok) {
        setStatus({ ok: false, text: data.error || 'Could not send. Please try again.' })
        return
      }
      if (channel === 'email' && !data.emailSent && data.mailtoUrl) {
        window.location.href = data.mailtoUrl
      }
      setStatus({
        ok: true,
        text:
          channel === 'email'
            ? data.emailSent
              ? `Ticket sent. We will reply to ${email}.`
              : data.warning || `Opening your email app addressed to ${site.email}. Press Send to deliver.`
            : 'Opening WhatsApp with your ticket.',
      })
      setSubject('')
      setDetails('')
      setOrderId('')
    } catch {
      setStatus({ ok: false, text: 'Network error. Check your connection and try again.' })
    } finally {
      setBusy(null)
    }
  }

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    void send('email')
  }

  const toggle = (k: Kind): CSSProperties => ({
    minHeight: 44,
    border: 0,
    borderRadius: 12,
    background: kind === k ? '#E5112A' : 'transparent',
    color: kind === k ? '#FFFFFF' : '#C9C2C0',
    font: 'inherit',
    fontWeight: kind === k ? 800 : 700,
    cursor: 'pointer',
  })

  return (
    <form
      id="ticket"
      onSubmit={onSubmit}
      className="yt-reveal-late"
      style={{
        flex: '1 1 500px',
        minWidth: 0,
        boxSizing: 'border-box',
        padding: 'clamp(24px, 4vw, 40px)',
        borderRadius: 32,
        background: '#131217',
        border: '1px solid rgba(255,255,255,0.09)',
        display: 'flex',
        flexDirection: 'column',
        gap: 22,
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <h2 style={{ margin: 0, fontFamily: 'var(--font-bricolage), sans-serif', fontSize: 30, fontWeight: 700, letterSpacing: '-0.02em' }}>
          Open a support ticket
        </h2>
        <p style={{ margin: 0, fontSize: 15, color: '#A8A0A0' }}>Start with one line. We reply by email or WhatsApp.</p>
      </div>

      <OrbInput value={subject} onChange={setSubject} placeholders={PLACEHOLDERS} label="What do you need help with?" />

      <fieldset style={{ margin: 0, padding: 0, border: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
        <legend style={{ padding: 0, marginBottom: 8, fontSize: 13, fontWeight: 700, color: '#C9C2C0' }}>Ticket type</legend>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 6, padding: 6, borderRadius: 16, background: '#0B0A0D', border: '1px solid rgba(255,255,255,0.08)' }}>
          <button type="button" aria-pressed={kind === 'Query'} onClick={() => setKind('Query')} style={toggle('Query')}>
            Query
          </button>
          <button type="button" aria-pressed={kind === 'Complaint'} onClick={() => setKind('Complaint')} style={toggle('Complaint')}>
            Complaint
          </button>
        </div>
      </fieldset>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(200px, 100%), 1fr))', gap: 16 }}>
        <label style={label}>
          Your name
          <input required type="text" placeholder="Full name" value={name} onChange={(e) => setName(e.target.value)} style={field} />
        </label>
        <label style={label}>
          WhatsApp number
          <input type="tel" placeholder="03XX XXXXXXX" value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} style={field} />
        </label>
      </div>
      <label style={label}>
        Email
        <input required type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} style={field} />
      </label>
      {kind === 'Complaint' ? (
        <label className="yt-panel-in" style={label}>
          Order ID (if any)
          <input type="text" placeholder="e.g. YT-10482" value={orderId} onChange={(e) => setOrderId(e.target.value)} style={field} />
        </label>
      ) : null}
      <label style={label}>
        Details
        <textarea
          rows={4}
          placeholder="Anything else we should know"
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          style={{ ...field, padding: '14px 16px', resize: 'vertical' }}
        />
      </label>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(200px, 100%), 1fr))', gap: 10 }}>
        <button
          type="submit"
          disabled={busy !== null}
          className="yt-cta-glow"
          style={{ minHeight: 58, border: 0, borderRadius: 999, background: 'linear-gradient(145deg, #F0253B, #C40E22)', color: '#FFFFFF', font: 'inherit', fontSize: 16, fontWeight: 800, cursor: 'pointer', opacity: busy === 'email' ? 0.7 : 1 }}
        >
          {busy === 'email' ? 'Sending…' : 'Send ticket'}
        </button>
        <button
          type="button"
          disabled={busy !== null}
          onClick={(e) => {
            const form = e.currentTarget.form
            if (form && !form.reportValidity()) return
            void send('whatsapp')
          }}
          className="yt-glass"
          style={{ minHeight: 58, borderRadius: 999, color: '#F5F1EE', font: 'inherit', fontSize: 16, fontWeight: 700, cursor: 'pointer' }}
        >
          {busy === 'whatsapp' ? 'Opening…' : 'Send on WhatsApp'}
        </button>
      </div>
      {status ? (
        <p role="status" style={{ margin: 0, fontSize: 14, color: status.ok ? '#5BE59A' : '#FF8C99' }}>
          {status.text}
        </p>
      ) : null}
    </form>
  )
}
