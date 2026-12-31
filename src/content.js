// Edit the site's text here.
// [label, route, optional home-page section to scroll to]
export const links = [
  ['Menu', '/menu'],
  ['About Us', '/about'],
  ['Our Kitchen', '/process'],
  ['Gallery', '/gallery'],
  ['Locations', '/locations'],
  ['Franchise', '/franchise'],
]
// SAMPLE reviews. Replace with real ones before launch.
export const reviews = [
  { name: 'Sample reviewer 1', stars: 5, text: 'Placeholder for a real review about the chicken shawarma.' },
  { name: 'Sample reviewer 2', stars: 4, text: 'Placeholder for a real review about the service.' },
  { name: 'Sample reviewer 3', stars: 5, text: 'Placeholder for a real review about the garlic sauce.' },
  { name: 'Sample reviewer 4', stars: 5, text: 'Placeholder for a real review about the portions.' },
]
// Optional fallback posts. Give each post an id, image URL and Instagram permalink.
export const instagram = {
  url: 'https://www.instagram.com/shawarmadaddy/',
  posts: [],
}

// Blue "classics" section. Swap names, notes or photos here.
import maria from './assets/maria.webp'
import shami from './assets/shami.webp'
export const classics = {
  kicker: 'Shawarma Daddy’s',
  title: 'Maria & Shami',
  // tagline: 'Two legends. One wrap.',
  dishes: [
    { name: 'Maria Shawarma', note: 'Golden, folded and cut in wedges', image: maria },
    { name: 'Shami Shawarma', note: 'Stacked, crisp and loaded', image: shami },
  ],
}

// "How we make our shawarmas special" section. Edit the wording here.
import stand from './assets/stand.webp'
export const special = {
  outline: 'Shawarma Made with Passion',
  title: 'The Shawarma Daddy way',
  sub: 'Slow-roasted, hand-carved, rolled fresh',
  text: 'Our chef inherited a 150-year-old shawarma recipe that his great-grandfather passed down through the family. Today, he blends the Syrian spices of that recipe with Kerala masala to marinate the chicken. We stack it by hand, slow-roast it over live fire and carve it to order, then wrap it in warm flatbread with our signature garlic sauce.',
  image: stand,
}
