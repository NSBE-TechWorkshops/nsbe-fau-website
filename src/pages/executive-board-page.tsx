import { boardGroups, type BoardMember } from '../content'
import { PageShell } from '../layout'

function MemberCard({ member }: { member: BoardMember }) {
  return <article className="member-card">
    {member.image ? <img src={member.image} alt={`${member.name}, ${member.role}`} /> : <div className="member-placeholder" aria-label={`Photo coming soon for ${member.name}`}><span>{member.name.charAt(0)}</span></div>}
    <h3>{member.name}</h3><p>{member.role}</p><small>{member.degree}</small>
  </article>
}

export function ExecutiveBoardPage() {
  return <PageShell><section className="section board-intro"><div className="shell"><h1>Executive Board</h1><p className="lead">Meet our E-board.</p></div></section><section className="section board-section"><div className="shell board-groups">{boardGroups.map((group) => <section key={group.title}><h2>{group.title}</h2><div className="board-grid">{group.members.map((member) => <MemberCard key={member.name} member={member} />)}</div></section>)}</div></section></PageShell>
}
