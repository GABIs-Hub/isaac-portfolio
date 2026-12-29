import { ROW_PITCH } from './geometry'
import type { Bowl, Point, Projection } from './geometry'

const TIER_COLOURS = ['#8a4a9c', '#5a1f6b', '#35123f']
const FAULT_COLOUR = '#c4122f'
const LENS_FILL = '#f4f5f4'
const LENS_EDGE = '#23142b'
/** Seat size inside the lens, in CSS pixels. */
const LENS_SEAT = 8
const LENS_SPACING = 13
/** How far the faulty seat is turned, in radians. */
const FAULT_TURN = 0.6

/** The one seat out of line. `repair` runs from 0 (crooked and red) to 1 (straight and the same as the rest). */
export interface Fault {
  index: number
  repair: number
}

const lensRadius = (width: number) => (width < 600 ? 62 : 92)

export function sizeCanvas(canvas: HTMLCanvasElement, width: number, height: number) {
  const ratio = Math.min(window.devicePixelRatio || 1, 3)
  canvas.width = Math.round(width * ratio)
  canvas.height = Math.round(height * ratio)
  const context = canvas.getContext('2d')
  context?.setTransform(ratio, 0, 0, ratio, 0, 0)
  return context
}

export function drawSeats(
  context: CanvasRenderingContext2D,
  bowl: Bowl,
  projection: Projection,
  from: number,
  to: number,
  fault: Fault,
) {
  const size = Math.max(0.55, projection.pitch * 0.5)
  let tier = -1
  for (let i = from; i < to; i++) {
    if (bowl.tier[i] !== tier) {
      tier = bowl.tier[i]
      context.fillStyle = TIER_COLOURS[tier]
    }
    context.fillRect(projection.x[i] - size / 2, projection.y[i] - size / 2, size, size)
  }
  if (fault.repair < 1 && fault.index >= from && fault.index < to) {
    const mark = 3.5
    context.fillStyle = FAULT_COLOUR
    context.fillRect(projection.x[fault.index] - mark / 2, projection.y[fault.index] - mark / 2, mark, mark)
  }
}

/** The lens looks straight down, so seats stay square wherever it is on the tilted bowl. */
export function drawLens(
  context: CanvasRenderingContext2D,
  bowl: Bowl,
  projection: Projection,
  width: number,
  pointer: Point,
  fault: Fault,
) {
  const radius = lensRadius(width)
  const zoom = LENS_SPACING / ROW_PITCH
  const reach = (radius + LENS_SPACING) / zoom
  const plan = projection.toPlan(pointer)
  // Near the edges the lens stops, but what it shows still follows the pointer.
  const inset = radius + 2
  const centre = {
    x: Math.min(Math.max(pointer.x, inset), width - inset),
    y: Math.min(Math.max(pointer.y, inset), projection.height - inset),
  }

  context.clearRect(0, 0, width, projection.height)
  context.save()
  context.beginPath()
  context.arc(centre.x, centre.y, radius, 0, Math.PI * 2)
  context.fillStyle = LENS_FILL
  context.fill()
  context.clip()

  for (let i = 0; i < bowl.count; i++) {
    const dx = bowl.x[i] - plan.x
    if (dx > reach || dx < -reach) continue
    const dy = bowl.y[i] - plan.y
    if (dy > reach || dy < -reach) continue

    const crooked = i === fault.index ? 1 - fault.repair : 0
    context.save()
    context.translate(centre.x + dx * zoom, centre.y + dy * zoom)
    context.rotate(bowl.angle[i] + crooked * FAULT_TURN)
    context.fillStyle = TIER_COLOURS[bowl.tier[i]]
    context.fillRect(-LENS_SEAT / 2, -LENS_SEAT / 2, LENS_SEAT, LENS_SEAT)
    if (crooked > 0) {
      context.globalAlpha = crooked
      context.fillStyle = FAULT_COLOUR
      context.fillRect(-LENS_SEAT / 2, -LENS_SEAT / 2, LENS_SEAT, LENS_SEAT)
    }
    context.restore()
  }
  context.restore()

  context.beginPath()
  context.arc(centre.x, centre.y, radius, 0, Math.PI * 2)
  context.lineWidth = 2.5
  context.strokeStyle = LENS_EDGE
  context.stroke()
}

export function isInLens(bowl: Bowl, projection: Projection, width: number, centre: Point, index: number) {
  const plan = projection.toPlan(centre)
  const distance = Math.hypot(bowl.x[index] - plan.x, bowl.y[index] - plan.y)
  return distance * (LENS_SPACING / ROW_PITCH) < lensRadius(width) * 0.9
}
