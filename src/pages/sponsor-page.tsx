import { PageShell } from '../layout'

const levels: [string, string, string[]][] = [
  ['Bronze', '$500–1,000', ['Info session with general members', 'Posts on NSBE FAU social media', 'Logo on our website for one semester']],
  ['Silver', '$1,000–3,000', ['Everything in Bronze', 'Logo on our website for the academic year', 'Resume book of all NSBE FAU members']],
  ['Gold', '$3,000+', ['Everything in Silver', 'An award in your company’s name, given to one of our members']],
]

const sponsorshipOptions = ['Internships & full-time hires', 'Company presentations', 'Company tours', 'Job shadowing', 'General support', 'Sponsoring an event', 'Member awards', 'Scholarships', 'Sending students to Convention', 'In-kind equipment donations', 'Branded gift items']

export function SponsorPage() {
  return <PageShell><section className="section sponsor-intro"><div className="shell sponsor-intro-grid"><div><h1>Sponsor NSBE</h1><p className="lead">Your support funds guest speakers at weekly meetings, study nights, cultural events, NSBE Jr. outreach in South Florida, and gets our members to Regional and National conventions.</p></div><div className="button-stack"><a className="button primary" href="mailto:nsbe@fau.edu?subject=Intent%20to%20sponsor">Intent to sponsor</a><a className="button secondary" href="mailto:nsbe@fau.edu?subject=Sponsor%20packet">Request sponsor packet</a></div></div></section>
    <section className="section gray-section gold-top"><div className="shell"><h2>Donation levels</h2><div className="level-grid">{levels.map(([name, amount, benefits]) => <article className={`level-card ${name.toLowerCase()}`} key={name}><p className="label">{name}</p><h3>{amount}</h3><ul>{benefits.map((benefit) => <li key={benefit}>{benefit}</li>)}</ul></article>)}</div></div></section>
    <section className="section"><div className="shell sponsor-details"><article className="number-list"><h2>How to sponsor</h2><p><b>1.</b> Fill out the intent to sponsor form.</p><p><b>2.</b> Donate online through the FAU Foundation, or mail a check payable to <strong>FAU Foundation</strong> with the memo “NSBE FAU Chapter.”</p><p><b>3.</b> Review the sponsor packet and choose your level.</p></article><article className="sponsor-options"><h2>What sponsorship can look like</h2><div>{sponsorshipOptions.map((item) => <p key={item}>{item}</p>)}</div></article></div></section>
  </PageShell>
}
