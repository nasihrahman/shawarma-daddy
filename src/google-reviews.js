import { connection } from 'next/server'

const stars = { ONE: 1, TWO: 2, THREE: 3, FOUR: 4, FIVE: 5 }
const reviewLimit = 5
const minimumRating = 4
let accessToken
let expiresAt = 0

async function getAccessToken(credentials, signal) {
  if (accessToken && Date.now() < expiresAt) return accessToken

  const response = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    body: new URLSearchParams({ ...credentials, grant_type: 'refresh_token' }),
    cache: 'no-store',
    signal,
  })
  if (!response.ok) throw new Error(`OAuth refresh returned HTTP ${response.status}`)

  const token = await response.json()
  if (!token.access_token) throw new Error('OAuth refresh returned no access token')
  accessToken = token.access_token
  expiresAt = Date.now() + Math.max(0, token.expires_in - 60) * 1000
  return accessToken
}

export async function getGoogleReviews() {
  const account = process.env.GOOGLE_BUSINESS_ACCOUNT_ID?.trim()
  const location = process.env.GOOGLE_BUSINESS_LOCATION_ID?.trim()
  const credentials = {
    client_id: process.env.GOOGLE_BUSINESS_CLIENT_ID?.trim(),
    client_secret: process.env.GOOGLE_BUSINESS_CLIENT_SECRET?.trim(),
    refresh_token: process.env.GOOGLE_BUSINESS_REFRESH_TOKEN?.trim(),
  }
  if (!/^\d+$/.test(account ?? '') || !/^\d+$/.test(location ?? '') || Object.values(credentials).some(value => !value)) {
    return []
  }

  await connection()

  const signal = AbortSignal.timeout(5000)
  const reviews = []
  const url = new URL(`https://mybusiness.googleapis.com/v4/accounts/${account}/locations/${location}/reviews`)
  url.searchParams.set('orderBy', 'rating desc')
  url.searchParams.set('pageSize', '50')

  try {
    const token = await getAccessToken(credentials, signal)
    const seenPages = new Set()

    while (reviews.length < reviewLimit) {
      const response = await fetch(url, {
        headers: { Authorization: `Bearer ${token}` },
        cache: 'no-store',
        signal,
      })
      if (!response.ok) {
        if (response.status === 401) expiresAt = 0
        throw new Error(`Review listing returned HTTP ${response.status}`)
      }

      const page = await response.json()
      for (const review of page.reviews ?? []) {
        const rating = stars[review.starRating]
        if (!Number.isInteger(rating)) continue
        // Google sorts by rating, so subsequent reviews cannot meet the cutoff.
        if (rating < minimumRating) return reviews
        if (!review.reviewId || !review.comment?.trim()) continue
        reviews.push({
          id: review.reviewId,
          stars: rating,
          name: review.reviewer?.isAnonymous ? 'Anonymous reviewer' : review.reviewer?.displayName || 'Google reviewer',
          text: review.comment,
        })
        if (reviews.length === reviewLimit) break
      }

      if (!page.nextPageToken || seenPages.has(page.nextPageToken)) break
      seenPages.add(page.nextPageToken)
      url.searchParams.set('pageToken', page.nextPageToken)
    }
  } catch (error) {
    const status = error.message.match(/^(?:OAuth refresh|Review listing) returned HTTP \d{3}$/)?.[0]
    console.warn(status ?? 'Google Business Profile reviews are unavailable')
  }

  return reviews
}
