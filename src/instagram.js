export async function getInstagramPosts() {
  const token = process.env.INSTAGRAM_ACCESS_TOKEN?.trim()
  const userId = process.env.INSTAGRAM_USER_ID?.trim()
  if (!token || !userId || !/^\d+$/.test(userId)) return []

  const url = new URL(`https://graph.instagram.com/v25.0/${userId}/media`)
  url.searchParams.set('fields', 'id,media_type,media_url,thumbnail_url,permalink')
  url.searchParams.set('limit', '12')

  try {
    const response = await fetch(url, {
      headers: { Authorization: `Bearer ${token}` },
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(5000),
    })
    if (!response.ok) {
      console.warn(`Instagram feed request failed (HTTP ${response.status})`)
      return []
    }

    const { data } = await response.json()
    if (!Array.isArray(data)) return []

    return data
      .map(post => ({
        id: post.id,
        image: post.media_type === 'VIDEO' ? post.thumbnail_url : post.media_url,
        href: post.permalink,
      }))
      .filter(post => post.id && post.image?.startsWith('https://') && post.href?.startsWith('https://www.instagram.com/'))
      .slice(0, 6)
  } catch {
    console.warn('Instagram feed is temporarily unavailable')
    return []
  }
}
