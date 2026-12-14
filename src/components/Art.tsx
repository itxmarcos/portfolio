import type { ReactNode } from 'react'
import type { ArtVariant } from '../data/profile'

/**
 * Abstract illustrations drawn in code. They carry no data and no labels on
 * purpose: they set a mood for each role without implying measurements.
 */

const INK = {
  bg: '#0b1220',
  panel: '#111c30',
  line: '#22324d',
  soft: '#3f6f9f',
  bright: '#9bbce2',
  glow: '#d6e4f7',
  teal: '#2bb4a8',
}

/** Small seeded generator so every render draws the same picture. */
function seeded(seed: number) {
  let state = seed
  return () => {
    state = (state + 0x6d2b79f5) | 0
    let t = Math.imul(state ^ (state >>> 15), 1 | state)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function Frame({ width, height, children }: { width: number; height: number; children: ReactNode }) {
  return (
    <svg
      className="art"
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <rect width={width} height={height} fill={INK.bg} />
      {children}
    </svg>
  )
}

/** Lanes of progress bars beside a grid of jobs: many experiments at once. */
function BenchmarkArt() {
  const random = seeded(7)
  const lanes = Array.from({ length: 7 }, (_, i) => ({ y: 62 + i * 42, width: 130 + random() * 320 }))
  const jobs = Array.from({ length: 7 * 13 }, (_, i) => ({
    x: 716 + (i % 13) * 33,
    y: 68 + Math.floor(i / 13) * 42,
    roll: random(),
  }))

  return (
    <Frame width={1200} height={394}>
      {Array.from({ length: 11 }, (_, i) => (
        <line key={i} x1={100 + i * 100} y1={0} x2={100 + i * 100} y2={394} stroke={INK.panel} strokeWidth={1} />
      ))}
      {lanes.map((lane, i) => (
        <g key={i}>
          <rect x={60} y={lane.y + 2} width={64} height={10} rx={5} fill={INK.line} />
          <rect x={146} y={lane.y} width={480} height={14} rx={7} fill={INK.panel} />
          <rect x={146} y={lane.y} width={lane.width} height={14} rx={7} fill={i % 3 === 1 ? INK.soft : INK.bright} />
          <circle cx={146 + lane.width} cy={lane.y + 7} r={10} fill={INK.bg} stroke={INK.glow} strokeWidth={2} />
        </g>
      ))}
      <rect x={686} y={38} width={456} height={318} rx={18} fill={INK.panel} />
      {jobs.map((job, i) => (
        <circle
          key={i}
          cx={job.x}
          cy={job.y}
          r={7}
          fill={job.roll < 0.45 ? INK.soft : job.roll < 0.8 ? INK.bright : job.roll < 0.9 ? INK.teal : INK.line}
        />
      ))}
    </Frame>
  )
}

/** A query fanning out to the passages it matched. */
function RetrievalArt() {
  const random = seeded(21)
  const docs = [70, 240, 410].map((x) => ({
    x,
    lines: Array.from({ length: 7 }, () => ({ width: 50 + random() * 60, hit: random() > 0.72 })),
  }))

  return (
    <Frame width={600} height={340}>
      <rect x={200} y={34} width={200} height={34} rx={17} fill={INK.panel} stroke={INK.soft} strokeWidth={2} />
      <circle cx={222} cy={51} r={6} fill="none" stroke={INK.bright} strokeWidth={2} />
      <rect x={238} y={47} width={110} height={8} rx={4} fill={INK.bright} />
      {docs.map((doc, d) => (
        <g key={d}>
          <path
            d={`M300 68 C300 100 ${doc.x + 60} 92 ${doc.x + 60} 122`}
            fill="none"
            stroke={INK.soft}
            strokeWidth={2}
            opacity={0.7}
          />
          <rect x={doc.x} y={122} width={120} height={184} rx={12} fill={INK.panel} stroke={INK.line} strokeWidth={2} />
          {doc.lines.map((line, i) => (
            <rect
              key={i}
              x={doc.x + 16}
              y={144 + i * 21}
              width={Math.min(line.width, 88)}
              height={8}
              rx={4}
              fill={line.hit ? INK.bright : INK.line}
            />
          ))}
        </g>
      ))}
    </Frame>
  )
}

/** Entities and the relations between them. */
function GraphArt() {
  const random = seeded(64)
  const nodes = Array.from({ length: 18 }, () => ({
    x: 50 + random() * 500,
    y: 44 + random() * 252,
    r: 5 + random() * 6,
    key: random() > 0.7,
  }))
  const edges = nodes.flatMap((node, i) =>
    nodes
      .map((other, j) => ({ j, distance: Math.hypot(node.x - other.x, node.y - other.y) }))
      .filter((candidate) => candidate.j !== i)
      .sort((a, b) => a.distance - b.distance)
      .slice(0, 2)
      .map((candidate) => ({ from: node, to: nodes[candidate.j] })),
  )

  return (
    <Frame width={600} height={340}>
      {edges.map((edge, i) => (
        <line
          key={i}
          x1={edge.from.x}
          y1={edge.from.y}
          x2={edge.to.x}
          y2={edge.to.y}
          stroke={edge.from.key || edge.to.key ? INK.soft : INK.line}
          strokeWidth={2}
        />
      ))}
      {nodes.map((node, i) => (
        <circle
          key={i}
          cx={node.x}
          cy={node.y}
          r={node.r}
          fill={node.key ? INK.bright : INK.panel}
          stroke={node.key ? INK.glow : INK.soft}
          strokeWidth={2}
        />
      ))}
    </Frame>
  )
}

/** A mosaic "image" with detection boxes over it. */
function VisionArt() {
  const random = seeded(33)
  const tones = [INK.panel, '#16233a', INK.line]
  const tiles = Array.from({ length: 10 * 6 }, (_, i) => ({
    x: (i % 10) * 60,
    y: Math.floor(i / 10) * 57,
    fill: tones[Math.floor(random() * tones.length)],
  }))
  const boxes = [
    { x: 70, y: 78, width: 150, height: 180, color: INK.bright },
    { x: 262, y: 52, width: 118, height: 128, color: INK.teal },
    { x: 410, y: 132, width: 132, height: 156, color: INK.bright },
  ]

  return (
    <Frame width={600} height={340}>
      {tiles.map((tile, i) => (
        <rect key={i} x={tile.x} y={tile.y} width={60} height={57} fill={tile.fill} />
      ))}
      {boxes.map((box, i) => (
        <g key={i}>
          <rect
            x={box.x}
            y={box.y}
            width={box.width}
            height={box.height}
            rx={6}
            fill={box.color}
            fillOpacity={0.08}
            stroke={box.color}
            strokeWidth={3}
          />
          <rect x={box.x} y={box.y - 20} width={58} height={14} rx={4} fill={box.color} />
        </g>
      ))}
    </Frame>
  )
}

export default function Art({ variant }: { variant: ArtVariant }) {
  switch (variant) {
    case 'benchmark':
      return <BenchmarkArt />
    case 'retrieval':
      return <RetrievalArt />
    case 'graph':
      return <GraphArt />
    case 'vision':
      return <VisionArt />
  }
}
