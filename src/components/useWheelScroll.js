import { useEffect } from 'react'

export default function useWheelScroll(pathname) {
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let remaining = 0
    let lastTime = 0

    function stop() {
      cancelAnimationFrame(frame)
      frame = 0
      remaining = 0
    }

    function advance(now) {
      const elapsed = Math.max(1, now - lastTime)
      lastTime = now
      const fraction = 1 - Math.exp(-elapsed / 100)
      const step = Math.abs(remaining) < 5 ? remaining
        : Math.sign(remaining) * Math.max(1, Math.abs(remaining) * fraction)
      const before = window.scrollY
      window.scrollBy({ top: step, behavior: 'instant' })
      remaining -= window.scrollY - before
      if (Math.abs(remaining) <= 0.5 || window.scrollY === before) {
        stop()
      } else {
        frame = requestAnimationFrame(advance)
      }
    }

    function slowWheel(event) {
      if (event.defaultPrevented || !event.cancelable || reducedMotion.matches) return stop()
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return stop()
      if (!event.deltaY || Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return
      if (event.target.closest?.('dialog, input, textarea, select, [contenteditable]')) return stop()

      event.preventDefault()
      const unit = event.deltaMode === WheelEvent.DOM_DELTA_LINE ? 32
        : event.deltaMode === WheelEvent.DOM_DELTA_PAGE ? window.innerHeight : 1
      if (remaining * event.deltaY < 0) remaining = 0
      remaining += event.deltaY * unit * 0.6
      if (!frame) {
        lastTime = performance.now()
        frame = requestAnimationFrame(advance)
      }
    }

    window.addEventListener('wheel', slowWheel, { passive: false })
    window.addEventListener('pointerdown', stop)
    window.addEventListener('keydown', stop)
    return () => {
      stop()
      window.removeEventListener('wheel', slowWheel)
      window.removeEventListener('pointerdown', stop)
      window.removeEventListener('keydown', stop)
    }
  }, [pathname])
}
