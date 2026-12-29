/** An illustrative seating bowl. It has the right number of seats, not the real seating plan. */

const ROWS = 144
const INNER_RADIUS = 0.27
const SECTIONS = 28
const AISLE_WIDTH = 0.02
/** Walkways between tiers, as the row they come after. */
const WALKWAYS = [44, 94]
const WALKWAY_WIDTH = 0.022

/** Distance between rows when the bowl has a radius of 1. */
export const ROW_PITCH = (1 - INNER_RADIUS - WALKWAYS.length * WALKWAY_WIDTH) / (ROWS - 1)

export interface Point {
  x: number
  y: number
}

export interface Bowl {
  count: number
  /** Every seat seen from straight above, in a bowl of radius 1, ordered from the front row outwards. */
  x: Float32Array
  y: Float32Array
  angle: Float32Array
  tier: Uint8Array
  /** Index of the first seat in each row, plus a final entry equal to `count`. */
  rowStart: Uint32Array
}

export function buildBowl(count: number): Bowl {
  const rowRadius = Array.from({ length: ROWS }, (_, row) => {
    const walkways = WALKWAYS.filter((after) => row >= after).length
    return INNER_RADIUS + row * ROW_PITCH + walkways * WALKWAY_WIDTH
  })
  const usable = rowRadius.map((r) => 2 * Math.PI * r - SECTIONS * AISLE_WIDTH)
  const totalUsable = usable.reduce((sum, length) => sum + length, 0)

  const x = new Float32Array(count)
  const y = new Float32Array(count)
  const angle = new Float32Array(count)
  const tier = new Uint8Array(count)
  const rowStart = new Uint32Array(ROWS + 1)

  let running = 0
  for (let row = 0; row < ROWS; row++) {
    running += usable[row]
    const start = rowStart[row]
    // Rounding the running total, not each row, keeps the sum exactly equal to `count`.
    const end = row === ROWS - 1 ? count : Math.round((running / totalUsable) * count)
    rowStart[row + 1] = end

    const r = rowRadius[row]
    const aisleShare = (AISLE_WIDTH * SECTIONS) / (2 * Math.PI * r)
    const rowTier = WALKWAYS.filter((after) => row >= after).length

    for (let i = start; i < end; i++) {
      const position = ((i - start + 0.5) / (end - start)) * SECTIONS
      const section = Math.floor(position)
      const within = position - section
      const turn = (section + aisleShare / 2 + within * (1 - aisleShare)) / SECTIONS
      angle[i] = turn * 2 * Math.PI
      x[i] = Math.cos(angle[i]) * r
      y[i] = Math.sin(angle[i]) * r
      tier[i] = rowTier
    }
  }

  return { count, x, y, angle, tier, rowStart }
}

export function locateSeat(bowl: Bowl, index: number) {
  let row = 0
  while (bowl.rowStart[row + 1] <= index) row++
  return { row: row + 1, seat: index - bowl.rowStart[row] + 1 }
}

export interface Projection {
  x: Float32Array
  y: Float32Array
  height: number
  /** Distance between rows, in CSS pixels. */
  pitch: number
  /** Turns a point on screen back into a point seen from straight above. */
  toPlan: (point: Point) => Point
}

/**
 * Wide screens look into the bowl at an angle. Narrow screens look straight down,
 * because a tilted bowl would leave too little height to tell the seats apart.
 */
export function projectBowl(bowl: Bowl, width: number): Projection {
  const wide = Math.min(1, Math.max(0, (width - 420) / 480))
  const squash = 0.98 - 0.5 * wide
  const rise = 0.13 * wide
  const margin = 4
  const scale = width / 2 - margin
  const top = (squash + rise) * scale + margin

  const x = new Float32Array(bowl.count)
  const y = new Float32Array(bowl.count)
  for (let i = 0; i < bowl.count; i++) {
    const px = bowl.x[i]
    const py = bowl.y[i]
    x[i] = width / 2 + px * scale
    y[i] = top + (py * squash - rise * (px * px + py * py)) * scale
  }

  const toPlan = (point: Point): Point => {
    const px = (point.x - width / 2) / scale
    const screenY = (point.y - top) / scale
    if (rise === 0) return { x: px, y: screenY / squash }
    // Solve screenY = py·squash − rise·(px² + py²) for py.
    const root = squash * squash - 4 * rise * (screenY + rise * px * px)
    return { x: px, y: (squash - Math.sqrt(Math.max(0, root))) / (2 * rise) }
  }

  return {
    x,
    y,
    toPlan,
    height: Math.ceil(top + (squash - rise) * scale + margin),
    pitch: ROW_PITCH * scale,
  }
}
