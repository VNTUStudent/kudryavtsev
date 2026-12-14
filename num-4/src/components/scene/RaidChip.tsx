import type { RaidReport } from '@/lib/sim/raid'
import type { RaidPlan } from './raid-layout'

const SWAP_MS = 220

export function RaidChip({ raid, plan }: { raid: RaidReport; plan: RaidPlan }) {
  const swapAt = `${plan.resultMs}ms`
  return (
    <div className="pointer-events-none absolute inset-x-0 top-[4.5rem] z-[38] flex justify-end px-3">
      <div
        className="grid"
        style={{ animation: `raid-chip-life ${plan.totalMs}ms linear both` }}
      >
        <div
          className="col-start-1 row-start-1 flex items-center gap-2 rounded-full bg-red-700 px-3 py-1 text-xs font-black tracking-wider text-white shadow-lg ring-2 ring-red-300/60"
          style={{ animation: `raid-chip-out ${SWAP_MS}ms linear ${swapAt} both` }}
        >
          <span className="size-2 animate-pulse rounded-full bg-white" />
          ПОВІТРЯНА ТРИВОГА · Шахедів: {raid.drones}
        </div>
        <div
          className="col-start-1 row-start-1 flex items-center gap-2 rounded-full bg-black/85 px-3 py-1 text-xs font-bold tracking-wide text-white shadow-lg ring-2 ring-white/25"
          style={{ animation: `raid-chip-in ${SWAP_MS}ms linear ${swapAt} both` }}
        >
          <span className="text-emerald-300">Збито {raid.intercepted}</span>
          <span className="text-white/40">·</span>
          <span className={raid.leaked > 0 ? 'text-red-400' : 'text-white/70'}>
            Прорвалось {raid.leaked}
          </span>
        </div>
      </div>
    </div>
  )
}
