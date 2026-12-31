import { locations, outletMapUrl } from '../locations'
import { getGoogleReviews } from '../google-reviews'
import ReviewCarousel from './ReviewCarousel'

export default async function Reviews() {
  const outletName = process.env.GOOGLE_REVIEWS_OUTLET?.trim() || 'Kakkanad'
  const outlet = locations.find(location => location.name === outletName)
  if (!outlet) return null

  const reviews = await getGoogleReviews()

  return (
    <section className="reviews" id="reviews" data-nosnippet="">
      <h2>What Our Customers Say</h2>
      {reviews.length > 0 && <ReviewCarousel reviews={reviews} />}
      <a className="btn reviews-maps" href={outletMapUrl(outlet)} target="_blank" rel="noopener noreferrer">
        Read all reviews
      </a>
    </section>
  )
}
