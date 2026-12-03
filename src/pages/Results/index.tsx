import { Link } from 'react-router-dom'
import { routes } from '../../lib/routes'
import { Picture } from '../../components/shared/Picture'
import { Reveal } from '../../animations/Reveal'
import { CompareSlider } from '../../components/results/CompareSlider'
import { resultCases } from '../../data/results'
import '../../styles/pages.css'
import '../../styles/results.css'

const standards = [
  {
    title: 'Written consent comes first',
    text: 'Nothing is published without a patient’s signed, specific written consent, kept on file with a reference.',
  },
  {
    title: 'Honest photographs',
    text: 'The same lighting, angle and distance before and after. No filters, retouching or reshaping.',
  },
  {
    title: 'No promises',
    text: 'Results differ from person to person. Nothing shown here is a guarantee or a prediction.',
  },
  {
    title: 'Reviewed before it is shown',
    text: 'A licensed practitioner checks each case before it goes on this page.',
  },
]

/**
 * Patient Results for a fictional clinic. It shows no photographs, testimonials or outcome claims,
 * because there are no patients. It explains the standard a real gallery would have to meet
 * (see docs/IMAGE-LIBRARY.md: a patient-result image must be supplied with written consent).
 */
export default function Results() {
  return (
    <main className="pg">
      <header className="rs-hero">
        <div className="rs-face" aria-hidden="true"><Picture id="journal-hero" sizes="(min-width: 960px) 45vw, 100vw" priority style={{ height: '100%' }} /></div>
        <div className="wrap rs-hero-wrap">
          <div className="rs-copy">
            <p className="eyebrow rs-eyebrow">Patient results</p>
            <h1 className="pg-h1">
              Results, shown <em>responsibly.</em>
            </h1>
            <p className="pg-lede">
              Before-and-after photographs are some of the most persuasive things a clinic can publish, and some of the easiest to
              misuse. This is the standard this page is built to follow.
            </p>
            <span className="rs-rule" aria-hidden="true" />
          </div>
        </div>
      </header>

      <section className="wrap rs-cases" aria-labelledby="rs-cases-h">
        <h2 id="rs-cases-h" className="sr-only">Illustrative comparisons</h2>
        <p className="rs-disclaimer" role="note">
          <span className="pg-tag">Illustrative concepts</span>
          These faces are AI-generated visual concepts for a fictional clinic. They are not real patients and not real treatment results. Every real result differs, and nothing here is a promise or a guarantee.
        </p>
        <div className="rs-grid">
          {resultCases.map((c, i) => (
            <Reveal key={c.id} delay={i * 0.08}>
              <article className="rs-card">
                <CompareSlider before={c.before} after={c.after} label={c.title} />
                <div className="rs-card-body">
                  <p className="rs-cat">{c.category}</p>
                  <h3 className="rs-title">{c.title}</h3>
                  <p className="rs-cap">{c.caption}</p>
                  <span className="rs-tag">Illustrative concept</span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="wrap" aria-label="Our promise">
        <ul className="rs-strip">
          <li><svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z M8.5 12l2.5 2.5 4.5-5" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" strokeLinecap="round" /></svg><div><strong>Ethical standards</strong><span>Responsible and transparent presentation of results.</span></div></li>
          <li><svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><circle cx="9" cy="8" r="3" fill="none" stroke="currentColor" strokeWidth="1.3" /><path d="M3.5 19c.5-3.5 2.7-5 5.5-5s5 1.5 5.5 5 M16 6a2.6 2.6 0 010 5 M17.5 14c2 .4 3 2 3.2 4.5" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" /></svg><div><strong>Expert care</strong><span>Guided by experienced medical professionals.</span></div></li>
          <li><svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path d="M12 20s-7.5-4.6-7.5-10A4.2 4.2 0 0112 7.6 4.2 4.2 0 0119.5 10c0 5.4-7.5 10-7.5 10z" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" /></svg><div><strong>Your confidence</strong><span>Our priority, always.</span></div></li>
          <li className="rs-strip-cta"><Link className="btn btn-cta btn-lg" to={routes.consultation}><i className="dot" aria-hidden="true" />Book a Consultation <span className="arr" aria-hidden="true">{'→'}</span></Link></li>
        </ul>
      </section>

      <section className="pg-std wrap" aria-labelledby="std-h">
        <h2 id="std-h" className="pg-h2">
          Our standards
        </h2>
        <ol>
          {standards.map((s, i) => (
            <li key={s.title}>
              <span className="pg-n">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="pg-cta wrap">
        <h2 className="pg-h2">Want to talk through what is realistic?</h2>
        <Link className="btn btn-cta btn-lg" to={routes.consultation}>
          <i className="dot" aria-hidden="true" />
          Book a Consultation <span className="arr" aria-hidden="true">{'→'}</span>
        </Link>
      </section>
    </main>
  )
}
