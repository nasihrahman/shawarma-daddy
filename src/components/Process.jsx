import Image from 'next/image'
import Link from 'next/link'
import { processVideoEmbedUrl, steps } from '../process'

export default function Process() {
  return (
    <main className="proc-page">
      <header className="proc-head">
        <p className="kicker">Behind the Flavour</p>
        <h1>Syria Meets India in Every Bite</h1>
        <p>Our chef brings Syrian spices and Kerala masala together in a family recipe passed down for generations.</p>
      </header>
      {/* Uncomment after replacing the sample link in src/process.js. */}
      {/*
      <div className="proc-video">
        {processVideoEmbedUrl ? (
          <iframe
            src={processVideoEmbedUrl}
            title="How we make our shawarma at Shawarma Daddy"
            loading="lazy"
            allow="encrypted-media; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <div className="proc-preview">
            <p>Behind the scenes</p>
            <h2>Video coming soon</h2>
          </div>
        )}
      </div>
      */}
      <ul>
        {steps.map((s, i) => (
          <li key={s.title} className={i % 2 ? 'flip' : ''}>
            <div className="proc-text">
              <h2>{s.title}</h2>
              <p>{s.text}</p>
            </div>
            <div className={`proc-img ${s.tone || ''}`}>
              {s.image && <Image sizes="(max-width: 860px) 94vw, 600px" className="photo-fill" src={s.image} alt={s.alt} loading="lazy" />}
              {s.cutout && <img className="cutout" src={s.cutout.src} alt={s.alt} loading="lazy" />}
              {s.icon && <svg viewBox="0 0 24 24" aria-hidden="true"><path d={s.icon} /></svg>}
            </div>
          </li>
        ))}
      </ul>
      <Link className="btn back" href="/menu">See the menu</Link>
    </main>
  )
}
