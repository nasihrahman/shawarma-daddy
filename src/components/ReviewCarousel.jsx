'use client'

import { useRef } from 'react'

export default function ReviewCarousel({ reviews }) {
  const track = useRef(null)
  const slide = dir => track.current.scrollBy({ left: dir * (track.current.firstChild.offsetWidth + 24), behavior: 'smooth' })
  return (
    <div className="rail">
      {reviews.length > 1 && <button className="prev" aria-label="Previous reviews" onClick={() => slide(-1)}>←</button>}
      <ul ref={track} tabIndex="0">
        {reviews.map(review => (
          <li key={review.id}>
            <span className="qmark" aria-hidden="true">“</span>
            <div className="stars" aria-label={`${review.stars} out of 5 stars`}>
              {'★'.repeat(review.stars) + '☆'.repeat(5 - review.stars)}
            </div>
            <p>{review.text}</p>
            <div className="who">
              <span className="avatar" aria-hidden="true">{review.name[0]}</span>
              <span><strong>{review.name}</strong><small translate="no">Google Maps</small></span>
            </div>
          </li>
        ))}
      </ul>
      {reviews.length > 1 && <button className="next" aria-label="Next reviews" onClick={() => slide(1)}>→</button>}
    </div>
  )
}
