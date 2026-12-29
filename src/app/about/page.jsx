import Image from 'next/image'
import Link from 'next/link'
import chef from '../../assets/about-chef.webp'
import Instagram from '../../components/Instagram'
import { pageMetadata } from '../../seo'

export const metadata = pageMetadata('/about')

export default function About() {
  return (
    <main className="about">
      <header className="about-story">
        <div>
          <p className="kicker">About Shawarma Daddy</p>
          <h1>From Syria<br />to Kerala</h1>
          <p>Shawarma Daddy started in a 300-square-foot kiosk. Today, we serve customers at multiple outlets, but the recipe behind our shawarma goes back much further than that first little kitchen.</p>
          <p>Chef Marwan inherited a 150-year-old Syrian shawarma recipe passed down through his family from his great-grandfather. Marwan brought a taste of Kerala to it, blending Kerala masala with the Syrian spices that give his family’s recipe its warmth.</p>
        </div>
        <div className="about-portrait">
          <Image src={chef} alt="Smiling Shawarma Daddy chef wearing a red headband" sizes="(max-width: 860px) 80vw, 412px" loading="eager" />
        </div>
      </header>
      <div className="about-kitchen">
        <section>
          <h2>How we explore flavour</h2>
          <p>Our team studies the spices and masalas used in kitchens across Spain, Turkey, Syria, Lebanon and China. We’re curious about how different cooks blend spices and how they balance heat, aroma and sweetness.</p>
          <p>That research gives us fresh ideas for our own kitchen. For Chef Marwan, the question is how those ideas might complement the Syrian spices and Kerala masala in his shawarma.</p>
        </section>
        <section>
          <h2>Food safety across our outlets</h2>
          <p>Our dedicated quality control team oversees sanitation and safe food handling across our central kitchen and all our outlets. The team checks that staff follow cleaning and sanitising procedures for work surfaces and equipment.</p>
          <p>In our central kitchen, we keep chicken in cold storage and carry out quality checks before preparation.</p>
          <p>We also marinate the chicken and prepare our signature sauces there, so each outlet starts with the same ingredients prepared the same way.</p>
        </section>
      </div>
      <section className="about-note" aria-labelledby="chef-note">
        <div>
          <h2 id="chef-note">In Marwan’s words</h2>
          <blockquote>“At Shawarma Daddy, every dish tells a story rooted in my Syrian heritage and the rich culinary traditions of Kerala.”</blockquote>
          <Link className="btn" href="/process">Explore our kitchen</Link>
          <Link className="about-menu" href="/menu">View our menu</Link>
        </div>
      </section>
      <Instagram />
    </main>
  )
}
