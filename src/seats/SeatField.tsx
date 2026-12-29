import { useCallback, useEffect, useRef, useState } from 'react'
import type { PointerEvent } from 'react'
import { seatCount } from '../content'
import { buildBowl, locateSeat, projectBowl } from './geometry'
import type { Point, Projection } from './geometry'
import { drawLens, drawSeats, isInLens, sizeCanvas } from './renderer'
import type { Fault } from './renderer'

const bowl = buildBowl(seatCount)
const FIRST_FAULT = 61_720
const seatTotal = seatCount.toLocaleString('en-GB')

const BUILD_MS = 1100
const TRAVEL_MS = 650
/** Long enough to notice the crooked seat before it is put right. */
const NOTICE_MS = 700
const REPAIR_MS = 450

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const easeInOut = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2)
const easeOut = (t: number) => 1 - (1 - t) ** 4

/** Calls `draw` every frame with progress from 0 to 1, and returns a function that stops it. */
function animate(duration: number, draw: (progress: number) => void, onDone?: () => void) {
  let frame = 0
  let startedAt = 0
  const step = (now: number) => {
    startedAt ||= now
    const progress = Math.min(1, (now - startedAt) / duration)
    draw(progress)
    if (progress < 1) frame = requestAnimationFrame(step)
    else onDone?.()
  }
  frame = requestAnimationFrame(step)
  return () => cancelAnimationFrame(frame)
}

const restingPlace = (width: number, height: number): Point => ({ x: width * 0.8, y: height * 0.3 })

export function SeatField() {
  const frameRef = useRef<HTMLDivElement>(null)
  const seatsRef = useRef<HTMLCanvasElement>(null)
  const lensRef = useRef<HTMLCanvasElement>(null)
  const projectionRef = useRef<Projection | null>(null)
  const widthRef = useRef(0)
  const centreRef = useRef<Point>({ x: 0, y: 0 })
  const faultRef = useRef<Fault>({ index: FIRST_FAULT, repair: 0 })
  const stopBuild = useRef(() => {})
  const stopLens = useRef(() => {})
  const stopRepair = useRef(() => {})
  /** The seat that has been found, or null while one is still hidden. */
  const [foundSeat, setFoundSeat] = useState<number | null>(null)
  const isSearching = useRef(true)

  const redrawLens = useCallback(() => {
    const projection = projectionRef.current
    const context = lensRef.current?.getContext('2d')
    if (!projection || !context) return
    drawLens(context, bowl, projection, widthRef.current, centreRef.current, faultRef.current)
  }, [])

  const redrawSeats = useCallback(() => {
    const projection = projectionRef.current
    const context = seatsRef.current?.getContext('2d')
    if (!projection || !context) return
    context.clearRect(0, 0, widthRef.current, projection.height)
    drawSeats(context, bowl, projection, 0, bowl.count, faultRef.current)
  }, [])

  const repairSeat = useCallback(() => {
    const finish = () => {
      faultRef.current.repair = 1
      stopBuild.current()
      redrawSeats()
      redrawLens()
    }
    const timer = window.setTimeout(() => {
      if (prefersReducedMotion()) {
        finish()
        return
      }
      stopRepair.current = animate(
        REPAIR_MS,
        (progress) => {
          faultRef.current.repair = easeOut(progress)
          redrawLens()
        },
        finish,
      )
    }, NOTICE_MS)
    stopRepair.current = () => window.clearTimeout(timer)
  }, [redrawLens, redrawSeats])

  const moveLens = useCallback(
    (centre: Point) => {
      const projection = projectionRef.current
      if (!projection) return
      centreRef.current = centre
      redrawLens()

      const { index } = faultRef.current
      if (isSearching.current && isInLens(bowl, projection, widthRef.current, centre, index)) {
        isSearching.current = false
        setFoundSeat(index)
        repairSeat()
      }
    },
    [redrawLens, repairSeat],
  )

  const glideLens = useCallback(
    (from: Point, to: Point, duration: number) => {
      stopLens.current()
      stopLens.current = animate(duration, (progress) => {
        const eased = easeInOut(progress)
        moveLens({ x: from.x + (to.x - from.x) * eased, y: from.y + (to.y - from.y) * eased })
      })
    },
    [moveLens],
  )

  useEffect(() => {
    const frame = frameRef.current
    const seats = seatsRef.current
    const lens = lensRef.current
    if (!frame || !seats || !lens) return

    let hasBuilt = prefersReducedMotion()

    const layOut = (width: number) => {
      stopBuild.current()
      stopLens.current()
      const previousWidth = widthRef.current
      const previousHeight = projectionRef.current?.height ?? 0
      const projection = projectBowl(bowl, width)
      projectionRef.current = projection
      widthRef.current = width
      frame.style.height = `${projection.height}px`

      const context = sizeCanvas(seats, width, projection.height)
      sizeCanvas(lens, width, projection.height)
      if (!context) return

      if (hasBuilt) {
        redrawSeats()
        moveLens(
          previousWidth
            ? {
                x: (centreRef.current.x / previousWidth) * width,
                y: (centreRef.current.y / previousHeight) * projection.height,
              }
            : restingPlace(width, projection.height),
        )
        return
      }

      // The lens waits on the stage while the seats go in row by row, then glides out over them.
      const stage = { x: width / 2, y: projection.height / 2 }
      moveLens(stage)
      let drawn = 0
      stopBuild.current = animate(
        BUILD_MS,
        (progress) => {
          const target = Math.round(bowl.count * progress)
          drawSeats(context, bowl, projection, drawn, target, faultRef.current)
          drawn = target
        },
        () => {
          hasBuilt = true
          const { x, y } = centreRef.current
          // Leave the lens alone if the visitor has already taken hold of it.
          if (x === stage.x && y === stage.y) glideLens(stage, restingPlace(width, projection.height), TRAVEL_MS)
        },
      )
    }

    const observer = new ResizeObserver(([entry]) => {
      const width = Math.round(entry.contentRect.width)
      if (width > 0 && width !== widthRef.current) layOut(width)
    })
    observer.observe(frame)

    return () => {
      observer.disconnect()
      stopBuild.current()
      stopLens.current()
      stopRepair.current()
      widthRef.current = 0
    }
  }, [glideLens, moveLens, redrawSeats])

  const followPointer = (event: PointerEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect()
    const centre = { x: event.clientX - bounds.left, y: event.clientY - bounds.top }
    stopLens.current()
    const frame = requestAnimationFrame(() => moveLens(centre))
    stopLens.current = () => cancelAnimationFrame(frame)
  }

  const showSeat = () => {
    const projection = projectionRef.current
    if (!projection) return
    const { index } = faultRef.current
    const seat = { x: projection.x[index], y: projection.y[index] }
    if (prefersReducedMotion()) moveLens(seat)
    else glideLens(centreRef.current, seat, TRAVEL_MS)
  }

  const hideAnother = () => {
    const projection = projectionRef.current
    if (!projection) return
    stopRepair.current()
    let index: number
    do index = Math.floor(Math.random() * bowl.count)
    while (isInLens(bowl, projection, widthRef.current, centreRef.current, index))
    faultRef.current = { index, repair: 0 }
    isSearching.current = true
    setFoundSeat(null)
    redrawSeats()
    redrawLens()
  }

  const found = foundSeat === null ? null : locateSeat(bowl, foundSeat)

  return (
    <figure>
      <div
        ref={frameRef}
        className="relative aspect-square w-full cursor-none touch-pan-y sm:aspect-[2/1]"
        onPointerMove={followPointer}
        onPointerDown={followPointer}
      >
        <canvas
          ref={seatsRef}
          role="img"
          aria-label={`A seating bowl drawn with ${seatTotal} dots, one for each seat. One seat starts out of line.`}
          className="absolute inset-0 size-full"
        />
        <canvas ref={lensRef} aria-hidden="true" className="pointer-events-none absolute inset-0 size-full" />
      </div>
      <figcaption className="mt-6 flex flex-col items-start gap-x-8 gap-y-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-[46ch]" aria-live="polite">
          {found
            ? `Row ${found.row}, seat ${found.seat} was out of line. Now it’s straight.`
            : `There are ${seatTotal} seats in this drawing and one is out of line. Move the lens to find it.`}{' '}
          <span className="text-ink-soft">This is an illustration, not The Ark’s seating plan.</span>
        </p>
        <button type="button" onClick={found ? hideAnother : showSeat} className="button button-quiet">
          {found ? 'Try another seat' : 'Show the seat'}
        </button>
      </figcaption>
    </figure>
  )
}
