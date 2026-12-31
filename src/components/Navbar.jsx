'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect, useRef } from 'react'
import { links } from '../content'
import useWheelScroll from './useWheelScroll'
import logo from '../assets/logo.webp'
import wordmark from '../assets/pngtextnoyello.png'
import heroLogo from '../assets/daddyyell.png'
import heroWordmark from '../assets/pnglogoyell.png'

export default function Navbar() {
  const pathname = usePathname()
  const home = pathname === '/'
  useWheelScroll(pathname)
  const [open, setOpen] = useState(false)
  const [past, setPast] = useState(false)
  const nav = useRef(null)
  // On the home page the nav floats over the hero and gets its background after the hero.
  useEffect(() => {
    if (!home) return
    const hero = document.getElementById('home')
    if (!hero) return
    const update = () => setPast(hero.getBoundingClientRect().bottom <= nav.current.getBoundingClientRect().bottom)
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [home])
  const overHero = home && !past
  const transparent = overHero && !open
  const cls = [open && 'open', home && 'home', overHero && 'over-hero'].filter(Boolean).join(' ')
  const orderLink = <Link className="nav-order" href="/locations" onClick={() => setOpen(false)}>Order Now</Link>
  return (
    <nav ref={nav} className={cls}>
      <Link className="logo" onClick={() => setOpen(false)} href="/">
        <img className="mark" src={transparent ? heroLogo.src : logo.src} alt="" />
        <img className="word" src={transparent ? heroWordmark.src : wordmark.src} alt="Shawarma Daddy" />
      </Link>
      <button className="menu" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>☰</button>
      <ul>
        {links.map(([label, to]) => (
          <li key={to}>
            <Link href={to} aria-current={pathname === to ? 'page' : undefined} onClick={() => setOpen(false)}>
              {label}
            </Link>
          </li>
        ))}
        {!home && <li>{orderLink}</li>}
      </ul>
      {home && <div className="home-order" inert={!past}>{orderLink}</div>}
    </nav>
  )
}
