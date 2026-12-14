import type {
  AircraftRefuelResult,
  IAircraftRefuelService,
} from '../api/aircraft-contract'
import { ConflictError } from '../api/conflict-error'
import { UnprocessableError } from '../api/unprocessable-error'
import {
  AIRCRAFT_MIN_ORDER_LITERS,
  AIRCRAFT_RESERVE_LITERS,
  AIRCRAFT_SPECS,
  AIRCRAFT_TARIFF_MUL,
  AIRCRAFT_TYPES,
  FUEL_BASE_PRICE,
  FUEL_LABELS,
  FUEL_TYPES,
  RESERVOIR_MAX,
} from '../sim/constants'
import { asRecord, readChoice, readInteger } from './field-readers'

const CENTS_PER_UNIT = 100

function round2(value: number): number {
  return Math.round(value * CENTS_PER_UNIT) / CENTS_PER_UNIT
}

export class AircraftRefuelService implements IAircraftRefuelService {
  public refuel(input: unknown): AircraftRefuelResult {
    const source = asRecord(input)
    const aircraftType = readChoice(source, 'aircraftType', AIRCRAFT_TYPES)
    const fuelType = readChoice(source, 'fuelType', FUEL_TYPES)
    const spec = AIRCRAFT_SPECS[aircraftType]
    const liters = readInteger(source, 'liters', AIRCRAFT_MIN_ORDER_LITERS, spec.tankLiters)
    const reservoirLiters = readInteger(source, 'reservoirLiters', 0, RESERVOIR_MAX)
    if (!spec.fuels.includes(fuelType)) {
      throw new UnprocessableError(
        `${spec.label} не можна заправляти паливом ${FUEL_LABELS[fuelType]}`
      )
    }
    if (reservoirLiters - liters < AIRCRAFT_RESERVE_LITERS) {
      throw new ConflictError(
        `У резервуарі ${FUEL_LABELS[fuelType]} недостатньо пального: після заправки має лишитися щонайменше ${AIRCRAFT_RESERVE_LITERS} л`
      )
    }
    const tariff = FUEL_BASE_PRICE[fuelType] * AIRCRAFT_TARIFF_MUL
    return {
      aircraftType,
      fuelType,
      liters,
      tariffPerLiter: round2(tariff),
      price: Math.round(liters * tariff),
    }
  }
}
