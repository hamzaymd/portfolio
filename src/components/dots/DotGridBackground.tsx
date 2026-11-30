import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'
import { usePointerFine } from '../../lib/usePointerFine'

/**
 * Fixed page background: dot grid, a soft top wash of accent, and a lime glow
 * that eases toward the cursor. The glow is skipped entirely for touch users
 * and for anyone asking for reduced motion.
 */
export function DotGridBackground() {
  const glowRef = useRef<HTMLDivElement>(null)
  const fine = usePointerFine()
  const reducedMotion = useReducedMotion() ?? false

  useEffect(() => {
    const element = glowRef.current
    if (!element) return

    if (!fine || reducedMotion) {
      element.style.opacity = '0'
      return
    }

    let frame = 0
    let targetX = window.innerWidth * 0.72
    let targetY = window.innerHeight * 0.22
    let currentX = targetX
    let currentY = targetY

    const render = () => {
      frame = 0
      currentX += (targetX - currentX) * 0.14
      currentY += (targetY - currentY) * 0.14
      element.style.transform = `translate3d(${currentX - 240}px, ${currentY - 240}px, 0)`
      if (Math.abs(targetX - currentX) > 0.4 || Math.abs(targetY - currentY) > 0.4) {
        frame = window.requestAnimationFrame(render)
      }
    }

    const onPointerMove = (event: PointerEvent) => {
      targetX = event.clientX
      targetY = event.clientY
      if (!frame) frame = window.requestAnimationFrame(render)
    }

    element.style.transform = `translate3d(${currentX - 240}px, ${currentY - 240}px, 0)`
    element.style.opacity = '1'
    window.addEventListener('pointermove', onPointerMove, { passive: true })

    return () => {
      window.removeEventListener('pointermove', onPointerMove)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [fine, reducedMotion])

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
      <div className="dot-grid-bg absolute inset-0" />
      <div className="absolute inset-x-0 top-0 h-[38rem] bg-[radial-gradient(ellipse_at_top,var(--accent-soft),transparent_62%)] opacity-70" />
      <div
        ref={glowRef}
        className="absolute left-0 top-0 size-[480px] rounded-full opacity-0 transition-opacity duration-700 will-change-transform"
        style={{
          background:
            'radial-gradient(circle, var(--accent-glow) 0%, var(--accent-soft) 30%, transparent 68%)',
          filter: 'blur(28px)',
        }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,var(--bg)_115%)]" />
    </div>
  )
}
