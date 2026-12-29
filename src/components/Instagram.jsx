import { instagram } from '../content'

export default function Instagram() {
  return (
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
}
