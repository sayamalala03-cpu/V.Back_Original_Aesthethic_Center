import { Link } from 'react-router-dom'
import { Picture } from '../../components/shared/Picture'
import { site } from '../../data/site'
import { routes } from '../../lib/routes'
import { useTitle } from '../../lib/useTitle'
import '../../styles/pages.css'
import '../../styles/info.css'

const principles = [
  { n: '01', title: 'Consultation before treatment', text: 'Every plan starts with a conversation about goals, health history and what is realistic, with no pressure to book.' },
  { n: '02', title: 'Refinement, not reinvention', text: 'The aim is balanced, natural-looking care that suits the person, guided by modern techniques and careful judgement.' },
  { n: '03', title: 'Plain, honest information', text: 'Risks, recovery and limits are explained clearly and in advance, and nothing is promised that cannot be.' },
]

export default function About() {
  useTitle('About')
  return (
    <main className="pg">
      <header className="pg-head wrap">
        <p className="eyebrow">About</p>
        <h1 className="pg-h1">
          Advanced aesthetics, <em>quietly refined</em>
        </h1>
        <p className="pg-lede">{site.statement} {site.supporting}</p>
        <p className="pg-sample" role="note">
          <span className="pg-tag">Sample page</span>
          V.Back Original is a fictional clinic made for a portfolio. The story below is sample copy, and the images are AI-generated concepts.
        </p>
      </header>

      <section className="wrap in-split" aria-label="Our story">
        <div className="in-text">
          <p>
            V.Back Original Aesthetic Center is imagined as a calm, modern clinic where skin health and facial and body aesthetics are
            approached with care. The setting is warm and unhurried, with ivory, champagne and gold tones, soft light and clear explanations.
          </p>
          <p>
            This sample page shows how the clinic’s story could be told once real details are supplied: who founded it, where it started,
            and what it believes about good aesthetic care.
          </p>
          <Link className="btn btn-cta btn-lg" to={routes.consultation}>
            <i className="dot" aria-hidden="true" />Book a Consultation <span className="arr" aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="in-pics">
          <figure>
            <Picture id="brand-reception" sizes="(min-width: 900px) 22vw, 45vw" />
            <figcaption>AI-generated concept of a reception</figcaption>
          </figure>
          <figure>
            <Picture id="brand-treatment-room" sizes="(min-width: 900px) 22vw, 45vw" />
            <figcaption>AI-generated concept of a treatment room</figcaption>
          </figure>
        </div>
      </section>

      <section className="wrap in-block" aria-labelledby="in-principles">
        <h2 className="pg-h2" id="in-principles">How we would work</h2>
        <ol className="in-list" style={{ marginTop: 'var(--s-6)' }}>
          {principles.map((p) => (
            <li key={p.n}>
              <span className="pg-n">{p.n}</span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="wrap pg-cta">
        <h2 className="pg-h2">Explore the treatments</h2>
        <Link className="btn btn-ghost btn-lg" to={routes.treatments}>See all treatments</Link>
      </section>
    </main>
  )
}
