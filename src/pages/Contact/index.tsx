import { Link } from 'react-router-dom'
import { routes } from '../../lib/routes'
import { useTitle } from '../../lib/useTitle'
import '../../styles/pages.css'
import '../../styles/info.css'

const items = [
  { n: '01', title: 'Visit', text: 'The address and opening hours would appear here, with a map.' },
  { n: '02', title: 'Call or message', text: 'The clinic’s phone number and messaging options would appear here.' },
  { n: '03', title: 'Email', text: 'A contact email and a short reply-time note would appear here.' },
]

export default function Contact() {
  useTitle('Contact')
  return (
    <main className="pg">
      <header className="pg-head wrap">
        <p className="eyebrow">Contact</p>
        <h1 className="pg-h1">
          Get in <em>touch</em>
        </h1>
        <p className="pg-lede">The simplest way to start is a consultation request. Contact details for a real clinic would be listed below.</p>
        <p className="pg-sample" role="note">
          <span className="pg-tag">Sample page</span>
          V.Back Original is a fictional clinic, so no real address, phone number or email is shown here.
        </p>
      </header>
      <section className="wrap in-block" aria-label="How to reach the clinic">
        <ol className="in-list">
          {items.map((p) => (
            <li key={p.n}>
              <span className="pg-n">{p.n}</span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </li>
          ))}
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
