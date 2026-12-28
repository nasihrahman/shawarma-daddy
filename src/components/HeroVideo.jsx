'use client'

import { useEffect, useRef } from 'react'

export default function HeroVideo() {
  const ref = useRef(null)
  useEffect(() => {
    const video = ref.current
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => {
      if (motion.matches) video.pause()
      else video.play().catch(() => {})
    }
    update()
    motion.addEventListener('change', update)
    return () => motion.removeEventListener('change', update)
  }, [])

  return <video ref={ref} muted loop playsInline src="/hero.mp4" />
}
