export function RadarDish({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 16} y={y - 9} width="32" height="9" rx="2" fill="#4f5944" stroke="#20241c" strokeWidth="1.5" />
      <rect x={x - 2} y={y - 30} width="4" height="22" fill="#3b4230" />
      <g className="radar-dish">
        <path
          d={`M${x - 26} ${y - 40} Q${x} ${y - 12} ${x + 26} ${y - 40} Q${x} ${y - 28} ${x - 26} ${y - 40} Z`}
          fill="#667155"
          stroke="#20241c"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <line x1={x} y1={y - 31} x2={x} y2={y - 52} stroke="#272b27" strokeWidth="2.5" />
        <circle cx={x} cy={y - 53} r="3" fill="#272b27" />
      </g>
    </g>
  )
}
