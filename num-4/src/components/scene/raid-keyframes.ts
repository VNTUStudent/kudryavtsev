import { RAID_TRACER_PULSES, RAID_TRACER_PULSE_MS } from '@/lib/sim/constants'
import { IDLE_AIM_DEG, type RaidPlan } from './raid-layout'

interface Stop {
  ms: number
  css: string
}

const AIM_LEAD_MS = 60
const AIM_WINDUP_MS = 700
const AIM_RETURN_MS = 900
const FLASH_ON_MS = RAID_TRACER_PULSE_MS / 2

export function aimAnimationName(raidId: number): string {
  return `raid-aim-${raidId}`
}

export function flashAnimationName(raidId: number): string {
  return `raid-flash-${raidId}`
}

function rotation(aimDeg: number): string {
  return `transform:rotate(${(-aimDeg).toFixed(2)}deg)`
}

function block(name: string, totalMs: number, stops: Stop[]): string {
  let previous = 0
  const body = stops
    .map((stop) => {
      const percent = Math.max(previous, Math.min(100, (stop.ms / totalMs) * 100))
      previous = percent
      return `${percent.toFixed(3)}%{${stop.css}}`
    })
    .join('')
  return `@keyframes ${name}{${body}}`
}

function aimStops(plan: RaidPlan): Stop[] {
  const idle = rotation(IDLE_AIM_DEG)
  const first = plan.shots[0]
  if (!first) return [{ ms: 0, css: idle }]
  const stops: Stop[] = [
    { ms: 0, css: idle },
    { ms: first.burstMs - AIM_WINDUP_MS, css: idle },
  ]
  for (const shot of plan.shots) {
    stops.push({ ms: shot.burstMs - AIM_LEAD_MS, css: rotation(shot.aimDeg) })
    stops.push({ ms: shot.hitMs, css: rotation(shot.aimDeg) })
  }
  const last = plan.shots[plan.shots.length - 1]
  stops.push({ ms: last.hitMs + AIM_RETURN_MS, css: idle })
  stops.push({ ms: plan.turretMs, css: idle })
  return stops
}

function flashStops(plan: RaidPlan): Stop[] {
  const stops: Stop[] = [{ ms: 0, css: 'opacity:0' }]
  for (const shot of plan.shots) {
    for (let pulse = 0; pulse < RAID_TRACER_PULSES; pulse += 1) {
      const on = shot.burstMs + pulse * RAID_TRACER_PULSE_MS
      stops.push({ ms: on - 1, css: 'opacity:0' })
      stops.push({ ms: on, css: 'opacity:1' })
      stops.push({ ms: on + FLASH_ON_MS, css: 'opacity:0' })
    }
  }
  stops.push({ ms: plan.turretMs, css: 'opacity:0' })
  return stops
}

export function turretKeyframes(raidId: number, plan: RaidPlan): string {
  return (
    block(aimAnimationName(raidId), plan.turretMs, aimStops(plan)) +
    block(flashAnimationName(raidId), plan.turretMs, flashStops(plan))
  )
}
