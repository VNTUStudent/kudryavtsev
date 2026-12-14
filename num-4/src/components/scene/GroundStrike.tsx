import { RAID_STRIKE_LINGER_MS } from '@/lib/sim/constants'
import { FireBurst } from './FireBurst'
import { xPct, yPct, type DronePlan } from './raid-layout'

const FLAMES = [
  { offset: -1.4, width: 3.2, delay: 0 },
  { offset: 0.3, width: 4.2, delay: 110 },
  { offset: 1.7, width: 3, delay: 210 },
]
const SMOKE_PUFFS = [
  { offset: -1.2, delay: 200, size: 5 },
  { offset: 0.8, delay: 600, size: 6 },
  { offset: -0.3, delay: 1000, size: 5.5 },
  { offset: 1.1, delay: 1500, size: 5 },
]
const FIRE_BASE_Y = 470
const FLAME_FLICKER_ITERATIONS = 12

function Flame({
  left,
  width,
  delay,
}: {
  left: number
  width: number
  delay: number
}) {
  return (
    <div
      className="absolute -translate-x-1/2 -translate-y-full"
      style={{ left: `${left}%`, top: `${yPct(FIRE_BASE_Y)}%`, width: `${width}%` }}
    >
    <svg
      viewBox="0 0 60 70"
      className="block h-auto w-full"
      style={{
        transformOrigin: '50% 100%',
        animation: `raid-flame 280ms ease-in-out ${delay}ms ${FLAME_FLICKER_ITERATIONS}`,
      }}
    >
      <path
        d="M30 2 C44 22 56 34 52 52 C49 64 38 68 30 68 C20 68 9 64 8 52 C5 36 20 26 30 2 Z"
        fill="#f0561a"
      />
      <path d="M30 24 C40 38 46 46 43 56 C41 63 35 66 30 66 C24 66 18 63 17 56 C15 46 24 38 30 24 Z" fill="#ffb12e" />
      <path d="M30 42 C35 50 37 56 34 62 C33 65 31 66 30 66 C28 66 26 65 26 62 C24 56 27 50 30 42 Z" fill="#fff3b0" />
    </svg>
    </div>
  )
}

export function GroundStrike({ plan }: { plan: DronePlan }) {
  const left = xPct(plan.end.x)
  return (
    <>
      <FireBurst point={plan.end} delayMs={plan.resolveMs} sizePct={13} />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          animation: `raid-linger ${RAID_STRIKE_LINGER_MS}ms linear ${plan.resolveMs + 200}ms both`,
        }}
      >
        {FLAMES.map((flame) => (
          <Flame key={flame.offset} left={left + flame.offset} width={flame.width} delay={flame.delay} />
        ))}
      </div>
      {SMOKE_PUFFS.map((puff) => (
        <div
          key={puff.delay}
          className="pointer-events-none absolute aspect-square -translate-x-1/2 -translate-y-1/2"
          style={{
            left: `${left + puff.offset}%`,
            top: `${yPct(FIRE_BASE_Y - 40)}%`,
            width: `${puff.size}%`,
          }}
        >
          <div
            className="h-full w-full rounded-full bg-[radial-gradient(circle,rgba(60,60,64,0.85),rgba(30,30,34,0.5)_60%,transparent_75%)]"
            style={{ animation: `raid-smoke 3000ms ease-out ${plan.resolveMs + puff.delay}ms both` }}
          />
        </div>
      ))}
    </>
  )
}
