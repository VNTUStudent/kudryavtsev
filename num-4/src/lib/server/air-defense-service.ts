import { ConflictError } from '../api/conflict-error'
import type { AirDefenseResult, IAirDefenseService } from '../api/air-defense-contract'
import {
  AMMO_MAX,
  DRONE_DAMAGE_FEE,
  DRONE_WAVE_MAX,
  DRONE_WAVE_MIN,
  FUEL_TYPES,
  INTERCEPT_CHANCE,
  SEED_RANGE,
  SHOTS_PER_DRONE_MAX,
} from '../sim/constants'
import type { FuelType } from '../sim/types'
import { asRecord, readInteger } from './field-readers'
import { createSeededRandom } from './seeded-random'

export class AirDefenseService implements IAirDefenseService {
  public engage(input: unknown): AirDefenseResult {
    const body = asRecord(input)
    const drones = readInteger(body, 'drones', DRONE_WAVE_MIN, DRONE_WAVE_MAX)
    const ammo = readInteger(body, 'ammo', 0, AMMO_MAX)
    const seed = readInteger(body, 'seed', 0, SEED_RANGE)
    if (ammo === 0) throw new ConflictError('Боєзапас вичерпано')

    const random = createSeededRandom(seed)
    const strikes: FuelType[] = []
    let ammoLeft = ammo
    for (let drone = 0; drone < drones; drone += 1) {
      let downed = false
      for (let shot = 0; shot < SHOTS_PER_DRONE_MAX && ammoLeft > 0 && !downed; shot += 1) {
        ammoLeft -= 1
        downed = random() < INTERCEPT_CHANCE
      }
      if (!downed) strikes.push(FUEL_TYPES[Math.floor(random() * FUEL_TYPES.length)])
    }
    return {
      drones,
      intercepted: drones - strikes.length,
      leaked: strikes.length,
      ammoUsed: ammo - ammoLeft,
      strikes,
      damageFee: strikes.length * DRONE_DAMAGE_FEE,
    }
  }
}
