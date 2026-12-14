import type { GetState, SetState } from './store-types'

export function createAirDefenseActions(_set: SetState, _get: GetState) {
  return {
    engageDrones: async (_drones: number): Promise<void> => {},
    rearm: (): void => {},
  }
}
