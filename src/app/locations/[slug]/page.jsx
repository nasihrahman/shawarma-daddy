import Link from 'next/link'
import { notFound } from 'next/navigation'
import { locations, outletMapUrl, outletPhoneUrl } from '../../../locations'
import { pageMetadata, restaurantSchema } from '../../../seo'
import OutletPhoto from '../../../components/OutletPhoto'

export const dynamicParams = false

export function generateStaticParams() {
  return locations.map(({ slug }) => ({ slug }))
}

async function getOutlet(params) {
  const { slug } = await params
  const outlet = locations.find(location => location.slug === slug)
  if (!outlet) notFound()
  return outlet
}

export async function generateMetadata({ params }) {
  const outlet = await getOutlet(params)
  return pageMetadata(outlet.path)
}

export default async function OutletPage({ params }) {
  const outlet = await getOutlet(params)
  const jsonLd = JSON.stringify(restaurantSchema(outlet)).replace(/</g, '\\u003c')

  return (
    <main className="outlet-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <div className="outlet-layout">
        <Link className="outlet-back" href="/locations">← All locations</Link>
        <OutletPhoto outlet={outlet} />
        <div className="outlet-details">
          <h1><span>Shawarma Daddy</span> {outlet.name}</h1>
          <address>{outlet.lines.map(line => <span key={line}>{line}</span>)}</address>
          <p className="hours">{outlet.hours}</p>
          <a className="tel" href={outletPhoneUrl(outlet)}>{outlet.phone}</a>
          <div className="outlet-actions">
            <a className="map" href={outletMapUrl(outlet)} target="_blank" rel="noopener noreferrer">Get directions</a>
            <Link className="btn" href="/menu">View menu</Link>
          </div>
        </div>
      </div>
    </main>
  )
}
