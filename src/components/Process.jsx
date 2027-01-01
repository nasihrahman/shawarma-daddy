'use client'

import Link from 'next/link'
import { useEffect, useRef } from 'react'
import { steps } from '../process'

function ease(value) {
  const t = Math.max(0, Math.min(1, value))
  return t * t * (3 - 2 * t)
}

export default function Process() {
  const story = useRef(null)

  useEffect(() => {
    const mobile = window.matchMedia('(max-width: 860px)')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const scenes = Array.from(story.current.children, section => ({
      section,
      card: section.querySelector('.proc-card'),
      video: section.querySelector('video'),
    }))
    let frame = 0
    let playing = null

    function update() {
      frame = 0
      const style = getComputedStyle(scenes[0].card)
      if (style.position !== 'sticky') return

      const top = parseFloat(style.top)
      const height = scenes[0].card.offsetHeight
      const bounds = scenes.map(({ section }) => section.getBoundingClientRect())
      let next = null

      scenes.forEach(({ card, video }, index) => {
        // Each section overlaps the next by one screen while its card is pinned.
        const end = bounds[index + 1]?.top ?? bounds[index].bottom
        const travel = end - bounds[index].top - height
        const progress = (top - bounds[index].top) / travel
        const title = ease((progress - 0.05) / 0.36)
        const copy = ease((progress - 0.4) / 0.12)
        const reveal = ease((progress - 0.55) / 0.35)
        // Load the clip while its title enters, before the reveal begins.
        if (bounds[index].top <= window.innerHeight && end > top && video.preload !== 'auto') {
          video.preload = 'auto'
        }
        card.style.setProperty('--center', 1 - title)
        card.style.setProperty('--copy', copy)
        card.style.setProperty('--reveal', reveal)
        if (reveal > 0 && end > top + height * 0.45) next = video
      })

      if (playing === next) return
      playing?.pause()
      playing = next
      playing?.play().catch(() => {
        // A browser that blocks muted autoplay can still show the first frame.
      })
    }

    function scheduleUpdate() {
      if (!frame) frame = requestAnimationFrame(update)
    }

    function configure() {
      playing = null
      scenes.forEach(({ video }, index) => {
        const step = steps[index]
        const src = mobile.matches && step.mobileVideo ? step.mobileVideo : step.video
        video.pause()
        video.preload = reduced.matches ? 'metadata' : 'none'
        if (video.getAttribute('src') !== src) video.src = src
      })
      scheduleUpdate()
    }

    configure()
    mobile.addEventListener('change', configure)
    reduced.addEventListener('change', configure)
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    return () => {
      cancelAnimationFrame(frame)
      mobile.removeEventListener('change', configure)
      reduced.removeEventListener('change', configure)
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
    }
  }, [])

  return (
    <main className="proc-page">
      <div className="proc-stack">
        <header className="proc-head">
          <p className="kicker">Our Kitchen</p>
          <h1>How We Keep Our Flavour Consistent</h1>
          <p>At Shawarma Daddy, we serve shawarma with the same signature taste, consistent quality, and high food safety standards at every outlet.</p>
        </header>
        <ol ref={story} className="proc-story">
          {steps.map(step => (
            <li key={step.title}>
              <div className="proc-card">
                <h2>{step.title}</h2>
                <p>{step.text}</p>
                <video muted loop playsInline disablePictureInPicture preload="none" aria-label={step.title} />
              </div>
            </li>
          ))}
        </ol>
      </div>
      <Link className="btn back" href="/menu">See the menu</Link>
    </main>
  )
}
