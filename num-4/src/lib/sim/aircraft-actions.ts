import type { AircraftOrder } from '../api/aircraft-contract'
import type { GetState, SetState } from './store-types'

export function createAircraftActions(_set: SetState, _get: GetState) {
  return {
    refuelAircraft: async (_order: AircraftOrder): Promise<void> => {},
  }
}
