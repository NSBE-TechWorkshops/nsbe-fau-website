import type { ReactNode } from 'react'
import { Link, useRouterState } from '@tanstack/react-router'
import { paperAssets } from './content'

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/what-is-nsbe', label: 'What is NSBE' },
  { to: '/become-a-member', label: 'Becoming a Member' },
  { to: '/sponsor', label: 'Sponsor NSBE' },
  { to: '/executive-board', label: 'Executive Board' },
] as const

export function SiteHeader() {
  const pathname = useRouterState({ select: (state) => state.location.pathname })

  return <>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <div className="utility-bar"><div className="shell utility-content"><strong>FLORIDA ATLANTIC UNIVERSITY</strong><span /> <span>Student Organization</span></div></div>
    <header className="site-header">
      <div className="shell brand-row">
        <img className="logo" src={paperAssets.logo} alt="NSBE logo" />
        <div><p className="brand-name">National Society of Black Engineers</p><p className="brand-chapter">Florida Atlantic University Chapter · Boca Raton</p></div>
      </div>
      <nav className="site-nav" aria-label="Main navigation"><div className="shell nav-scroll">
        {navItems.map((item) => <Link key={item.to} to={item.to} className={pathname === item.to ? 'active' : ''}>{item.label}</Link>)}
        <a href="https://nsbe.org" target="_blank" rel="noreferrer">NSBE.org ↗</a>
      </div></nav>
    </header>
  </>
}

export function SiteFooter() {
  return <footer className="site-footer"><div className="shell footer-content"><div><p>NSBE · Florida Atlantic University</p><small>777 Glades Road, Boca Raton, FL 33431</small></div><div className="footer-links"><a href="https://www.fau.edu/policies/">Privacy</a><a href="https://www.fau.edu/legal/">Legal &amp; Trademarks</a><a href="https://www.fau.edu/map/">Campus Map</a></div></div></footer>
}

export function PageShell({ children }: { children: ReactNode }) {
  return <><SiteHeader /><main id="main-content">{children}</main><SiteFooter /></>
}
