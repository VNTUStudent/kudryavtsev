'use client'

import { useState } from 'react'
import { Plane } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import type { AircraftType } from '@/lib/api/aircraft-contract'
import {
  AIRCRAFT_SPECS,
  AIRCRAFT_TARIFF_MUL,
  AIRCRAFT_TYPES,
  FUEL_BASE_PRICE,
  FUEL_LABELS,
  FUEL_TYPES,
} from '@/lib/sim/constants'
import { fmtMoney } from '@/lib/sim/format'
import { useSimStore } from '@/lib/sim/store'
import type { FuelType } from '@/lib/sim/types'

const DEFAULT_LITERS = 100
const FIELD_CLASS =
  'border-input bg-background h-8 w-full rounded-md border px-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring'

export function AircraftPanel() {
  const refuelAircraft = useSimStore((store) => store.refuelAircraft)
  const pendingRequests = useSimStore((store) => store.pendingRequests)
  const gameOver = useSimStore((store) => store.gameOver)
  const [aircraftType, setAircraftType] = useState<AircraftType>(AIRCRAFT_TYPES[0])
  const [fuelType, setFuelType] = useState<FuelType>(AIRCRAFT_SPECS[AIRCRAFT_TYPES[0]].fuels[0])
  const [liters, setLiters] = useState(DEFAULT_LITERS)
  const estimate = liters * FUEL_BASE_PRICE[fuelType] * AIRCRAFT_TARIFF_MUL

  return (
    <Card size="sm">
      <CardHeader>
        <CardTitle>Авіація</CardTitle>
        <CardDescription>Заправка повітряних суден за підвищеним тарифом</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-2">
        <label className="flex flex-col gap-1 text-xs">
          Тип судна
          <select
            className={FIELD_CLASS}
            value={aircraftType}
            onChange={(event) => setAircraftType(event.target.value as AircraftType)}
          >
            {AIRCRAFT_TYPES.map((type) => (
              <option key={type} value={type}>
                {AIRCRAFT_SPECS[type].label}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1 text-xs">
          Пальне
          <select
            className={FIELD_CLASS}
            value={fuelType}
            onChange={(event) => setFuelType(event.target.value as FuelType)}
          >
            {FUEL_TYPES.map((type) => (
              <option key={type} value={type}>
                {FUEL_LABELS[type]}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1 text-xs">
          Літрів
          <input
            type="number"
            className={FIELD_CLASS}
            value={liters}
            onChange={(event) => setLiters(Number(event.target.value))}
          />
        </label>
        <Button
          size="sm"
          disabled={pendingRequests > 0 || gameOver}
          onClick={() => refuelAircraft({ aircraftType, fuelType, liters })}
        >
          <Plane data-icon="inline-start" />
          Заправити · {fmtMoney(estimate)}
        </Button>
      </CardContent>
    </Card>
  )
}
