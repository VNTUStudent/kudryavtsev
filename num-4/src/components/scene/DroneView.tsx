import type { CSSProperties } from 'react'
import { DRONE_WIDTH_PCT, xPct, yPct, type DronePlan } from './raid-layout'
import { ShahedSprite } from './ShahedSprite'

const SPIN_DEG = 420

function pathVars(plan: DronePlan): CSSProperties {
  return {
    '--x1': `${xPct(plan.mid.x - plan.start.x)}%`,
    '--y1': `${yPct(plan.mid.y - plan.start.y)}%`,
    '--x2': `${xPct(plan.end.x - plan.start.x)}%`,
    '--y2': `${yPct(plan.end.y - plan.start.y)}%`,
    '--tilt1': `${plan.tiltCruiseDeg.toFixed(2)}deg`,
    '--tilt2': `${plan.tiltEndDeg.toFixed(2)}deg`,
    '--spin': `${(plan.tiltCruiseDeg - SPIN_DEG).toFixed(2)}deg`,
  } as CSSProperties
}

export function DroneView({ plan }: { plan: DronePlan }) {
  const kind = plan.leaked ? 'leak' : 'hit'
  const timing = `${plan.durationMs}ms`
  const delay = `${plan.startMs}ms`
  return (
    <div
      className="pointer-events-none absolute inset-0"
      style={{ ...pathVars(plan), animation: `raid-${kind}-path ${timing} linear ${delay} both` }}
    >
      <div
        className="absolute -translate-x-1/2 -translate-y-1/2"
        style={{
          left: `${xPct(plan.start.x)}%`,
          top: `${yPct(plan.start.y)}%`,
          width: `${DRONE_WIDTH_PCT}%`,
        }}
      >
        <div
          className="relative"
          style={{
            animation: `raid-${kind}-tilt ${timing} ease-in ${delay} both, raid-${kind}-fade ${timing} linear ${delay} both`,
          }}
        >
          <ShahedSprite />
          {!plan.leaked && (
            <div
              className="absolute top-1/2 left-[78%] aspect-square w-[55%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,#fff3b0_0%,#ff8a1f_35%,rgba(220,50,10,0)_70%)]"
              style={{ animation: `raid-burn ${timing} linear ${delay} both` }}
            />
          )}
        </div>
      </div>
    </div>
  )
}
