const PULSE_MS = 900
const FADE_TAIL_MS = 600

export function RaidAlert({ durationMs }: { durationMs: number }) {
  const total = durationMs + FADE_TAIL_MS
  return (
    <div
      className="pointer-events-none absolute inset-0 z-[36]"
      style={{ animation: `raid-alert-envelope ${total}ms linear both` }}
    >
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(200,20,20,0.06)_40%,rgba(200,20,20,0.6))]"
        style={{ animation: `raid-alert-pulse ${PULSE_MS}ms ease-in-out ${Math.ceil(total / PULSE_MS)}` }}
      />
    </div>
  )
}
