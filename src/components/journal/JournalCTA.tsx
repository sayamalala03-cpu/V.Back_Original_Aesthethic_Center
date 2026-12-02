import { Link } from 'react-router-dom'
import { routes } from '../../lib/routes'

export function JournalCTA() {
  return (
    <section className="wrap jn-cta" aria-labelledby="jn-cta-h">
      <h2 id="jn-cta-h">Have a question about your <em>next step?</em></h2>
      <p>Every aesthetic journey begins with a thoughtful conversation.</p>
      <Link className="btn btn-cta btn-lg" to={routes.consultation}>Ask for a Consultation <span aria-hidden="true">→</span></Link>
    </section>
  )
}
