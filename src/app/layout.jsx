import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import logo from '../assets/logo.webp'
import '../styles.css'

export const viewport = { viewportFit: 'cover' }
export const metadata = {
  icons: { icon: { url: logo.src, type: 'image/webp' } },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700&family=Poppins:ital,wght@0,500;0,600;1,400&display=swap" rel="stylesheet" />
      </head>
      <body id="root">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  )
}
