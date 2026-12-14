import { toast } from 'sonner'
import { apiClient } from '../api/api-client'
import type {
  AircraftOrder,
  AircraftRefuelRequest,
  AircraftRefuelResult,
} from '../api/aircraft-contract'
import { AIRCRAFT_SPECS, FUEL_LABELS } from './constants'
import { fmtLiters, fmtMoney } from './format'
import { callApi } from './call-api'
import { appendJournal } from './logging/journal'
import type { GetState, SetState } from './store-types'

export function createAircraftActions(set: SetState, get: GetState) {
  return {
    refuelAircraft: async (order: AircraftOrder): Promise<void> => {
      const request: AircraftRefuelRequest = {
        ...order,
        reservoirLiters: Math.floor(get().reservoirs[order.fuelType]),
      }
      const result = await callApi<AircraftRefuelResult>(
        set,
        '/api/aircraft/refuel',
        () => apiClient.post('/api/aircraft/refuel', request),
        (state, served) => {
          state.reservoirs[served.fuelType] = Math.max(
            0,
            state.reservoirs[served.fuelType] - served.liters
          )
          state.balance += served.price
          state.journal = appendJournal(state.journal, {
            kind: 'aircraft-refueled',
            tick: state.tick,
            aircraftType: served.aircraftType,
            fuelType: served.fuelType,
            liters: served.liters,
            price: served.price,
          })
        }
      )
      if (result !== null) {
        toast.success(`Заправлено: ${AIRCRAFT_SPECS[result.aircraftType].label}`, {
          description: `${FUEL_LABELS[result.fuelType]} · ${fmtLiters(result.liters)} · ${fmtMoney(result.price)}`,
        })
      }
    },
  }
}
