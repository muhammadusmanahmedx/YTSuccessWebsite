type ProofSlotProps = {
  title: string
  caption?: string
  pending?: boolean
  className?: string
}

/** Visual frame for screenshots you will drop into /public/results/ */
export default function ProofSlot({
  title,
  caption,
  pending = true,
  className = '',
}: ProofSlotProps) {
  return (
    <div
      className={`relative flex aspect-[16/10] flex-col items-center justify-center overflow-hidden rounded-2xl border border-dashed border-white/15 bg-[linear-gradient(145deg,rgba(245,32,39,0.08),rgba(11,7,7,0.9)_45%,rgba(255,176,32,0.06))] ${className}`}
    >
      <div className="pointer-events-none absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:28px_28px]" />
      <p className="relative z-10 px-4 text-center text-sm font-semibold text-white/90">
        {title}
      </p>
      {caption ? (
        <p className="relative z-10 mt-2 max-w-[16rem] px-4 text-center text-xs text-muted-foreground">
          {caption}
        </p>
      ) : null}
      {pending ? (
        <span className="relative z-10 mt-4 rounded-full border border-amber/30 bg-amber/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-amber">
          Awaiting your screenshot
        </span>
      ) : null}
    </div>
  )
}
