import { site } from '../seo'

export default function robots() {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: new URL('/sitemap.xml', site).href,
  }
}
