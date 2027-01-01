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
// Optional fallback posts. Give each post an id, image URL and Instagram permalink.
export const instagram = {
  url: 'https://www.instagram.com/shawarmadaddy/',
  posts: [],
}

// Blue "classics" section. Swap names, notes or photos here.
import maria from './assets/maria.webp'
import shami from './assets/shami.webp'
export const classics = {
  kicker: 'New Launch',
  title: 'Maria & Shami',
  // tagline: 'Two legends. One wrap.',
  dishes: [
    { name: 'Maria Shawarma', note: 'Golden, folded and cut in wedges', image: maria },
    { name: 'Shami Shawarma', note: 'Stacked, crisp and loaded', image: shami },
  ],
}

// "How we make our shawarmas special" section. Edit the wording here.
import stand from './assets/stand-grill.webp'
export const special = {
  outline: 'Shawarma Made with Passion',
  title: 'The Shawarma Daddy way',
  // sub: 'Slow-roasted, hand-carved, rolled fresh',
  text: 'Our chef blends spices from around the world into a signature masala tailored to Indian tastes. We carefully time the marinade, slow-roast the chicken over live fire and carve it to order. We finish each shawarma with our signature sauce, made in our central kitchen for a consistent taste at every outlet.',
  image: stand,
}
