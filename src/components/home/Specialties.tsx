import { Link } from 'react-router-dom'
import { RevealHeading } from '../../animations/RevealHeading'
import { Reveal } from '../../animations/Reveal'
import { FilmFrame } from '../shared/FilmFrame'
import { films, type FilmId } from '../../data/films'
import { Picture } from '../shared/Picture'
import { categoryImages } from '../../data/images'
import { categories } from '../../data/treatments'
import { routes } from '../../lib/routes'
import { SampleTag } from './Story'

/** Categories that have a concept film for their card; the rest show a still image. */
const cardFilm: Record<string, FilmId> = {
  'eye-surgery': 'catEye', 'rhinoplasty': 'catRhino', 'face-lifting-and-contouring': 'catFace',
  'body-procedures': 'catBody', 'laser-and-energy-based': 'catLaser',
}

const kindLabel = { surgical: 'Surgical', 'non-surgical': 'Non-surgical', mixed: 'Surgical and non-surgical' } as const

export function Specialties() {
  return (
    <section className="section hm-specialties" id="specialties" aria-labelledby="hm-sp-h">
      {/* The whole "Radiance" film stays in view behind the list while you scroll; an ivory wash keeps the words easy to read */}
      <div className="hm-spec-bg"><FilmFrame film={films.hero} threshold={0.05} /></div>
      <div className="hm-spec-scrim" aria-hidden="true" />
      <div className="wrap">
        <Reveal className="hm-head">
          <p className="eyebrow">Our specialties</p>
          <RevealHeading className="hm-h2" id="hm-sp-h" parts={[{ text: 'Six areas of' }, { text: 'aesthetic care.', em: true }]} />
          <p className="hm-lede">Each treatment is discussed in a consultation first, so you can ask questions before deciding anything.</p>
          <SampleTag>Sample content · labels unverified</SampleTag>
        </Reveal>
        <div className="hm-cards">
          {categories.map((c, i) => (
            <Reveal key={c.slug} delay={(i % 3) * 0.08}>
              <article className="hm-card">
                <div className="hm-card-img">
                  {cardFilm[c.slug]
                    ? <FilmFrame film={films[cardFilm[c.slug]]} />
                    : <Picture id={categoryImages[c.slug]} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw" style={{ height: '100%' }} />}
                  <span className="hm-card-num">{c.number}</span>
                </div>
                <div className="hm-card-body">
                  <span className="hm-kind">{kindLabel[c.kind]} · {c.treatments.length} treatments</span>
                  <h3><Link className="hm-card-link" to={routes.category(c.slug)}>{c.name}</Link></h3>
                  <p>{c.tagline}</p>
                  <span className="hm-card-cta" aria-hidden="true">Explore treatments <i>→</i></span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <div className="hm-more"><Link className="tlink" to={routes.treatments}>See all treatments</Link></div>
        <p className="hm-spec-note">Background and card films: AI-generated concept films and images. Not real patients.</p>
      </div>
    </section>
  )
}
