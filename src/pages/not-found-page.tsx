import { Link } from '@tanstack/react-router'
import { PageShell } from '../layout'

export function NotFoundPage() {
  return <PageShell><section className="section"><div className="shell narrow"><h1>Page not found</h1><p className="lead">The page you requested is not part of the NSBE FAU site.</p><Link className="button primary" to="/">Return home</Link></div></section></PageShell>
}
