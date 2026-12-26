// SAMPLE process steps. Replace the wording and photos with the real ones.
import stand from './assets/stand.webp'
import maria from './assets/maria.webp'
import shami from './assets/shami.webp'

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
  { title: 'Marination', text: 'Fresh chicken rests overnight in yoghurt, garlic, lemon and our own blend of Syrian spices and Kerala masala, so the flavour goes all the way through.', tone: 'yellow', icon: 'M3 11h18a9 9 0 0 1-18 0zM8 7c0-2 2-2 2-4M14 7c0-2 2-2 2-4' },
  { title: 'Stacking', text: 'Every layer is stacked by hand on the spit, pressed down and topped with onion and fat, so it stays juicy as it roasts.', tone: 'red', icon: 'M12 3l9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5' },
  { title: 'Roasting over live fire', text: 'The spit turns slowly in front of the flame. The outside crisps and browns while the inside stays tender.', image: stand, alt: 'Shawarma being prepared over live fire' },
  { title: 'Carving to order', text: 'We never carve ahead. Each wrap or plate is shaved fresh from the spit, so you get it hot, with crisp edges.', tone: 'blue', icon: 'M20 4c-8 0-13 5-15 13l2 2c8-2 13-7 13-15zM5 19l-2 2' },
  { title: 'Wrapping', text: 'Warm flatbread, garlic sauce, pickles and the freshly carved meat are folded and toasted until golden.', tone: 'yellow', cutout: maria, alt: 'Maria shawarma' },
  { title: 'Served with love', text: 'Served straight away, wrapped tight and made the way the family has made it for generations.', tone: 'red', cutout: shami, alt: 'Shami shawarma' },
]
