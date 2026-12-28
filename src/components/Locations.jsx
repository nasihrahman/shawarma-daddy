import { locations } from '../locations'
import maria from '../assets/maria.webp'
import shami from '../assets/shami.webp'

const dishes = { maria, shami }
const mapUrl = l => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(l.lines.join(', '))}`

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
              <div className={`loc-img ${l.tone}`}><img src={dishes[l.dish].src} alt="" loading="lazy" /></div>
              <h2>{l.name}</h2>
              <div className="loc-row">
                <address>{l.lines.map(line => <span key={line}>{line}</span>)}</address>
                <a className="map" href={mapUrl(l)} target="_blank" rel="noopener noreferrer">Map</a>
              </div>
              <a className="tel" href={`tel:${l.phone.replace(/\s/g, '')}`}>{l.phone}</a>
              <p className="hours">{l.hours}</p>
            </li>
          ))}
        </ul>
      </main>
    </>
  )
}
