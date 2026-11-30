import { type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { Picture } from '../shared/Picture'
import { FilmFrame } from '../shared/FilmFrame'
import { films } from '../../data/films'
import { Parallax } from '../../animations/Parallax'
import { site } from '../../data/site'
import { routes } from '../../lib/routes'

export function Hero({ intro = false }: { intro?: boolean }) {
  const i = (n: number) => ({ '--i': n }) as CSSProperties

  return (
    <section className="hm-hero" data-intro={intro ? 'true' : 'false'} aria-labelledby="hm-h1">
      {/* Layer 1: full-screen editorial photograph, drifting slowly as you scroll */}
      <div className="hm-bg" aria-hidden="true">
        <Parallax className="hm-bg-px" travel={70} from="top">
          <div className="hm-bg-in"><Picture id="hero-main" sizes="100vw" style={{ height: '100%' }} /></div>
        </Parallax>
      </div>
      {/* Layer 2: a soft wash so the headline is always easy to read */}
      <div className="hm-scrim" aria-hidden="true" />

      <div className="wrap hm-hero-grid">
        <div className="hm-hero-copy">
          <p className="eyebrow hm-in" style={i(0)}>{site.statement}</p>
          <h1 className="hm-h1" id="hm-h1">
            <span className="hm-ln"><span className="hm-ln-in" style={i(0)}>Your Skin.</span></span>{' '}
            <span className="hm-ln"><span className="hm-ln-in" style={i(1)}>Your Confidence.</span></span>{' '}
            <span className="hm-ln"><span className="hm-ln-in" style={i(2)}>Your <em>Radiance.</em></span></span>
          </h1>
          <p className="hm-lede hm-in" style={i(3)}>{site.hero.copy}</p>
          <div className="hm-btns hm-in" style={i(4)}>
            <Link className="btn btn-cta btn-lg" to={routes.consultation}><i className="dot" aria-hidden="true" />{site.hero.primaryCta} <span className="arr" aria-hidden="true">→</span></Link>
            <Link className="btn btn-ghost btn-lg" to={routes.treatments}>{site.hero.secondaryCta}</Link>
          </div>
        </div>

        <div className="hm-hero-visual">
          {/* Layer 3: frosted arch, the frame for the film */}
          <div className="hm-ring" aria-hidden="true" />
          {/* Layer 4: the hero film in an arch (still image when motion is reduced or data saver is on) */}
          <div className="hm-film hm-in" style={i(5)}>
            <FilmFrame film={films.hero} preload="auto" />
          </div>
          <Parallax className="hm-px-abs" travel={-30} from="top">
            <div className="hm-chip hm-in" style={i(7)}><i />Skin health · Aesthetic care</div>
          </Parallax>
          <p className="hm-film-note hm-in" style={i(8)}>AI-generated concept film. Not a real patient.</p>
        </div>
      </div>
      <div className="hm-cue" aria-hidden="true"><i />Scroll</div>
    </section>
  )
}
