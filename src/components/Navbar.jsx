'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect, useRef } from 'react'
import { preload } from 'react-dom'
import { links } from '../content'
import useWheelScroll from './useWheelScroll'
import logo from '../assets/logo.webp'
import wordmark from '../assets/pngtextnoyello.png'
import heroLogo from '../assets/whitedaddy.png'
import heroWordmark from '../assets/whitetext.png'

export default function Navbar() {
  const pathname = usePathname()
  const home = pathname === '/'
  if (home) {
    preload(logo.src, { as: 'image' })
    preload(wordmark.src, { as: 'image' })
  }
  useWheelScroll(pathname)
  const [open, setOpen] = useState(false)
  const [past, setPast] = useState(false)
  const nav = useRef(null)
  const drawer = useRef(null)
  useEffect(() => {
    drawer.current.close()
  }, [pathname])

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1001px)')
    const closeOnDesktop = event => {
      if (event.matches) drawer.current.close()
    }
    desktop.addEventListener('change', closeOnDesktop)
    return () => desktop.removeEventListener('change', closeOnDesktop)
  }, [])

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
  const cls = [home && 'home', overHero && 'over-hero'].filter(Boolean).join(' ')
  const closeMenu = () => drawer.current.close()
  const orderLink = <Link className="nav-order" href="/locations" onClick={closeMenu}>Order Now</Link>
  const navigationLinks = links.map(([label, to]) => (
    <li key={to}>
      <Link href={to} aria-current={pathname === to ? 'page' : undefined} onClick={closeMenu}>
        {label}
      </Link>
    </li>
  ))
  return (
    <nav ref={nav} className={cls}>
      <Link className="logo" href="/" aria-label="Shawarma Daddy home">
        <span className="logo-layer">
          <img className="mark logo-standard" src={logo.src} width={logo.width} height={logo.height} alt="" />
          {home && <img className="mark logo-hero" src={heroLogo.src} width={heroLogo.width} height={heroLogo.height} alt="" />}
        </span>
        <span className="logo-layer">
          <img className="word logo-standard" src={wordmark.src} width={wordmark.width} height={wordmark.height} alt="" />
          {home && <img className="word logo-hero" src={heroWordmark.src} width={heroWordmark.width} height={heroWordmark.height} alt="" />}
        </span>
      </Link>
      <button
        type="button"
        className="menu"
        aria-label="Open menu"
        aria-haspopup="dialog"
        aria-controls="site-menu"
        aria-expanded={open}
        onClick={() => {
          drawer.current.showModal()
          setOpen(true)
        }}
      >
        ☰
      </button>
      <ul className="nav-links">
        {navigationLinks}
        {!home && <li>{orderLink}</li>}
      </ul>
      {home && <div className="home-order" inert={!past}>{orderLink}</div>}
      <dialog
        ref={drawer}
        id="site-menu"
        className="nav-drawer"
        aria-label="Site menu"
        onClose={event => setOpen(event.currentTarget.open)}
        onClick={event => {
          if (event.target === event.currentTarget) closeMenu()
        }}
      >
        <div className="nav-drawer-panel">
          <button type="button" className="nav-drawer-close" aria-label="Close menu" onClick={closeMenu}>×</button>
          <ul>
            {navigationLinks}
            <li>{orderLink}</li>
          </ul>
        </div>
      </dialog>
    </nav>
  )
}
