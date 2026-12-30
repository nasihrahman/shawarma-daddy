import portrait from './assets/about-chef.webp'
﻿import logo from './assets/logo.webp'
import wraps from './assets/special-sauce.webp'
import chef from './assets/legacy-chef.webp'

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
    description: 'Find Shawarma Daddy outlets, phone numbers and directions.',
    noIndex: true,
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

export const publicPaths = Object.keys(pages).filter(path => !pages[path].noIndex)

export function pageMetadata(path) {
  const { tabTitle, title, description, photo = wraps, noIndex } = pages[path]
  const url = new URL(path, site).href
  const image = {
    url: new URL(photo.src, site).href,
    width: photo.width,
    height: photo.height,
    alt: photo === wraps ? 'Chicken shawarma wraps with garlic sauce' : 'Shawarma Daddy chef',
  }
  return {
    title: `${tabTitle} : ${brand}`,
    description,
    alternates: { canonical: url },
    robots: { index: !preview && !noIndex, follow: true },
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
