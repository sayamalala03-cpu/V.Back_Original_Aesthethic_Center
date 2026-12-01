import { Link } from 'react-router-dom'
import { RevealHeading } from '../../animations/RevealHeading'
import { Reveal } from '../../animations/Reveal'
import { FilmFrame } from '../shared/FilmFrame'
import { films } from '../../data/films'
import { standards } from '../../data/home'
import { routes } from '../../lib/routes'
import { SampleTag } from './Story'

export function Standards() {
  return (
    <section className="section" id="standards" aria-labelledby="hm-std-h">
      <div className="wrap hm-std-grid">
        <figure className="hm-std-film">
          <div className="hm-std-film-frame"><FilmFrame film={films.clinician} /></div>
          <figcaption className="hm-wide-cap"><b>In the clinic</b><span>AI-generated concept film. Not a real clinician or clinic.</span></figcaption>
        </figure>
        <div className="hm-std-cols">
          <Reveal className="hm-head">
            <p className="eyebrow">Standards &amp; patient experience</p>
            <SampleTag />
            <RevealHeading className="hm-h2" id="hm-std-h" parts={[{ text: 'Trust is' }, { text: 'shown,', em: true }, { text: 'never assumed.' }]} />
          </Reveal>
          {standards.map((s) => (
            <Reveal key={s.title}>
              <div className="hm-note">
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </Reveal>
          ))}
          <Link className="tlink" to={routes.consultation}>Book a Consultation</Link>
        </div>
      </div>
    </section>
  )
}
