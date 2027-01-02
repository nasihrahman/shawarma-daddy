import portrait from './assets/about-chef.webp'
﻿import logo from './assets/logo.webp'
import wraps from './assets/special-sauce.webp'
import chef from './assets/legacy-chef.webp'
import { locations, outletMapUrl } from './locations'

export const site = new URL(process.env.SITE_URL || 'https://shawarmadaddy.in')
const brand = 'Shawarma Daddy'
const preview = process.env.VERCEL_ENV === 'preview'
const pages = {
  '/': {
    tabTitle: 'Home',
    title: 'Shawarma Daddy | Syrian Shawarma with Kerala Spices',
    description: 'Discover our 150-year-old family recipe, where Syrian spices meet Kerala masala. Explore our shawarma menu, signature garlic sauce and kitchen.',
  },
  '/about': {
    tabTitle: 'About Us',
    title: 'About Shawarma Daddy | Chef Marwan & Our Family Story',
    description: 'Discover how Shawarma Daddy grew from a 300-square-foot kiosk to multiple outlets and how Chef Marwan blends Syrian spices with Kerala masala.',
    photo: portrait,
  },
  '/menu': {
    tabTitle: 'Menu',
    title: 'Shawarma Menu & Prices | Shawarma Daddy',
    description: 'Browse chicken shawarma rolls, Shami shawarma, Arabic meals and family packs. Compare prices in rupees, fillings and serving sizes.',
  },
  '/process': {
    tabTitle: 'Our Kitchen',
    title: 'Our Kitchen | Shawarma Daddy',
    description: 'Meet the chef behind our Syrian family recipe and see how we prepare chicken, blend Kerala spices and make our signature garlic sauce.',
    photo: chef,
  },
  '/gallery': {
    tabTitle: 'Gallery',
    title: 'Shawarma Photos & Kitchen Gallery | Shawarma Daddy',
    description: 'Take a look inside our kitchen and see our chef, slow-roasted chicken, golden Maria wedges and Shami shawarma.',
  },
  '/locations': {
    tabTitle: 'Locations',
    title: 'Outlet Locations | Shawarma Daddy',
    description: 'Find Shawarma Daddy in Kakkanad, Edappally, Aluva and MG Road. Check opening hours, call an outlet or get directions.',
  },
  '/franchise': {
    tabTitle: 'Franchise',
    title: 'Shawarma Franchise Enquiry | Shawarma Daddy',
    description: 'Explore a Shawarma Daddy franchise, from recipes and team training to launch support. Share your preferred city and investment budget.',
  },
  '/complaints': {
    tabTitle: 'Feedback & Complaints',
    title: 'Customer Feedback & Complaints | Shawarma Daddy',
    description: 'Tell Shawarma Daddy about your experience with food, service, delivery or billing. Include your outlet and order details.',
  },
}

for (const outlet of locations) {
  pages[outlet.path] = {
    tabTitle: `Shawarma in ${outlet.locality}`,
    title: `${brand} | ${outlet.locality}`,
    description: `Visit ${brand} at ${outlet.street}, ${outlet.locality}. ${outlet.hours}. View the menu, call the outlet or get directions.`,
    photo: outlet.photo,
    photoAlt: outlet.photoAlt,
  }
}

export const publicPaths = Object.keys(pages)

export function pageMetadata(path) {
  const { tabTitle, title, description, photo = wraps, photoAlt } = pages[path]
  const url = new URL(path, site).href
  const image = {
    url: new URL(photo.src, site).href,
    width: photo.width,
    height: photo.height,
    alt: photoAlt ?? (photo === wraps ? 'Chicken shawarma wraps with garlic sauce' : 'Shawarma Daddy chef'),
  }
  return {
    title: `${tabTitle} : ${brand}`,
    description,
    alternates: { canonical: url },
    robots: { index: !preview, follow: true },
    openGraph: { type: 'website', siteName: brand, locale: 'en_IN', title, description, url, images: [image] },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  }
}

export const business = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: brand,
  url: site.href,
  logo: new URL(logo.src, site).href,
  description: pages['/'].description,
}

export function restaurantSchema(outlet) {
  const time = hour => `${String(hour).padStart(2, '0')}:00`
  return {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: `${brand} ${outlet.name}`,
    url: new URL(outlet.path, site).href,
    image: new URL(outlet.photo.src, site).href,
    telephone: outlet.phone.replace(/\s/g, ''),
    hasMap: outletMapUrl(outlet),
    hasMenu: new URL('/menu', site).href,
    servesCuisine: ['Syrian', 'Kerala'],
    address: {
      '@type': 'PostalAddress',
      streetAddress: outlet.street,
      addressLocality: outlet.locality,
      addressRegion: 'Kerala',
      postalCode: outlet.postalCode,
      addressCountry: 'IN',
    },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: time(outlet.opens),
      closes: time(outlet.closes),
    },
  }
}
