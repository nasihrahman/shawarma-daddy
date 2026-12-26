import { createRoot } from 'react-dom/client'
import { Component, useEffect, useRef, useState } from 'react'
import { BrowserRouter, HashRouter, Link, Route, Routes, useLocation } from 'react-router-dom'
import { links, reviews, instagram, classics, special } from './content'
import chefImg from './assets/chef-marwan.png'
import logo from './assets/logo.webp'
import wordmark from './assets/wordmark.webp'
import Menu from './pages/Menu'
import Gallery from './pages/Gallery'
import Locations from './pages/Locations'
import Process from './pages/Process'
import { Complaints, Franchise } from './pages/Forms'
import './styles.css'

function Nav({ home }) {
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
      <Link className="logo" to="/"><img className="mark" src={logo} alt="" /><img className="word" src={wordmark} alt="Shawarma Daddy" /></Link>
      <button className="menu" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>☰</button>
      <ul>
        {links.map(([label, to]) => <li key={label}><Link to={to} onClick={() => setOpen(false)}>{label}</Link></li>)}
        <li><Link className="nav-order" to="/locations" onClick={() => setOpen(false)}>Order Now</Link></li>
      </ul>
    </nav>
  )
}

const Hero = () => (
  <header className="hero" id="home">
    {/* Put hero.mp4 in the public/ folder */}
    <video autoPlay={!matchMedia('(prefers-reduced-motion: reduce)').matches} muted loop playsInline src="hero.mp4" />
    <div>
      <h1 className="sr-only">Shawarma Daddy</h1>
      <p>Simply delicious</p>
      {/* Point this at the ordering link later */}
      <a className="btn" href="/" onClick={e => e.preventDefault()}>Order now</a>
    </div>
  </header>
)

const Chef = () => (
  <section className="chef" id="chef">
    <div className="bubble">
      <blockquote>“At Shawarma Daddy, every dish tells a story rooted in my Syrian heritage and the rich culinary traditions of Kerala. Inspired by my great-grandfather’s recipes, passed down through 150 years of family tradition, I bring together authentic Syrian flavours and the bold, aromatic spices of Kerala masala. It’s a blend of two food cultures, crafted with passion and served with love. Every bite is a taste of my family’s legacy and the beautiful harmony of Syria and Kerala.”</blockquote>
      <p>Chef’s name, chef at Shawarma Daddy</p>
    </div>
    {/* Point this at the menu page or PDF when it exists */}
    <Link className="btn menu-btn" to="/menu">View menu</Link>
    <div className="photo"><img src={chefImg} alt="Our chef, smiling with arms crossed" /></div>
  </section>
)

const Special = () => (
  <section className="special" id="special">
    <h2 className="outline">{special.outline}</h2>
    <div className="special-grid">
      <div className="special-photo">
        <span className="dot dot-grey" aria-hidden="true" />
        <span className="dot dot-red" aria-hidden="true" />
        <span className="dot dot-wine" aria-hidden="true" />
        <img src={special.image} alt="Shawarma being prepared over live fire" loading="lazy" />
      </div>
      <div className="special-text">
        <h3>{special.title}</h3>
        <p className="script">{special.sub}</p>
        <p>{special.text}</p>
        <Link className="btn" to="/process">Learn more</Link>
      </div>
    </div>
  </section>
)

const Dish = ({ d }) => (
  <figure>
    <div className="disc"><img src={d.image} alt={d.name} loading="lazy" /></div>
    <figcaption><strong>{d.name}</strong><span>{d.note}</span></figcaption>
  </figure>
)

const Classics = () => (
  <section className="promo" id="classics">
    <div className="promo-grid">
      <Dish d={classics.dishes[0]} />
      <div className="mid">
        <p className="kicker">{classics.kicker}</p>
        <h2>{classics.title}</h2>
        <p className="sub">{classics.tagline}</p>
        <Link className="btn" to="/menu">View menu</Link>
      </div>
      <Dish d={classics.dishes[1]} />
    </div>
  </section>
)

function Reviews() {
  const track = useRef(null)
  const slide = dir => track.current.scrollBy({ left: dir * (track.current.firstChild.offsetWidth + 24), behavior: 'smooth' })
  return (
    <section className="reviews" id="reviews">
      <h2>Customer reviews</h2>
      <p>Sample text until Google reviews are connected.</p>
      <div className="rail">
      <button className="prev" aria-label="Previous reviews" onClick={() => slide(-1)}>←</button>
      <ul ref={track} tabIndex="0">
        {reviews.map(r => (
          <li key={r.name}>
            <span className="qmark" aria-hidden="true">“</span>
            <div className="stars" aria-label={`${r.stars} out of 5 stars`}>{'★'.repeat(r.stars) + '☆'.repeat(5 - r.stars)}</div>
            <p>{r.text}</p>
            <div className="who">
              <span className="avatar" aria-hidden="true">{r.name[0]}</span>
              <span><strong>{r.name}</strong><small>Google review</small></span>
            </div>
          </li>
        ))}
      </ul>
      <button className="next" aria-label="Next reviews" onClick={() => slide(1)}>→</button>
      </div>
    </section>
  )
}

const Instagram = () => (
  <section className="insta" id="instagram">
    <h2>Check us out on Instagram</h2>
    <ul>
      {instagram.posts.map(p => (
        <li key={p.id}>
          <a href={p.href} target="_blank" rel="noopener noreferrer" aria-label="Open this post on Instagram">
            {p.image && <img src={p.image} alt="" loading="lazy" />}
          </a>
        </li>
      ))}
    </ul>
  </section>
)

const Home = () => <main><Hero /><Chef /><Special /><Classics /><Reviews /><Instagram /></main>

const NotFound = () => (
  <main className="notfound"><h1>Page not found</h1><Link className="btn" to="/">Back to home</Link></main>
)

function App() {
  const loc = useLocation()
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
  }, [loc.pathname])

  useEffect(() => {
    // Scroll to a home page section when the link asks for one, otherwise to the top.
    const s = loc.state?.scroll
    if (s) {
      requestAnimationFrame(() => document.getElementById(s)?.scrollIntoView())
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }, [loc.key])
  return (
    <>
      <Nav home={loc.pathname === '/'} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/process" element={<Process />} />
        <Route path="/locations" element={<Locations />} />
        <Route path="/complaints" element={<Complaints />} />
        <Route path="/franchise" element={<Franchise />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <footer id="visit">
        <Link className="foot-logo" to="/" aria-label="Shawarma Daddy home"><img className="mark" src={logo} alt="" /></Link>
        <p className="foot-links">
          {links.map(([label, to]) => <Link key={to} to={to}>{label}</Link>)}
          <Link to="/complaints">Complaints</Link>
        </p>
        <p>Address, opening hours and phone number go here</p>
      </footer>
    </>
  )
}

// The single-file preview cannot use real URL paths, so it uses #/path. The real build uses /path.
const Router = import.meta.env.MODE === 'preview' ? HashRouter : BrowserRouter

// Shows a reload button instead of a blank page if something ever fails.
class Boundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() {
    return this.state.failed
      ? <div style={{ padding: '20vh 6vw', textAlign: 'center' }}><p>Something went wrong.</p><button style={{ width: 'auto', padding: '0 20px', marginTop: 16 }} onClick={() => location.reload()}>Reload</button></div>
      : this.props.children
  }
}

createRoot(document.getElementById('root')).render(<Boundary><Router><App /></Router></Boundary>)
