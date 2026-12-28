import Link from 'next/link'
import Navbar from '../components/Navbar'
import { links } from '../content'
import logo from '../assets/logo.webp'
import '../styles.css'

export const viewport = { viewportFit: 'cover' }

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700&family=Poppins:ital,wght@0,500;0,600;1,400&display=swap" rel="stylesheet" />
      </head>
      <body id="root">
        <Navbar />
        {children}
        <footer id="visit">
          <Link className="foot-logo" href="/" aria-label="Shawarma Daddy home"><img className="mark" src={logo.src} alt="" /></Link>
          <p className="foot-links">
            {links.map(([label, to]) => <Link key={to} href={to}>{label}</Link>)}
            <Link href="/complaints">Complaints</Link>
          </p>
          <Link href="/locations">Find an outlet</Link>
        </footer>
      </body>
    </html>
  )
}
