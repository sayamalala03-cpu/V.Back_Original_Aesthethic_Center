import { Link } from 'react-router-dom'
import { Picture } from '../shared/Picture'
import { Reveal } from '../../animations/Reveal'
import { profileFields, type Specialist } from '../../data/specialists'
import { routes } from '../../lib/routes'

/** Profile page for a sample specialist. Every unverified field is shown as "To be provided", never invented. */
export function SpecialistDetail({ person }: { person: Specialist }) {
  return (
    <article className="tdetail">
      <div className="tdetail-hero">
        <Reveal className="tdetail-portrait">
          <div className="t-arch"><Picture id={person.portraitId} sizes="(min-width: 960px) 40vw, 90vw" priority /></div>
        </Reveal>
        <div className="tdetail-intro">
          <p className="t-eyebrow">{person.role}</p>
          <h1 className="t-h1">{person.name}</h1>
          <p className="t-role">{person.specialty}</p>
          <p className="t-bio">{person.bio}</p>
          <p className="t-note" role="note">Sample placeholder. This name and the AI-generated portrait are a fictional visual concept, not a real practitioner.</p>
          <div className="t-actions">
            <Link className="t-btn" to={routes.consultation}>Book a Consultation →</Link>
            <Link className="t-btn t-btn-ghost" to={routes.doctors}>All specialists</Link>
          </div>
        </div>
      </div>
      <Reveal className="tblock">
        <h2 className="t-h2">Profile details</h2>
        <ul className="t-list">
          {profileFields.map((f) => (
            <li key={f}>{f}<span className="t-flag">To be provided by the clinic</span></li>
          ))}
        </ul>
      </Reveal>
    </article>
  )
}
