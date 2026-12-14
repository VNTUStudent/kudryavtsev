import {
  RAID_HIT_MS,
  RAID_LEAK_MS,
  RAID_RESULT_HOLD_MS,
  RAID_STAGGER_BUDGET_MS,
  RAID_STAGGER_MAX_MS,
  RAID_TRACER_PULSES,
  RAID_TRACER_PULSE_MS,
} from '@/lib/sim/constants'
import { isLeakedDrone, type RaidReport } from '@/lib/sim/raid'
import type { FuelType } from '@/lib/sim/types'
import { PUMP_X } from './car-layout'

export interface Point {
  x: number
  y: number
}

export interface DronePlan {
  index: number
  leaked: boolean
  startMs: number
  durationMs: number
  resolveMs: number
  start: Point
  mid: Point
  end: Point
  tiltCruiseDeg: number
  tiltEndDeg: number
}

export interface ShotPlan {
  hitMs: number
  burstMs: number
  aimDeg: number
  muzzle: Point
  target: Point
}

export interface RaidPlan {
  drones: DronePlan[]
  shots: ShotPlan[]
  resultMs: number
  totalMs: number
  turretMs: number
}

export const SCENE_WIDTH = 1600
export const SCENE_HEIGHT = 700
export const TURRET_PIVOT: Point = { x: 870, y: 100 }
export const BARREL_LENGTH = 104
export const IDLE_AIM_DEG = 30
export const DRONE_WIDTH_PCT = 7.5
export const STRIKE_Y = 440

const SPAWN_X = 1730
const DIVE_RUN = 300
const FALL_DX = -120
const FALL_DY = 230
const STRIKE_JITTER = 14
const BURST_MS = RAID_TRACER_PULSES * RAID_TRACER_PULSE_MS
const RAD_TO_DEG = 180 / Math.PI

const STRIKE_PUMPS: Record<FuelType, readonly number[]> = {
  a92: [0, 1],
  a95: [2],
  diesel: [3],
}

export function xPct(x: number): number {
  return (x / SCENE_WIDTH) * 100
}

export function yPct(y: number): number {
  return (y / SCENE_HEIGHT) * 100
}

function tiltDeg(from: Point, to: Point): number {
  return -Math.atan2(to.y - from.y, from.x - to.x) * RAD_TO_DEG
}

function strikePoint(strikes: FuelType[], ordinal: number): Point {
  const fuel = strikes[ordinal] ?? 'a92'
  const pumps = STRIKE_PUMPS[fuel]
  const occurrence = strikes.slice(0, ordinal).filter((other) => other === fuel).length
  const pump = pumps[occurrence % pumps.length]
  const jitter = ((ordinal % 3) - 1) * STRIKE_JITTER
  return { x: (PUMP_X[pump] / 100) * SCENE_WIDTH + jitter, y: STRIKE_Y }
}

function leakedPlan(index: number, startMs: number, target: Point): DronePlan {
  const lane = (index * 3) % 5
  const start = { x: SPAWN_X, y: 50 + lane * 14 }
  const mid = { x: target.x + DIVE_RUN, y: 80 + lane * 12 }
  return {
    index,
    leaked: true,
    startMs,
    durationMs: RAID_LEAK_MS,
    resolveMs: startMs + RAID_LEAK_MS,
    start,
    mid,
    end: target,
    tiltCruiseDeg: tiltDeg(start, mid),
    tiltEndDeg: tiltDeg(mid, target),
  }
}

function interceptedPlan(index: number, startMs: number): DronePlan {
  const hit = { x: 1000 + ((index * 5) % 7) * 56, y: 55 + ((index * 3) % 5) * 20 }
  const start = { x: SPAWN_X, y: hit.y - 24 }
  const end = { x: hit.x + FALL_DX, y: hit.y + FALL_DY }
  return {
    index,
    leaked: false,
    startMs,
    durationMs: RAID_HIT_MS,
    resolveMs: startMs + RAID_HIT_MS / 2,
    start,
    mid: hit,
    end,
    tiltCruiseDeg: tiltDeg(start, hit),
    tiltEndDeg: tiltDeg(start, hit),
  }
}

function shotFor(drone: DronePlan): ShotPlan {
  const target = drone.mid
  const aimRad = Math.atan2(TURRET_PIVOT.y - target.y, target.x - TURRET_PIVOT.x)
  return {
    hitMs: drone.resolveMs,
    burstMs: drone.resolveMs - BURST_MS,
    aimDeg: aimRad * RAD_TO_DEG,
    muzzle: {
      x: TURRET_PIVOT.x + Math.cos(aimRad) * BARREL_LENGTH,
      y: TURRET_PIVOT.y - Math.sin(aimRad) * BARREL_LENGTH,
    },
    target,
  }
}

export function buildRaidPlan(raid: RaidReport): RaidPlan {
  const drones = Math.max(0, raid.drones)
  const stagger = drones === 0 ? 0 : Math.min(RAID_STAGGER_MAX_MS, RAID_STAGGER_BUDGET_MS / drones)
  let leakedSoFar = 0
  const plans = Array.from({ length: drones }, (_, index): DronePlan => {
    const startMs = index * stagger
    if (!isLeakedDrone(index, drones, raid.leaked)) return interceptedPlan(index, startMs)
    const target = strikePoint(raid.strikes, leakedSoFar)
    leakedSoFar += 1
    return leakedPlan(index, startMs, target)
  })
  const shots = plans.filter((plan) => !plan.leaked).map(shotFor)
  const resultMs = plans.reduce((latest, plan) => Math.max(latest, plan.resolveMs), 0)
  const lastShotMs = shots.reduce((latest, shot) => Math.max(latest, shot.hitMs), 0)
  return {
    drones: plans,
    shots,
    resultMs,
    totalMs: resultMs + RAID_RESULT_HOLD_MS,
    turretMs: lastShotMs + 1200,
  }
}
