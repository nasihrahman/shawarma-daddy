import { business, pageMetadata } from '../seo'
import Link from 'next/link'
import Image from 'next/image'
import { instagram, classics, special } from '../content'
import chefImg from '../assets/chef-marwan.webp'
import HeroVideo from '../components/HeroVideo'
import Reviews from '../components/Reviews'

export const metadata = pageMetadata('/')

const Hero = () => (
  <header className="hero" id="home">
    <HeroVideo />
    <div>
      <h1 className="sr-only">Shawarma Daddy</h1>
      <p>Simply delicious</p>
      <Link className="btn" href="/locations">Order now</Link>
    </div>
  </header>
)

const Chef = () => (
  <section className="chef" id="chef">
    <div className="bubble">
      <blockquote>“At Shawarma Daddy, every dish tells a story rooted in my Syrian heritage and the rich culinary traditions of Kerala. Inspired by my great-grandfather’s recipes, passed down through 150 years of family tradition, I bring together authentic Syrian flavours and the bold, aromatic spices of Kerala masala. It’s a blend of two food cultures, crafted with passion and served with love. Every bite is a taste of my family’s legacy and the beautiful harmony of Syria and Kerala.”</blockquote>
      <p>Chef Marwan, Shawarma Daddy</p>
    </div>
    <Link className="btn menu-btn" href="/menu">View menu</Link>
    <div className="photo"><Image sizes="(max-width: 860px) 100vw, 50vw" src={chefImg} alt="Our chef, smiling with arms crossed" /></div>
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
        <Image sizes="420px" src={special.image} alt="Shawarma being prepared over live fire" loading="lazy" />
      </div>
      <div className="special-text">
        <h3>{special.title}</h3>
        <p className="script">{special.sub}</p>
        <p>{special.text}</p>
        <Link className="special-link" href="/process">Learn more</Link>
      </div>
    </div>
  </section>
)

const Dish = ({ d }) => (
  <figure>
    <div className="disc"><Image sizes="(max-width: 860px) 90vw, 33vw" src={d.image} alt={d.name} loading="lazy" /></div>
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
        <Link className="btn" href="/menu">View menu</Link>
      </div>
      <Dish d={classics.dishes[1]} />
    </div>
  </section>
)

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

export default function Home() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(business).replace(/</g, '\\u003c') }} />
      <Hero />
      <Chef />
      <Special />
      <Classics />
      <Reviews />
      <Instagram />
    </main>
  )
}
