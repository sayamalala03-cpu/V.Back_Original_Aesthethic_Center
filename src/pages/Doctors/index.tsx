import { Link, useParams } from 'react-router-dom'
import { ProfileCard } from '../../components/doctors/ProfileCard'
import { ProfileDetail } from '../../components/doctors/ProfileDetail'
import { SpecialistCard } from '../../components/doctors/SpecialistCard'
import { SpecialistDetail } from '../../components/doctors/SpecialistDetail'
import { Reveal } from '../../animations/Reveal'
import { getSpecialist, specialists } from '../../data/specialists'
import { getMember, getTeam } from '../../lib/team'
import { routes } from '../../lib/routes'
import '../../styles/team.css'

/** Handles /doctors (list) and /doctors/:slug (profile). */
export default function Doctors() {
  const { slug } = useParams()

  if (slug) {
    const person = getSpecialist(slug)
    if (person) return <main className="tpage"><SpecialistDetail person={person} /></main>
    const member = getMember(slug)
    if (!member) {
      return (
        <main className="tpage">
          <h1 className="t-h1">Profile not found</h1>
          <p className="t-bio">
            This profile is not available. <Link to={routes.doctors}>See the team</Link>.
          </p>
        </main>
      )
    }
    return (
      <main className="tpage">
        <ProfileDetail member={member} />
      </main>
    )
  }

  const members = getTeam()
  return (
    <main className="tpage">
      <header className="sp-head">
        <p className="sp-eyebrow"><span>Our team</span></p>
        <h1 className="sp-h1">The people behind your <em>care</em></h1>
        <p className="sp-sub">Meet the practitioners who guide consultations and treatment at V.Back Original Aesthetic Center.</p>
        <p className="t-note sp-notice" role="note">
          Sample team for a fictional clinic. The names and AI-generated portraits are placeholders, not real practitioners, and none carries a credential. They will be replaced when the clinic supplies verified details and photographs.
        </p>
      </header>

      <div className="sp-grid">
        {specialists.map((p, i) => (
          <SpecialistCard key={p.slug} person={p} delay={i * 0.08} />
        ))}
      </div>
      <p className="sp-closing"><span>A dedicated team. A shared commitment to your well-being.</span></p>

      <Reveal className="sp-philosophy">
        <h2 className="sp-quote">Expertise, <em>guided by understanding.</em></h2>
        <p className="t-bio">At V.Back, we believe thoughtful aesthetic care begins with listening. Every consultation should create space for questions, individual goals, and informed decisions.</p>
      </Reveal>

      <Reveal className="sp-cta">
        <h2 className="sp-cta-h">Care begins with a conversation.</h2>
        <p className="t-bio">Discover a more thoughtful approach to aesthetic consultations and personalized care.</p>
        <Link className="t-btn" to={routes.consultation}>Book a Consultation →</Link>
      </Reveal>

      {members.length > 0 && (
        <section aria-label="Draft profiles (development only)" className="sp-drafts">
          <p className="t-note">Draft profiles, visible only in development or a private preview.</p>
          <div className="tgrid">
            {members.map((m, i) => (
              <ProfileCard key={m.slug} member={m} delay={(i % 3) * 0.08} />
            ))}
          </div>
        </section>
      )}
    </main>
  )
}
