import type { FuelType } from '../sim/types'

export type AircraftType = 'light' | 'transport' | 'helicopter'

export interface AircraftOrder {
  aircraftType: AircraftType
  fuelType: FuelType
  liters: number
}

export interface AircraftRefuelRequest extends AircraftOrder {
  reservoirLiters: number
}

export interface AircraftRefuelResult {
  aircraftType: AircraftType
  fuelType: FuelType
  liters: number
  tariffPerLiter: number
  price: number
}

export interface IAircraftRefuelService {
  refuel(input: unknown): AircraftRefuelResult
}
