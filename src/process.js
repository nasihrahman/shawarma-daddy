import shami from './assets/shami.webp'
import legacyChef from './assets/legacy-chef.webp'
import specialSauce from './assets/special-sauce.webp'

// Paste a YouTube watch, share, or embed link here. Leave blank for the placeholder.
const processVideoUrl = 'https://www.youtube.com/watch?v=DTGPI0VVr7Y'

function youtubeEmbedUrl(link) {
  if (!link) return ''
  let url
  try {
    url = new URL(link)
  } catch {
    return ''
  }

  const host = url.hostname.replace(/^(www|m)\./, '')
  if (!['youtube.com', 'youtube-nocookie.com', 'youtu.be'].includes(host)) return ''

  const [, type, pathId] = url.pathname.split('/')
  let id
  if (host === 'youtu.be') id = type
  else if (type === 'watch') id = url.searchParams.get('v')
  else if (['embed', 'shorts', 'live'].includes(type)) id = pathId

  return /^[\w-]{11}$/.test(id || '') ? `https://www.youtube-nocookie.com/embed/${id}` : ''
}

export const processVideoEmbedUrl = youtubeEmbedUrl(processVideoUrl)

export const steps = [
  {
    title: 'A 150-year-old legacy shawarma recipe',
    text: 'Our chef inherited his great-grandfather’s shawarma recipe. Today, he pairs its traditional Syrian spices with the bold flavours of Kerala.',
    image: legacyChef,
    alt: 'Shawarma Daddy chef wearing a red headband in the kitchen',
  },
  {
    title: 'Cold storage and quality checks',
    text: 'Our team stores the chicken in our central cold kitchen and carries out quality checks there.',
    tone: 'blue',
    icon: 'M12 2v20M9 4l3 3 3-3M9 20l3-3 3 3M3 7l18 10M3 17 21 7M3 10l4-1-1-4M18 19l-1-4 4-1M3 14l4 1-1 4M18 5l-1 4 4 1',
  },
  { title: 'Marination', text: 'Fresh chicken rests overnight in yoghurt, garlic, lemon and our own blend of Syrian spices and Kerala masala, so the flavour goes all the way through.', tone: 'yellow', icon: 'M3 11h18a9 9 0 0 1-18 0zM8 7c0-2 2-2 2-4M14 7c0-2 2-2 2-4' },
  {
    title: 'It all starts in our central kitchen',
    text: 'From marinating the chicken to making our signature sauces, we prepare everything in one central kitchen to keep flavour, quality and food safety standards consistent across our outlets.',
    tone: 'yellow',
    icon: 'M6 3h12v4H6zM7 7v2l-2 3v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7l-2-3V7M5 12h14M5 18h14M10 15h4',
  },
  {
    title: 'Our signature in-house special sauce',
    text: 'We make our garlic sauce in-house. Its creamy texture and punch of garlic balance the smoky edges of the chicken.',
    image: specialSauce,
    alt: 'Two chicken shawarma wraps with creamy garlic sauce on a wooden board',
  },
  { title: 'Served with love', text: 'Served straight away, wrapped tight and made the way the family has made it for generations.', tone: 'red', cutout: shami, alt: 'Shami shawarma' },
]
