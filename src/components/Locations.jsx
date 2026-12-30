import { locations, outletMapUrl, outletPhoneUrl } from '../locations'
import maria from '../assets/maria.webp'
import shami from '../assets/shami.webp'

export default function Locations() {
  return (
    <>
      <header className="loc-hero">
        <img src={maria.src} alt="" />
        <img src={shami.src} alt="" />
      </header>
      <main className="loc-page">
        <h1>Locations</h1>
        <ul>
          {locations.map(l => (
            <li key={l.name}>
              <div className={`loc-img ${l.tone}`}>
                <img
                  className="loc-outlet-photo"
                  src={l.photo.src}
                  alt={l.photoAlt ?? ''}
                  style={l.photoPosition ? { objectPosition: l.photoPosition } : undefined}
                  loading="lazy"
                />
              </div>
              <h2>{l.name}</h2>
              <div className="loc-row">
                <address>{l.lines.map(line => <span key={line}>{line}</span>)}</address>
                <a className="map" href={outletMapUrl(l)} target="_blank" rel="noopener noreferrer">Map</a>
              </div>
              <a className="tel" href={outletPhoneUrl(l)}>{l.phone}</a>
              {l.hours && <p className="hours">{l.hours}</p>}
            </li>
          ))}
        </ul>
      </main>
    </>
  )
}
