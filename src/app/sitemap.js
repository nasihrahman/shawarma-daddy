import { publicPaths, site } from '../seo'

export default function sitemap() {
  return publicPaths.map(path => ({ url: new URL(path, site).href }))
}
