import { PageShell } from '../layout'

const pillars = [
  ['Pre-Collegiate Initiative', 'High School Outreach. Bringing engineering to South Florida high schools.', 'NSBE Jr. Programs for students before high school.', 'SEEK. A summer engineering experience for kids.'],
  ['Collegiate', 'College chapters across six regions nationwide.', 'Your chapter is the bridge between students and working professionals.'],
  ['Professionals', 'Alumni and industry partners.', 'Professional chapters and special-interest groups by degree and gender.'],
]

export function WhatIsNsbePage() {
  return <PageShell><section className="section intro-section"><div className="shell narrow"><h1>What is NSBE?</h1><p>FAU is part of NSBE Region 3, which covers the Southeast, the Caribbean, and South America. Members network at the Fall Regional Conference each year, and every spring the National Convention brings together thousands of students and professionals.</p></div></section>
    <section className="section gray-section"><div className="shell history-grid"><div><h2>Our history</h2><p>NSBE started at Purdue University, where two Black engineering students formed the Black Society of Engineers in 1971. In April 1975, students from schools across the country met at Purdue and founded the National Society of Black Engineers.</p><p>Fifty years later, it’s one of the largest student-governed organizations in the United States.</p></div><div className="stat-grid"><div><strong>24,000+</strong><span>members worldwide</span></div><div><strong>700+</strong><span>chapters in the U.S. and abroad</span></div><div><strong>15,000</strong><span>collegiate students</span></div><div><strong>6</strong><span>regions. FAU is in <b>Region 3</b>.</span></div><small>Source: nsbe.org, November 2026</small></div></div></section>
    <section className="section"><div className="shell pillar-grid">{pillars.map(([title, ...details], index) => <article className={`pillar pillar-${index}`} key={title}><h2>{title}</h2>{details.map((detail) => <p key={detail}>{detail}</p>)}</article>)}</div></section>
  </PageShell>
}
