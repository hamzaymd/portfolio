import { useMemo, type CSSProperties } from 'react'
import { GLYPH_ADVANCE, GLYPH_HEIGHT, glyphRows, textColumns } from './glyphs'
import { cn } from '../../lib/cn'

type DotMatrixTextProps = {
  /** Text to render. Normalised to uppercase; unknown glyphs render as "?". */
  text: string
  /** Fixed size of one dot cell in px. Omit for a fluid, container-filling size. */
  dotPx?: number
  /** CSS width when fluid (default "100%"). */
  width?: string
  /** Free space between dots as a fraction of a cell, 0–0.8. */
  gap?: number
  /** Lit dot colour (defaults to the theme accent). */
  color?: string
  /** Unlit dot colour (defaults to the theme's faint dot). */
  offColor?: string
  glow?: boolean
  /** Draw the unlit LED grid behind the text. */
  offDots?: boolean
  /** "boot" lights each dot in a wave — use once, for the hero. */
  animate?: 'none' | 'boot'
  className?: string
  /** Accessible label. Set to "" for purely decorative instances. */
  label?: string
}

/**
 * Renders text as a 5x7 LED dot-matrix display using SVG.
 * Used for the hero name, the ticker and monogram lockups.
 */
export function DotMatrixText({
  text,
  dotPx,
  width = '100%',
  gap = 0.34,
  color = 'var(--accent)',
  offColor = 'var(--dot-off)',
  glow = true,
  offDots = true,
  animate = 'none',
  className,
  label,
}: DotMatrixTextProps) {
  const columns = textColumns(text)
  const radius = (1 - gap) / 2

  const { lit, offPath } = useMemo(() => {
    const litDots: Array<{ x: number; y: number; delay: number }> = []
    const offDotsList: Array<{ x: number; y: number }> = []

    Array.from(text).forEach((char, charIndex) => {
      const rows = glyphRows(char)
      const originX = charIndex * GLYPH_ADVANCE
      rows.forEach((row, y) => {
        Array.from(row).forEach((cell, x) => {
          if (cell !== '1') return
          const dotX = originX + x + 0.5
          const dotY = y + 0.5
          litDots.push({ x: dotX, y: dotY, delay: (dotX + y) * 11 })
          if (offDots) offDotsList.push({ x: dotX, y: dotY })
        })
      })
    })

    // One path for the faint "unlit" LEDs keeps the node count low.
    const path = offDotsList
      .map(
        (dot) =>
          `M${(dot.x - radius).toFixed(3)} ${dot.y.toFixed(3)}a${radius} ${radius} 0 1 0 ${(radius * 2).toFixed(3)} 0a${radius} ${radius} 0 1 0 ${(-radius * 2).toFixed(3)} 0`,
      )
      .join('')

    return { lit: litDots, offPath: path }
  }, [text, offDots, radius])

  if (!columns) return null

  const decorative = label === ''

  return (
    <svg
      viewBox={`0 0 ${columns} ${GLYPH_HEIGHT}`}
      width={dotPx ? columns * dotPx : undefined}
      height={dotPx ? GLYPH_HEIGHT * dotPx : undefined}
      role={decorative ? undefined : 'img'}
      aria-hidden={decorative || undefined}
      aria-label={decorative ? undefined : (label ?? text)}
      className={cn('block', className)}
      style={
        {
          width: dotPx ? undefined : width,
          height: dotPx ? undefined : 'auto',
          aspectRatio: dotPx ? undefined : `${columns} / ${GLYPH_HEIGHT}`,
          filter: glow ? 'drop-shadow(0 0 9px var(--accent-glow))' : undefined,
        } satisfies CSSProperties
      }
    >
      {offDots && <path d={offPath} fill={offColor} />}
      {lit.map((dot, index) => (
        <circle
          key={index}
          cx={dot.x}
          cy={dot.y}
          r={radius}
          fill={color}
          className={animate === 'boot' ? 'dot-reveal' : undefined}
          style={animate === 'boot' ? { animationDelay: `${dot.delay}ms` } : undefined}
        />
      ))}
    </svg>
  )
}

type DotTickerProps = {
  text: string
  dotPx?: number
  /** Seconds for one full loop. */
  duration?: number
  gap?: number
  className?: string
  color?: string
  glow?: boolean
}

/**
 * Scrolling LED ticker. The track holds two identical copies and translates by
 * exactly -50%, so the loop is seamless at any width.
 */
export function DotTicker({
  text,
  dotPx = 3,
  duration = 26,
  gap = 0.34,
  className,
  color,
  glow = true,
}: DotTickerProps) {
  const copy = (
    <div className="shrink-0 pr-10" aria-hidden="true">
      <DotMatrixText
        text={text}
        dotPx={dotPx}
        gap={gap}
        color={color}
        glow={glow}
        offDots={false}
        label=""
      />
    </div>
  )

  return (
    <div className={cn('relative w-full overflow-hidden', className)}>
      <span className="sr-only">{text}</span>
      <div
        className="ticker-mask relative w-full overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="ticker-track flex w-max"
          style={{ '--ticker-duration': `${duration}s` } as CSSProperties}
        >
          {copy}
          {copy}
        </div>
      </div>
    </div>
  )
}
