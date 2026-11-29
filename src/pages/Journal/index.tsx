import { Link } from 'react-router-dom'
import { routes } from '../../lib/routes'
import { useTitle } from '../../lib/useTitle'
import '../../styles/pages.css'
import '../../styles/info.css'

const topics = [
  { n: '01', title: 'What happens at a first consultation', text: 'A plain walk-through of the questions, the examination and how a plan is agreed.' },
  { n: '02', title: 'Questions to ask before any procedure', text: 'A short checklist for talking with a practitioner about risks, recovery and alternatives.' },
  { n: '03', title: 'Caring for your skin after treatment', text: 'General principles of aftercare, with a reminder that each person’s instructions come from their practitioner.' },
]

export default function Journal() {
  useTitle('Journal')
  return (
    <main className="pg">
      <header className="pg-head wrap">
        <p className="eyebrow">Journal</p>
        <h1 className="pg-h1">
          Notes on <em>care</em>
        </h1>
        <p className="pg-lede">Articles that would help people prepare for treatment, in clear language and without hype.</p>
        <p className="pg-sample" role="note">
          <span className="pg-tag">Sample page</span>
          No articles are published yet. These are sample topics that show how the journal would be laid out.
        </p>
      </header>
      <section className="wrap in-block" aria-label="Sample topics">
        <ol className="in-list">
          {topics.map((p) => (
            <li key={p.n}>
              <span className="pg-n">{p.n}</span>
              <h3>{p.title}</h3>
              <p>{p.text} <em>Sample topic, not yet written.</em></p>
            </li>
          ))}
        </ol>
      </section>
      <section className="wrap pg-cta">
        <h2 className="pg-h2">Have a question now?</h2>
        <Link className="btn btn-ghost btn-lg" to={routes.consultation}>Ask for a consultation</Link>
      </section>
    </main>
  )
}
