import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { IframeStage } from './IframeStage'
import { IconButton } from './ui/Button'
import { Close, Lock } from './icons'
import { useLockBodyScroll } from '../lib/useLockBodyScroll'
import { useFocusTrap } from '../lib/useFocusTrap'
import { useLanguage } from '../lib/languageContext'
import type { Demo } from '../data/projects'

type DemoPreviewModalProps = {
  demo: Demo
  onClose: () => void
}

/**
 * Demo previews stay on the page: a sandboxed iframe inside a minimal browser
 * frame (dots, title, address). No external link, no fullscreen action.
 */
export function DemoPreviewModal({ demo, onClose }: DemoPreviewModalProps) {
  const panelRef = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()
  const { t } = useLanguage()

  useLockBodyScroll(true)
  useFocusTrap(panelRef, true)

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [onClose])

  return createPortal(
    <motion.div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-3 backdrop-blur-sm sm:p-6"
      initial={reducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2 }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="demo-preview-title"
        initial={reducedMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="flex w-full max-w-6xl flex-col border border-line bg-surface-1 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)]"
        style={{ height: 'min(82vh, 760px)' }}
      >
        <div className="flex items-center gap-3 border-b border-line bg-surface-2 px-3 py-2.5">
          <div aria-hidden="true" className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-fg-3/60" />
            <span className="size-2 rounded-full bg-amber/70" />
            <span className="size-2 rounded-full bg-accent/80" />
          </div>
          <h2
            id="demo-preview-title"
            className="min-w-0 flex-1 truncate font-display text-sm text-fg sm:text-base"
          >
            {demo.title}
          </h2>
          <IconButton label={t.demos.closePreview} onClick={onClose} data-autofocus>
            <Close className="size-4" />
          </IconButton>
        </div>

        <div className="flex items-center gap-2 border-b border-line bg-surface-2/70 px-3 py-2">
          <Lock className="size-3 shrink-0 text-fg-3" />
          <div
            aria-label={t.demos.browserLabel}
            className="flex h-6 min-w-0 flex-1 items-center border border-line bg-bg/70 px-2"
          >
            <span className="truncate font-mono text-[10px] text-fg-2">{demo.url}</span>
          </div>
        </div>

        <div className="relative min-h-0 flex-1 bg-bg">
          <IframeStage
            url={demo.url}
            title={demo.title}
            embeddable={demo.embeddable}
            thumbnail={demo.thumbnail}
            className="h-full"
            showExternalLink={false}
          />
        </div>
      </motion.div>
    </motion.div>,
    document.body,
  )
}
