import type { CSSProperties } from 'react'
import { aimAnimationName, flashAnimationName } from './raid-keyframes'
import { BARREL_LENGTH, IDLE_AIM_DEG, TURRET_PIVOT, type RaidPlan } from './raid-layout'

const OLIVE = '#4f5944'
const OLIVE_DARK = '#3b4230'
const OLIVE_LIGHT = '#667155'
const STEEL = '#272b27'
const OUTLINE = '#20241c'

interface TurretMotion {
  raidId: number
  plan: RaidPlan
}

function pivotStyle(motion: TurretMotion | null): CSSProperties {
  const style: CSSProperties = {
    transformOrigin: `${TURRET_PIVOT.x}px ${TURRET_PIVOT.y}px`,
    transform: `rotate(${-IDLE_AIM_DEG}deg)`,
  }
  if (!motion) return style
  return {
    ...style,
    animation: `${aimAnimationName(motion.raidId)} ${motion.plan.turretMs}ms ease-in-out both`,
  }
}

function flashStyle(motion: TurretMotion | null): CSSProperties {
  if (!motion) return { opacity: 0 }
  return {
    opacity: 0,
    animation: `${flashAnimationName(motion.raidId)} ${motion.plan.turretMs}ms linear both`,
  }
}

export function AirDefenseTurret({ motion }: { motion: TurretMotion | null }) {
  const { x, y } = TURRET_PIVOT
  const tipX = x + BARREL_LENGTH
  return (
    <g>
      <rect x={x - 34} y="124" width="70" height="10" rx="2" fill={OLIVE_DARK} stroke={OUTLINE} strokeWidth="1.5" />
      <polygon points={`${x - 40},134 ${x - 30},124 ${x - 24},124 ${x - 24},134`} fill={STEEL} />
      <polygon points={`${x + 42},134 ${x + 32},124 ${x + 26},124 ${x + 26},134`} fill={STEEL} />
      <rect x={x - 10} y="104" width="20" height="21" rx="2" fill={OLIVE} stroke={OUTLINE} strokeWidth="1.5" />
      <rect x={x - 28} y="108" width="18" height="12" rx="2" fill={OLIVE_DARK} stroke={OUTLINE} strokeWidth="1.2" />
      <polygon
        points={`${x - 24},108 ${x - 28},80 ${x - 8},74 ${x - 6},108`}
        fill={OLIVE_LIGHT}
        stroke={OUTLINE}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <line x1={x - 20} y1="84" x2={x - 12} y2="82" stroke={OLIVE_DARK} strokeWidth="2" />
      <g style={pivotStyle(motion)}>
        <rect x={x - 12} y={y - 11} width="44" height="22" rx="3" fill={OLIVE} stroke={OUTLINE} strokeWidth="1.5" />
        <rect x={x + 20} y={y - 8} width="22" height="16" rx="2" fill={OLIVE_DARK} />
        <rect x={x + 38} y={y - 7} width={tipX - x - 38} height="5" fill={STEEL} />
        <rect x={x + 38} y={y + 2} width={tipX - x - 38} height="5" fill={STEEL} />
        <rect x={x + 42} y={y - 8} width="34" height="7" rx="2" fill="#3a3f3a" />
        <rect x={x + 42} y={y + 1} width="34" height="7" rx="2" fill="#3a3f3a" />
        <rect x={tipX - 10} y={y - 9} width="12" height="8" rx="2" fill={OUTLINE} />
        <rect x={tipX - 10} y={y} width="12" height="8" rx="2" fill={OUTLINE} />
        <g style={flashStyle(motion)}>
          <polygon
            points={`${tipX + 2},${y - 3} ${tipX + 14},${y - 14} ${tipX + 12},${y - 4} ${tipX + 30},${y} ${tipX + 12},${y + 4} ${tipX + 14},${y + 14} ${tipX + 2},${y + 3}`}
            fill="#ff9d2e"
          />
          <polygon
            points={`${tipX + 2},${y - 2} ${tipX + 8},${y - 8} ${tipX + 20},${y} ${tipX + 8},${y + 8} ${tipX + 2},${y + 2}`}
            fill="#fff3b0"
          />
        </g>
      </g>
      <circle cx={x} cy={y} r="5" fill={STEEL} stroke={OUTLINE} strokeWidth="1.2" />
    </g>
  )
}
