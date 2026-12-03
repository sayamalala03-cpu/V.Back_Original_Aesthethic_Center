import { Link } from 'react-router-dom'
import { Picture } from '../shared/Picture'
import { Reveal } from '../../animations/Reveal'
import { routes } from '../../lib/routes'
import type { Specialist } from '../../data/specialists'

/** One sample specialist card: portrait, name, specialty label, one-line description, View Profile. */
export function SpecialistCard({ person, delay = 0 }: { person: Specialist; delay?: number }) {
  const to = routes.doctor(person.slug)
  return (
    <Reveal delay={delay}>
      <article className="sp-card">
        <Link to={to} className="sp-media" tabIndex={-1} aria-hidden="true">
          <Picture id={person.portraitId} sizes="(min-width: 960px) 30vw, (min-width: 640px) 45vw, 92vw" />
        </Link>
        <div className="sp-body">
          <h2 className="sp-name">{person.name}</h2>
          <p className="sp-role">{person.role}</p>
          <p className="sp-bio">{person.bio}</p>
          <span className="sp-rule" aria-hidden="true" />
          <Link className="sp-link" to={to}>
            View Profile<span className="sr-only">: {person.name}</span> <span aria-hidden="true">→</span>
          </Link>
          <span className="sp-tag">Sample placeholder</span>
        </div>
      </article>
    </Reveal>
  )
}
