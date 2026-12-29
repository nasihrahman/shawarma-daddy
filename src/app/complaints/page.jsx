import { pageMetadata } from '../../seo'
import { ComplaintForm } from '../../components/Forms'
import { locations, outletMapUrl, outletPhoneUrl } from '../../locations'

export const metadata = pageMetadata('/complaints')

export default function Complaints() {
  return (
    <main className="complaint-page">
      <div className="complaint-layout">
        <h1>Feedback &amp; Complaints</h1>
        <div className="complaint-grid">
          <section className="complaint-form" aria-label="Feedback form">
            <p className="complaint-intro">Tell us about your visit or order. For immediate help, call your outlet directly.</p>
            <ComplaintForm />
          </section>
          <section className="complaint-outlets" aria-labelledby="complaint-outlets-title">
            <h2 id="complaint-outlets-title">Call an outlet</h2>
            <ul>
              {locations.map(outlet => (
                <li key={outlet.name}>
                  <h3>{outlet.name}</h3>
                  <div className="complaint-outlet-details">
                    <address>{outlet.lines.map(line => <span key={line}>{line}</span>)}</address>
                    <a className="complaint-map" href={outletMapUrl(outlet)} aria-label={`Map for ${outlet.name}`}>Map</a>
                  </div>
                  <a className="complaint-phone" href={outletPhoneUrl(outlet)} aria-label={`Call ${outlet.name} at ${outlet.phone}`}>{outlet.phone}</a>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </main>
  )
}
