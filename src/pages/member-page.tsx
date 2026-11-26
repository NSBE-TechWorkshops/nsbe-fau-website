import { PageShell } from '../layout'

const steps = [
  ['Become a fee-paying member', 'Sign up at NSBE.org. Collegiate membership is $15 and gives you access to NSBE scholarships and other member-only opportunities.'],
  ['Attend monthly meetings', 'Attending weekly general body meetings is required for full-time chapter membership.'],
  ['Meet with the E-Board', 'Meet with any board member and bring a copy of your resume.'],
]

export function MemberPage() {
  return <PageShell><section className="section member-layout"><div className="shell member-grid"><div><h1>How to join</h1><p className="lead">Anyone can come to our meetings. To become a full member of the chapter, you’ll need to do three things.</p><ol className="steps">{steps.map(([title, copy], index) => <li key={title}><b>{index + 1}.</b><div><h2>{title}</h2><p>{copy}</p></div></li>)}</ol><div className="button-row"><a className="button primary" href="https://nsbe.org" target="_blank" rel="noreferrer">Join on NSBE.org</a><a className="button secondary" href="mailto:nsbe@fau.edu?subject=Meeting%20schedule">Meeting schedule</a></div></div><aside className="contact-card"><h2>Contact NSBE FAU</h2><div><p className="label">Location</p><p>Engineering East (EE-96), Boca Raton Campus</p></div><div><p className="label">Email</p><a href="mailto:nsbe@fau.edu">nsbe@fau.edu</a></div><div><p className="label">Follow</p><a href="https://www.instagram.com/nsbe_fau/" target="_blank" rel="noreferrer">@nsbe_fau on Instagram</a><a href="https://www.linkedin.com/company/nsbefau/about/" target="_blank" rel="noreferrer">NSBE FAU on LinkedIn ↗</a></div></aside></div></section></PageShell>
}
