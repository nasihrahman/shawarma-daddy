import { instagram } from '../content'
import { getInstagramPosts } from '../instagram'

export default async function Instagram() {
  const latestPosts = await getInstagramPosts()
  const posts = latestPosts.length ? latestPosts : instagram.posts.filter(post => post.image && post.href)

  return (
    <section className="insta" id="instagram">
      <h2>Check us out on Instagram</h2>
      {posts.length > 0 && (
        <ul>
          {posts.map(post => (
            <li key={post.id}>
              <a href={post.href} target="_blank" rel="noopener noreferrer" aria-label="Open post on Instagram">
                <img src={post.image} alt="" loading="lazy" />
              </a>
            </li>
          ))}
        </ul>
      )}
      <a className="btn insta-follow" href={instagram.url} target="_blank" rel="noopener noreferrer">
        Follow @shawarmadaddy
      </a>
    </section>
  )
}
