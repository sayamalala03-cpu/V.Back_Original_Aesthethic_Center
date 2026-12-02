import { Link } from 'react-router-dom'
import { routes } from '../../lib/routes'
import { useTitle } from '../../lib/useTitle'
import '../../styles/pages.css'
import '../../styles/info.css'

import { contact } from '../../data/contact'

export default function Contact() {
  useTitle('Contact')
  return (
    <main className="pg">
      <header className="pg-head wrap">
        <p className="eyebrow">Contact</p>
        <h1 className="pg-h1">
          Get in <em>touch</em>
        </h1>
        <p className="pg-lede">{contact.intro}</p>
      </header>
      <section className="wrap in-block" aria-label="How to reach the clinic">
        <ol className="in-list">
          <li>
            <span className="pg-n">01</span>
            <h3>Visit</h3>
            <div className="in-body">
            <p>{contact.address}</p>
            <p>{contact.hours}</p>
            <p><a className="btn btn-ghost" href={contact.mapsUrl} target="_blank" rel="noopener noreferrer">View on Google Maps<span className="sr-only"> (opens in a new tab)</span></a></p>
            </div>
          </li>
          <li>
            <span className="pg-n">02</span>
            <h3>Call or message</h3>
            <div className="in-body">
            <p>Phone / SMS: <a className="tlink" href={contact.phoneHref}>{contact.phoneDisplay}</a></p>
            <p>Facebook / Messenger: <a className="tlink" href={contact.facebookUrl} target="_blank" rel="noopener noreferrer">{contact.facebookName}<span className="sr-only"> (opens in a new tab)</span></a></p>
            </div>
          </li>
          <li>
            <span className="pg-n">03</span>
            <h3>Email</h3>
            <div className="in-body">
            <p><a className="tlink" href={`mailto:${contact.email}`}>{contact.email}</a></p>
            <p>{contact.replyNote}</p>
            </div>
          </li>
        </ol>
      </section>
      <section className="wrap pg-cta">
        <h2 className="pg-h2">Ready to talk?</h2>
        <Link className="btn btn-cta btn-lg" to={routes.consultation}>
          <i className="dot" aria-hidden="true" />Book a Consultation <span className="arr" aria-hidden="true">→</span>
        </Link>
      </section>
    </main>
  )
}
