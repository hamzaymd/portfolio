import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { GLYPH_ADVANCE, GLYPH_HEIGHT, glyphRows, textColumns } from './glyphs'
import { cn } from '../../lib/cn'

type DotMatrixClockProps = {
  format?: '12h' | '24h'
  showSeconds?: boolean
  /** Caps the dot-cell size in px on wide containers. */
  maxCell?: number
  /** Fixed dot-cell size in px — the display will not stretch past it. */
  cell?: number
  gapRatio?: number
  /** Overrides the theme accent. */
  color?: string
  className?: string
  /** Accessible label, e.g. the localized "local time". */
  label?: string
}

function pad(value: number) {
  return String(value).padStart(2, '0')
}

function readTime(date: Date, format: '12h' | '24h', showSeconds: boolean) {
  let hours = date.getHours()
  let suffix = ''
  if (format === '12h') {
    suffix = hours >= 12 ? ' PM' : ' AM'
    hours = hours % 12 || 12
  }
  const parts = [pad(hours), pad(date.getMinutes())]
  if (showSeconds) parts.push(pad(date.getSeconds()))
  return `${parts.join(':')}${suffix}`
}

function resolveColor(element: HTMLElement, variable: string, fallback: string) {
  const value = getComputedStyle(element).getPropertyValue(variable).trim()
  return value || fallback
}

/**
 * Live HH:MM:SS LED clock drawn on canvas.
 *
 * The wrapper owns the layout (width + 5:7 aspect ratio) and the canvas is
 * absolutely positioned inside it, so the display can never contribute an
 * intrinsic width that would blow out a grid column. One fill for the unlit
 * grid and one glowing fill for lit dots keeps a frame cheap. Ticking pauses
 * when off-screen or when the tab is hidden.
 */
export function DotMatrixClock({
  format = '24h',
  showSeconds = true,
  maxCell = 22,
  cell,
  gapRatio = 0.34,
  color,
  className,
  label = 'local time',
}: DotMatrixClockProps) {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [now, setNow] = useState(() => new Date())
  const [resizeTick, setResizeTick] = useState(0)
  const [visible, setVisible] = useState(true)
  const reducedMotion = useReducedMotion() ?? false

  const timeText = readTime(now, format, showSeconds)
  const columns = textColumns(timeText)

  /* Redraw whenever the display is resized by its container. */
  useEffect(() => {
    const element = wrapperRef.current
    if (!element) return
    const observer = new ResizeObserver(() => setResizeTick((tick) => tick + 1))
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  /* Pause while off-screen. */
  useEffect(() => {
    const element = wrapperRef.current
    if (!element) return
    const observer = new IntersectionObserver(
      (entries) => setVisible(entries[0]?.isIntersecting ?? true),
      { rootMargin: '80px' },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!visible) return
    const tick = () => {
      if (typeof document !== 'undefined' && document.hidden) return
      setNow(new Date())
    }
    tick()
    const interval = window.setInterval(tick, reducedMotion ? 1000 : 500)
    return () => window.clearInterval(interval)
  }, [visible, reducedMotion])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const context = canvas.getContext('2d')
    if (!context) return

    const cssWidth = canvas.clientWidth
    const cssHeight = canvas.clientHeight
    if (!cssWidth || !cssHeight) return

    const cellSize = cssWidth / columns
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = Math.round(cssWidth * dpr)
    canvas.height = Math.round(cssHeight * dpr)
    context.setTransform(dpr, 0, 0, dpr, 0, 0)
    context.clearRect(0, 0, cssWidth, cssHeight)

    const radius = (cellSize * (1 - gapRatio)) / 2
    const offColor = resolveColor(canvas, '--dot-off', 'rgba(255,255,255,0.08)')
    const litColor = color ?? resolveColor(canvas, '--accent', '#b6ff3b')
    const glowColor = resolveColor(canvas, '--accent-glow', 'rgba(182,255,59,0.35)')
    const colonOn = reducedMotion || Math.floor(now.getTime() / 500) % 2 === 0

    const offPath = new Path2D()
    const litPath = new Path2D()

    Array.from(timeText).forEach((char, charIndex) => {
      const rows = glyphRows(char)
      const originX = charIndex * GLYPH_ADVANCE
      const isColon = char === ':'

      rows.forEach((row, y) => {
        Array.from(row).forEach((value, x) => {
          if (value !== '1') return
          if (isColon && !colonOn) return
          const cx = (originX + x + 0.5) * cellSize
          const cy = (y + 0.5) * cellSize
          litPath.moveTo(cx + radius, cy)
          litPath.arc(cx, cy, radius, 0, Math.PI * 2)
        })
      })

      for (let y = 0; y < GLYPH_HEIGHT; y += 1) {
        for (let x = 0; x < 5; x += 1) {
          const cx = (originX + x + 0.5) * cellSize
          const cy = (y + 0.5) * cellSize
          offPath.moveTo(cx + radius, cy)
          offPath.arc(cx, cy, radius, 0, Math.PI * 2)
        }
      }
    })

    context.fillStyle = offColor
    context.fill(offPath)

    context.save()
    context.shadowColor = glowColor
    context.shadowBlur = Math.max(4, cellSize * 0.85)
    context.fillStyle = litColor
    context.fill(litPath)
    context.restore()
  }, [timeText, columns, gapRatio, color, reducedMotion, now, resizeTick])

  return (
    <div
      ref={wrapperRef}
      className={cn('relative w-full min-w-0', className)}
      style={{
        width: cell ? cell * columns : '100%',
        maxWidth: cell ? undefined : maxCell * columns,
        aspectRatio: `${columns} / ${GLYPH_HEIGHT}`,
      }}
      role="img"
      aria-label={label ? `${label}, ${timeText}` : timeText}
    >
      <canvas ref={canvasRef} className="absolute inset-0 block h-full w-full" aria-hidden="true" />
    </div>
  )
}
