'use client'

import { useEffect, useRef } from 'react'

export default function HeroVideo() {
  const ref = useRef(null)

  useEffect(() => {
    const video = ref.current
    const mobile = window.matchMedia('(max-width: 860px)')
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')

    const update = () => {
      const src = mobile.matches ? '/heromb1.mp4' : '/hero.mp4'
      if (video.getAttribute('src') !== src) video.src = src

      if (motion.matches) {
        video.pause()
      } else {
        video.play().catch(() => {})
      }
    }

    update()
    mobile.addEventListener('change', update)
    motion.addEventListener('change', update)

    return () => {
      mobile.removeEventListener('change', update)
      motion.removeEventListener('change', update)
    }
  }, [])

  return <video ref={ref} muted loop playsInline preload="metadata" />
}
