import type { AircraftOrder } from '../api/aircraft-contract'
import type { DiagnosticsMode } from '../api/diagnostics-contract'
import type { ScenarioConfig } from '../files/scenario-codec'
import type { JournalRecord } from './logging/types'
import type { RaidReport } from './raid'
import type { FuelType, SimState } from './types'

export interface SimStore extends SimState {
  journal: JournalRecord[]
  pendingRequests: number
  raid: RaidReport | null
  toggleRunning: () => void
  setSpeed: (speed: number) => void
  setMarkup: (markup: number) => void
  orderTanker: (fuelType: FuelType) => void
  importScenario: (config: ScenarioConfig) => void
  restart: () => void
  advance: () => void
  refuelAircraft: (order: AircraftOrder) => Promise<void>
  engageDrones: (drones: number) => Promise<void>
  rearm: () => void
  runDiagnostics: (mode: DiagnosticsMode) => Promise<void>
}

export type SetState = (updater: (state: SimStore) => void) => void

export type GetState = () => SimStore
