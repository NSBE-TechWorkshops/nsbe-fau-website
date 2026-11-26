import { Link } from '@tanstack/react-router'
import { paperAssets } from '../content'
import { PageShell } from '../layout'

export function HomePage() {
  return <PageShell>
    <section className="home-hero" style={{ backgroundImage: `linear-gradient(90deg, rgba(0,0,0,.87) 0%, rgba(0,0,0,.48) 46%, rgba(0,0,0,.08) 100%), url(${paperAssets.hero})` }}>
      <div className="shell hero-content"><div><h1>NSBE at Florida Atlantic University</h1></div><div className="hero-copy"><p>We’re the FAU chapter of the National Society of Black Engineers. Students of any major are welcome. Come to our monthly meeting and see what we’re about.</p><Link className="button primary" to="/become-a-member">Become a member</Link></div></div>
      <div className="shell hero-caption">Our chapter at the NSBE Annual Convention</div>
    </section>
    <section className="section gray-section gold-top"><div className="shell"><h2>What we stand for</h2><div className="mission-grid"><article><p className="label">NSBE mission statement</p><blockquote>“To increase the number of culturally responsible Black engineers who excel academically, succeed professionally and positively impact the community.”</blockquote></article><article><p className="label">Vision</p><blockquote>A world where engineering is a mainstream career in communities of color, and Black people exceed parity in entering the field, earning degrees, and succeeding professionally.</blockquote></article></div></div></section>
  </PageShell>
}
