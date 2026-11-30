import { useCallback, useEffect, useState, type RefObject } from 'react'

/** Fullscreen toggle for a container, with change tracking. */
export function useFullscreen(ref: RefObject<HTMLElement | null>) {
  const [isFullscreen, setIsFullscreen] = useState(false)

  useEffect(() => {
    const onChange = () => setIsFullscreen(Boolean(document.fullscreenElement))
    document.addEventListener('fullscreenchange', onChange)
    return () => document.removeEventListener('fullscreenchange', onChange)
  }, [])

  const toggle = useCallback(async () => {
    const element = ref.current
    if (!element) return
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen()
      } else if (element.requestFullscreen) {
        await element.requestFullscreen()
      }
    } catch {
      /* fullscreen can be denied (iOS, permissions) — the preview stays usable */
    }
  }, [ref])

  return { isFullscreen, toggle }
}
