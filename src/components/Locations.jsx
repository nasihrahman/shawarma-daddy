import Link from 'next/link'
import { locations, outletMapUrl, outletPhoneUrl } from '../locations'
import OutletPhoto from './OutletPhoto'
import storefront from '../assets/storefront.gif'

export default function Locations() {
  return (
    <>
      <header className="loc-hero">
        <img src={storefront.src} width={storefront.width} height={storefront.height} alt="Shawarma Daddy storefront" />
      </header>
      <main className="loc-page">
        <h1>Locations</h1>
        <ul>
          {locations.map(l => (
            <li key={l.name}>
              <Link className="loc-link" href={l.path}>
                <OutletPhoto outlet={l} />
                <h2>{l.name} <span>View outlet <span aria-hidden="true">→</span></span></h2>
              </Link>
              <div className="loc-row">
                <address>{l.lines.map(line => <span key={line}>{line}</span>)}</address>
                <a className="map" href={outletMapUrl(l)} target="_blank" rel="noopener noreferrer">Map</a>
              </div>
              <a className="tel" href={outletPhoneUrl(l)}>{l.phone}</a>
              <p className="hours">{l.hours}</p>
            </li>
          ))}
        </ul>
      </main>
    </>
  )
}
