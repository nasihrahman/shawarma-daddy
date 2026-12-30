'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect } from 'react'
import { links } from '../content'
import useWheelScroll from './useWheelScroll'
import logo from '../assets/logo.webp'
import wordmark from '../assets/pngtextnoyello.png'

export default function Navbar() {
  const pathname = usePathname()
  const home = pathname === '/'
  useWheelScroll(pathname)
  const [open, setOpen] = useState(false)
  const [past, setPast] = useState(false)
  // On the home page the nav floats over the hero and gets its background after the hero.
  useEffect(() => {
    if (!home) return
    const on = () => setPast(scrollY > (document.getElementById('home')?.offsetHeight ?? 0) - 90)
    on()
    addEventListener('scroll', on, { passive: true })
    return () => removeEventListener('scroll', on)
  }, [home])
  const cls = [open && 'open', home && 'home', home && !past && !open && 'clear'].filter(Boolean).join(' ')
  return (
    <nav className={cls}>
      <Link className="logo" onClick={() => setOpen(false)} href="/"><img className="mark" src={logo.src} alt="" /><img className="word" src={wordmark.src} alt="Shawarma Daddy" /></Link>
      <button className="menu" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>☰</button>
      <ul>
        {links.map(([label, to]) => <li key={label}><Link href={to} onClick={() => setOpen(false)}>{label}</Link></li>)}
        <li><Link className="nav-order" href="/locations" onClick={() => setOpen(false)}>Order Now</Link></li>
      </ul>
    </nav>
  )
}
