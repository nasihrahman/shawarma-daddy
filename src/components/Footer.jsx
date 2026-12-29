import Link from 'next/link'
import logo from '../assets/logo.webp'
import wordmark from '../assets/wordmark.webp'

export default function Footer() {
  return (
    <footer className="site-footer" id="visit">
      <Link className="footer-brand" href="/" aria-label="Shawarma Daddy home">
        <img className="footer-mark" src={logo.src} width={logo.width} height={logo.height} alt="" />
        <img className="footer-wordmark" src={wordmark.src} width={wordmark.width} height={wordmark.height} alt="" />
      </Link>
      <div className="footer-socials">
        <a href="https://www.instagram.com/shawarmadaddy/" aria-label="Shawarma Daddy on Instagram">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
          </svg>
        </a>
        <a href="https://www.facebook.com/search/pages/?q=Shawarma%20Daddy" aria-label="Find Shawarma Daddy on Facebook">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M14 22v-9h3l.5-3.5H14V7.25c0-1.02.28-1.75 1.75-1.75h1.9V2.37c-.33-.04-1.46-.14-2.77-.14-2.75 0-4.63 1.68-4.63 4.76V9.5H7.3V13h2.95v9H14z" />
          </svg>
        </a>
      </div>
      <div className="footer-actions">
        <Link href="/complaints">Feedback &amp; Complaints</Link>
        <Link className="footer-find" href="/locations">Find Us</Link>
      </div>
    </footer>
  )
}
