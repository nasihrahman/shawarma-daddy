import Link from 'next/link'
import { menu } from '../menu'

const tagInfo = {
  spicy: { label: 'Spicy', path: 'M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-4-1-6 1-10z' },
  veg: { label: 'Vegetarian', path: 'M5 19C5 9 11 4 20 4c0 9-5 15-13 15M5 19c2-5 5-8 9-10' },
  best: { label: 'Bestseller', path: 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z' },
}

const Tag = ({ id }) => (
  <svg className={`tag tag-${id}`} viewBox="0 0 24 24" role="img" aria-label={tagInfo[id].label}>
    <title>{tagInfo[id].label}</title>
    <path d={tagInfo[id].path} />
  </svg>
)

// Hand-drawn rotisserie cone, used instead of a photo.
const Rotisserie = () => (
  <svg className="spit" viewBox="0 0 260 340" aria-hidden="true">
    <line x1="130" y1="14" x2="130" y2="326" stroke="var(--brand-light)" strokeWidth="6" strokeLinecap="round" />
    {Array.from({ length: 9 }, (_, i) => (
      <ellipse key={i} cx="130" cy={74 + i * 26} rx={92 - i * 7} ry="17" fill={['#a8480c', '#c7651a', '#8a3a0c'][i % 3]} />
    ))}
    <ellipse cx="130" cy="58" rx="46" ry="14" fill="#e3121f" />
    <circle cx="130" cy="40" r="14" fill="#ffc400" />
    {[28, 218].map(x => (
      <path key={x} d={`M${x} 290c-14-16 8-28-2-50 22 10 24 30 12 44`} fill="#ffc400" opacity=".9" />
    ))}
  </svg>
)

const menuSchema = {
  '@context': 'https://schema.org',
  '@type': 'Menu',
  name: 'Shawarma Daddy Menu',
  hasMenuSection: menu.map(category => ({
    '@type': 'MenuSection',
    name: category.title,
    hasMenuItem: category.items.map(item => ({
      '@type': 'MenuItem',
      name: item.name,
      description: item.desc || undefined,
      offers: typeof item.price === 'number'
        ? { '@type': 'Offer', price: item.price, priceCurrency: 'INR' }
        : undefined,
    })),
  })),
}

export default function Menu() {
  return (
    <>
      <header className="menu-hero">
        <div>
          <p className="eyebrow">Fresh off the spit</p>
          <h1>Our menu</h1>
          {/* <p>Marinated overnight, carved to order, wrapped warm.</p> */}
          <ul className="legend">
            {Object.keys(tagInfo).map(id => <li key={id}><Tag id={id} />{tagInfo[id].label}</li>)}
          </ul>
        </div>
        <Rotisserie />
      </header>
      <main className="menu-page">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(menuSchema).replace(/</g, '\\u003c') }} />
        {menu.map(cat => (
          <section key={cat.title} className="cat">
            <div className="cat-head"><h2>{cat.title}</h2><span /></div>
            <p className="note">{cat.note}</p>
            <ul>
              {cat.items.map(it => (
                <li key={it.name}>
                  <div className="row">
                    <span className="name">{it.name}{it.tags.map(t => <Tag key={t} id={t} />)}</span>
                    <span className="dots" aria-hidden="true" />
                    <span className="price">₹{it.price}</span>
                  </div>
                  <p>{it.desc}</p>
                </li>
              ))}
            </ul>
          </section>
        ))}
        <Link className="btn back" href="/locations">Order Now</Link>
      </main>
    </>
  )
}
