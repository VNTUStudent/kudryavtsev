import type { AircraftType } from '../api/aircraft-contract'
import type { FuelType } from './types'

export const FUEL_TYPES: FuelType[] = ['a92', 'a95', 'diesel']

export const FUEL_LABELS: Record<FuelType, string> = {
  a92: 'А-92',
  a95: 'А-95',
  diesel: 'ДП',
}

export const FUEL_HEX: Record<FuelType, string> = {
  a92: '#f59e0b',
  a95: '#10b981',
  diesel: '#0ea5e9',
}

export const FUEL_BASE_PRICE: Record<FuelType, number> = {
  a92: 48,
  a95: 51,
  diesel: 53,
}

export const FUEL_DEMAND_WEIGHT: Record<FuelType, number> = {
  a92: 0.4,
  a95: 0.35,
  diesel: 0.25,
}

export const RESERVOIR_MAX = 2000
export const RESERVOIR_START = 1000
export const OP_COST_PER_LITER = 1.5
export const PUMP_COUNT = 4
export const FLOW_PER_TICK = 6
export const REFUEL_EPSILON = 0.01
export const TICK_MS = 700
export const MINUTES_PER_TICK = 5
export const MINUTES_PER_DAY = 1440
export const WALLET_MIN = 2000
export const WALLET_MAX = 6000
export const INCOME_MIN = 800
export const INCOME_MAX = 2500
export const WALLET_CAP = 30000
export const PATIENCE_MIN = 8
export const PATIENCE_MAX = 20
export const QUEUE_LIMIT = 8
export const SPAWN_RATE = 0.35
export const ROSTER_REUSE_CHANCE = 0.65
export const MIN_PURCHASE_LITERS = 5
export const TANKER_LITERS = 1000
export const TANKER_FEE = 2000
export const TANKER_ETA_MIN = 30
export const TANKER_ETA_MAX = 45
export const DEPOT_NODE_ID = 'depot'
export const STATION_NODE_ID = 'station'
export type RoadLinkSpec = readonly [from: string, to: string, ticks: number]
export const ROAD_LINKS: readonly RoadLinkSpec[] = [
  ['depot', 'junction-highway', 12],
  ['junction-highway', 'station', 14],
  ['depot', 'junction-bridge', 18],
  ['junction-bridge', 'junction-ring', 10],
  ['junction-ring', 'station', 8],
  ['junction-highway', 'junction-bridge', 9],
]
export const ROAD_NODE_LABELS: Record<string, string> = {
  depot: 'Нафтобаза',
  station: 'АЗС',
  'junction-highway': 'Траса',
  'junction-bridge': 'Міст',
  'junction-ring': 'Обїзна',
}
export const START_BALANCE = 150000
export const BANKRUPTCY_LIMIT = -50000
export const MARKUP_MIN = -0.2
export const MARKUP_MAX = 0.8
export const MARKUP_DEFAULT = 0.05
export const JOIN_CHANCE_MAX = 1.45
export const JOIN_CHANCE_MIN = 0.15
export const JOIN_CHANCE_BASE = 1.3
export const JOIN_CHANCE_SLOPE = 1.2
export const NEWS_CHANCE_PER_TICK = 0.022
export const HISTORY_CAP = 30
export const NEWS_FEED_CAP = 50
export const ROSTER_TARGET = 50
export const START_HOUR = 8
export const SCENARIO_VERSION = 1
export const SCENARIO_MAX_BALANCE = 10_000_000
export const JOURNAL_CAP = 500
export const JOURNAL_TICK_INTERVAL = 10
export const JOURNAL_FILE_NAME = 'sim-journal.ndjson'
export const API_TIMEOUT_MS = 3000
export const DIAGNOSTICS_SLOW_MS = 4500
export const REQUEST_LOG_VISIBLE = 6
export const AIRCRAFT_TYPES: readonly AircraftType[] = ['light', 'transport', 'helicopter']
export const AIRCRAFT_SPECS: Record<
  AircraftType,
  { label: string; tankLiters: number; fuels: readonly FuelType[] }
> = {
  light: { label: 'Легкомоторний «Сокіл»', tankLiters: 180, fuels: ['a95'] },
  transport: { label: 'Транспортний «Мрія-Лайт»', tankLiters: 900, fuels: ['diesel'] },
  helicopter: { label: 'Гелікоптер «Мі-Бджілка»', tankLiters: 450, fuels: ['a92', 'diesel'] },
}
export const AIRCRAFT_TARIFF_MUL = 1.6
export const AIRCRAFT_MIN_ORDER_LITERS = 10
export const AIRCRAFT_RESERVE_LITERS = 50
export const DRONE_WAVE_MIN = 1
export const DRONE_WAVE_MAX = 12
export const AMMO_START = 40
export const AMMO_MAX = 80
export const AMMO_PACK = 20
export const AMMO_PACK_COST = 6000
export const SHOTS_PER_DRONE_MAX = 3
export const INTERCEPT_CHANCE = 0.6
export const DRONE_DAMAGE_LITERS = 120
export const DRONE_DAMAGE_FEE = 4000
export const SEED_RANGE = 2_147_483_647
export const RAID_STAGGER_MAX_MS = 350
export const RAID_STAGGER_BUDGET_MS = 3000
export const RAID_HIT_MS = 2400
export const RAID_LEAK_MS = 2600
export const RAID_RESULT_HOLD_MS = 4200
export const RAID_TRACER_PULSES = 2
export const RAID_TRACER_PULSE_MS = 90
export const RAID_STRIKE_LINGER_MS = 3200
