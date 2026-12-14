import type { AirDefenseResult } from '../api/air-defense-contract'
import type { FuelType } from './types'

export interface RaidReport {
  id: number
  drones: number
  intercepted: number
  leaked: number
  strikes: FuelType[]
}

export function createRaidReport(previous: RaidReport | null, result: AirDefenseResult): RaidReport {
  return {
    id: (previous?.id ?? 0) + 1,
    drones: result.drones,
    intercepted: result.intercepted,
    leaked: result.leaked,
    strikes: [...result.strikes],
  }
}

export function isLeakedDrone(index: number, drones: number, leaked: number): boolean {
  if (drones <= 0) return false
  return Math.floor(((index + 1) * leaked) / drones) > Math.floor((index * leaked) / drones)
}
