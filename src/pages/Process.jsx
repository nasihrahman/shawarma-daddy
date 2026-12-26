import { Link } from 'react-router-dom'
import { processVideoEmbedUrl, steps } from '../process'

export default function Process() {
  return (
    <main className="proc-page">
      <header className="proc-head">
        <p className="kicker">From fire to flatbread</p>
        <h1>How we make it</h1>
        <p>Six steps, no shortcuts. This is how every Shawarma Daddy shawarma gets made.</p>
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
      <ol>
        {steps.map((s, i) => (
          <li key={s.title} className={i % 2 ? 'flip' : ''}>
            <div className="proc-text">
              <span className="num">{String(i + 1).padStart(2, '0')}</span>
              <h2>{s.title}</h2>
              <p>{s.text}</p>
            </div>
            <div className={`proc-img ${s.tone || ''}`}>
              {s.image && <img className="photo-fill" src={s.image} alt={s.alt} loading="lazy" />}
              {s.cutout && <img className="cutout" src={s.cutout} alt={s.alt} loading="lazy" />}
              {s.icon && <svg viewBox="0 0 24 24" aria-hidden="true"><path d={s.icon} /></svg>}
            </div>
          </li>
        ))}
      </ol>
      <Link className="btn back" to="/menu">See the menu</Link>
    </main>
  )
}
