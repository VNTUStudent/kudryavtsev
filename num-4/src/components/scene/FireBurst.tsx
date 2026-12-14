import { xPct, yPct, type Point } from './raid-layout'

export function FireBurst({
  point,
  delayMs,
  sizePct,
}: {
  point: Point
  delayMs: number
  sizePct: number
}) {
  return (
    <div
      className="pointer-events-none absolute aspect-square -translate-x-1/2 -translate-y-1/2"
      style={{ left: `${xPct(point.x)}%`, top: `${yPct(point.y)}%`, width: `${sizePct}%` }}
    >
      <div
        className="absolute inset-0 rounded-full bg-[radial-gradient(circle,#fff6c2_0%,#ffb12e_30%,#f0561a_58%,rgba(120,20,10,0)_72%)]"
        style={{ animation: `raid-fireball 900ms ease-out ${delayMs}ms both` }}
      />
      <div
        className="absolute inset-[22%] rounded-full bg-[radial-gradient(circle,#ffffff_0%,rgba(255,244,200,0.8)_40%,transparent_70%)]"
        style={{ animation: `raid-core-flash 260ms ease-out ${delayMs}ms both` }}
      />
    </div>
  )
}
