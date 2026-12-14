'use client'

import { useMemo } from 'react'
import { useSimStore } from '@/lib/sim/store'
import { AirDefenseTurret } from './AirDefenseTurret'
import { DroneView } from './DroneView'
import { GroundStrike } from './GroundStrike'
import { FireBurst } from './FireBurst'
import { RaidAlert } from './RaidAlert'
import { RaidChip } from './RaidChip'
import { TracerBurst } from './TracerBurst'
import { turretKeyframes } from './raid-keyframes'
import { buildRaidPlan, SCENE_HEIGHT, SCENE_WIDTH } from './raid-layout'
import type { RaidReport } from '@/lib/sim/raid'

const INTERCEPT_FIREBALL_PCT = 9

function RaidPlayback({ raid }: { raid: RaidReport }) {
  const plan = useMemo(() => buildRaidPlan(raid), [raid])
  return (
    <>
      <style>{turretKeyframes(raid.id, plan)}</style>
      <svg
        viewBox={`0 0 ${SCENE_WIDTH} ${SCENE_HEIGHT}`}
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 z-30 h-full w-full"
      >
        <AirDefenseTurret motion={{ raidId: raid.id, plan }} />
        {plan.shots.map((shot) => (
          <TracerBurst key={shot.hitMs} shot={shot} />
        ))}
      </svg>
      <div className="pointer-events-none absolute inset-0 z-30 overflow-hidden">
        {plan.drones.map((drone) => (
          <DroneView key={drone.index} plan={drone} />
        ))}
        {plan.drones.map((drone) =>
          drone.leaked ? (
            <GroundStrike key={drone.index} plan={drone} />
          ) : (
            <FireBurst
              key={drone.index}
              point={drone.mid}
              delayMs={drone.resolveMs}
              sizePct={INTERCEPT_FIREBALL_PCT}
            />
          )
        )}
      </div>
      <RaidAlert durationMs={plan.resultMs} />
      <RaidChip raid={raid} plan={plan} />
    </>
  )
}

function IdleTurret() {
  return (
    <svg
      viewBox={`0 0 ${SCENE_WIDTH} ${SCENE_HEIGHT}`}
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 z-30 h-full w-full"
    >
      <AirDefenseTurret motion={null} />
    </svg>
  )
}

export function DroneRaid() {
  const raid = useSimStore((state) => state.raid)
  if (!raid) return <IdleTurret />
  return <RaidPlayback key={raid.id} raid={raid} />
}
