import type React from 'react'
import { type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { FilmFrame } from '../shared/FilmFrame'
import { films } from '../../data/films'
import '../../styles/films.css'
import { site } from '../../data/site'
import { routes } from '../../lib/routes'

/** Smooth-scrolls to the next section. A plain "#story" link would fight the router's base path. */
function toNext(e: React.MouseEvent) {
  e.preventDefault()
  document.getElementById('story')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' })
}

export function Hero({ intro = false }: { intro?: boolean }) {
  const i = (n: number) => ({ '--i': n }) as CSSProperties

  return (
    <section className="hm-hero" data-intro={intro ? 'true' : 'false'} aria-labelledby="hm-h1">
      {/* The photograph. Photo on top on phones and tablets; the full background on desktop. */}
      <div className="hm-photo">
        <div className="hm-bg">
          <div className="hm-bg-in"><FilmFrame film={films.heroLoop} preload="auto" /></div>
        </div>
        <p className="hm-bg-note">AI-generated concept film. Not real people or a real clinic.</p>
      </div>
      {/* A soft wash (desktop only) so the headline is always easy to read */}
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
      </div>
      <a className="hm-cue" href="#story" onClick={toNext}><i aria-hidden="true" />Discover V.Back</a>
    </section>
  )
}
