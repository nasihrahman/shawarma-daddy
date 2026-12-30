'use client'

import { useRef } from 'react'
import { reviews } from '../content'

export default function Reviews() {
  const track = useRef(null)
  const slide = dir => track.current.scrollBy({ left: dir * (track.current.firstChild.offsetWidth + 24), behavior: 'smooth' })
  return (
    <section className="reviews" id="reviews" data-nosnippet="">
      <h2>What Our Customers Say</h2>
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
