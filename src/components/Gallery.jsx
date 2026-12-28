'use client'

import Image from 'next/image'
import { useRef, useState } from 'react'
import { classics, special } from '../content'
import chef from '../assets/chef-marwan.webp'

const photos = [
  { image: special.image, name: 'Over the flame', alt: 'Shawarma roasting over live fire', style: 'roast' },
  ...classics.dishes.map(dish => ({ ...dish, alt: dish.note, style: 'dish' })),
  { image: chef, name: 'Chef Marwan', alt: 'Our chef smiling with arms crossed', style: 'portrait' },
]

export default function Gallery() {
  const dialog = useRef(null)
  const [index, setIndex] = useState(0)
  const current = photos[index]

  function move(direction) {
    setIndex(i => (i + direction + photos.length) % photos.length)
  }

  return (
    <main className="gallery">
      <h1>Gallery</h1>
      <div className="gallery-grid">
        {photos.map((photo, i) => (
          <button
            key={photo.image.src}
            className={`gallery-tile ${photo.style}`}
            aria-label={`Enlarge photo: ${photo.name}`}
            aria-haspopup="dialog"
            onClick={() => {
              setIndex(i)
              dialog.current.showModal()
            }}
          >
            <Image sizes="(max-width: 760px) 90vw, 380px" src={photo.image} alt={photo.alt} />
            <span>{photo.name}</span>
          </button>
        ))}
      </div>
      <dialog
        className="gallery-view"
        ref={dialog}
        aria-label="Photo viewer"
        onKeyDown={event => {
          if (event.key === 'ArrowLeft') move(-1)
          if (event.key === 'ArrowRight') move(1)
        }}
      >
        <button className="gallery-close" aria-label="Close photo" onClick={() => dialog.current.close()}>×</button>
        <Image sizes="(max-width: 940px) 92vw, 860px" src={current.image} alt={current.alt} />
        <div>
          <button aria-label="Previous photo" onClick={() => move(-1)}>←</button>
          <p aria-live="polite">{current.name} · {index + 1}/{photos.length}</p>
          <button aria-label="Next photo" onClick={() => move(1)}>→</button>
        </div>
      </dialog>
    </main>
  )
}
