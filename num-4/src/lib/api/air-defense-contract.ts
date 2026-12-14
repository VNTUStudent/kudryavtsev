import type { FuelType } from '../sim/types'

export interface AirDefenseRequest {
  drones: number
  ammo: number
  seed: number
}

export interface AirDefenseResult {
  drones: number
  intercepted: number
  leaked: number
  ammoUsed: number
  strikes: FuelType[]
  damageFee: number
}

export interface IAirDefenseService {
  engage(input: unknown): AirDefenseResult
}
