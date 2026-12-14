import { toast } from 'sonner'
import { apiClient } from '../api/api-client'
import type { AirDefenseRequest, AirDefenseResult } from '../api/air-defense-contract'
import { callApi } from './call-api'
import {
  AMMO_MAX,
  AMMO_PACK,
  AMMO_PACK_COST,
  DRONE_DAMAGE_LITERS,
  SEED_RANGE,
} from './constants'
import { fmtMoney } from './format'
import { appendJournal } from './logging/journal'
import { createRaidReport } from './raid'
import type { GetState, SetState, SimStore } from './store-types'

const ENDPOINT = '/api/air-defense/engage'

function applyEngagement(state: SimStore, result: AirDefenseResult): void {
  state.ammo = Math.max(0, state.ammo - result.ammoUsed)
  for (const fuel of result.strikes) {
    state.reservoirs[fuel] = Math.max(0, state.reservoirs[fuel] - DRONE_DAMAGE_LITERS)
  }
  state.balance -= result.damageFee
  state.raid = createRaidReport(state.raid, result)
  state.journal = appendJournal(state.journal, {
    kind: 'drones-engaged',
    tick: state.tick,
    drones: result.drones,
    intercepted: result.intercepted,
    leaked: result.leaked,
    ammoUsed: result.ammoUsed,
    damageFee: result.damageFee,
  })
}

function rearmRefusal(state: SimStore): string | null {
  if (state.gameOver) return 'Гру завершено'
  if (state.balance < AMMO_PACK_COST) return 'Недостатньо коштів'
  if (state.ammo >= AMMO_MAX) return 'Боєкомплект повний'
  return null
}

export function createAirDefenseActions(set: SetState, get: GetState) {
  return {
    engageDrones: async (drones: number): Promise<void> => {
      const seed = Math.floor(Math.random() * SEED_RANGE)
      const result = await callApi<AirDefenseResult>(
        set,
        ENDPOINT,
        () =>
          apiClient.post<AirDefenseRequest, AirDefenseResult>(ENDPOINT, {
            drones,
            ammo: Math.floor(get().ammo),
            seed,
          }),
        applyEngagement
      )
      if (result === null) return
      const summary = `Збито: ${result.intercepted}, прорвалось: ${result.leaked}, витрачено боєприпасів: ${result.ammoUsed}`
      if (result.leaked === 0) {
        toast.success('Хвилю відбито', { description: summary })
      } else {
        toast.warning('Дрони прорвалися', {
          description: `${summary}. Штраф: ${fmtMoney(result.damageFee)}`,
        })
      }
    },
    rearm: (): void => {
      const refusal = rearmRefusal(get())
      if (refusal !== null) {
        toast.error('Закупівля неможлива', { description: refusal })
        return
      }
      set((state) => {
        state.balance -= AMMO_PACK_COST
        state.ammo = Math.min(AMMO_MAX, state.ammo + AMMO_PACK)
        state.journal = appendJournal(state.journal, {
          kind: 'ammo-purchased',
          tick: state.tick,
          ammo: state.ammo,
          cost: AMMO_PACK_COST,
        })
      })
      toast.success('Боєкомплект поповнено', { description: `+${AMMO_PACK} за ${fmtMoney(AMMO_PACK_COST)}` })
    },
  }
}
