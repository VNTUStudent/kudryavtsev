'use client'

import { Crosshair, ShieldPlus } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress, ProgressLabel, ProgressValue } from '@/components/ui/progress'
import { AMMO_MAX, AMMO_PACK, AMMO_PACK_COST } from '@/lib/sim/constants'
import { fmtMoney } from '@/lib/sim/format'
import { useSimStore } from '@/lib/sim/store'

const DEFAULT_DRONES = 5

export function AirDefensePanel() {
  const ammo = useSimStore((store) => store.ammo)
  const gameOver = useSimStore((store) => store.gameOver)
  const pendingRequests = useSimStore((store) => store.pendingRequests)
  const engageDrones = useSimStore((store) => store.engageDrones)
  const rearm = useSimStore((store) => store.rearm)
  const [drones, setDrones] = useState(String(DEFAULT_DRONES))
  const disabled = gameOver || pendingRequests > 0

  return (
    <Card size="sm">
      <CardHeader>
        <CardTitle>ППО</CardTitle>
        <CardDescription>Протидія безпілотникам</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <Progress value={(ammo / AMMO_MAX) * 100}>
          <ProgressLabel>Боєзапас</ProgressLabel>
          <ProgressValue>{() => `${Math.floor(ammo)} / ${AMMO_MAX}`}</ProgressValue>
        </Progress>
        <label className="flex items-center justify-between gap-2 text-sm font-medium">
          Дронів у хвилі
          <input
            type="number"
            value={drones}
            onChange={(event) => setDrones(event.target.value)}
            className="border-input bg-background h-8 w-20 rounded-md border px-2 text-right text-sm"
          />
        </label>
        <Button disabled={disabled} onClick={() => void engageDrones(Number(drones))}>
          <Crosshair data-icon="inline-start" />
          Відбити хвилю
        </Button>
        <Button variant="outline" disabled={disabled} onClick={rearm}>
          <ShieldPlus data-icon="inline-start" />
          Боєкомплект +{AMMO_PACK} ({fmtMoney(AMMO_PACK_COST)})
        </Button>
      </CardContent>
    </Card>
  )
}
