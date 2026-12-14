import { RAID_TRACER_PULSES, RAID_TRACER_PULSE_MS } from '@/lib/sim/constants'
import type { ShotPlan } from './raid-layout'

export function TracerBurst({ shot }: { shot: ShotPlan }) {
  const animation = `raid-tracer ${RAID_TRACER_PULSE_MS}ms linear ${shot.burstMs}ms ${RAID_TRACER_PULSES} both`
  const line = {
    x1: shot.muzzle.x,
    y1: shot.muzzle.y,
    x2: shot.target.x,
    y2: shot.target.y,
    pathLength: 1,
    strokeDasharray: '0.22 2',
    strokeLinecap: 'round' as const,
    style: { animation },
  }
  return (
    <g>
      <line {...line} stroke="#ff9d2e" strokeWidth="8" opacity="0.55" />
      <line {...line} stroke="#fff3b0" strokeWidth="3" />
    </g>
  )
}
