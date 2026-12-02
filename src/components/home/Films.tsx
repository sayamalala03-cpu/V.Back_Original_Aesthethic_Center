import type React from 'react'
import { Reveal } from '../../animations/Reveal'
import { FilmFrame } from '../shared/FilmFrame'
import { films, type FilmId } from '../../data/films'
import { SampleTag } from './Story'
import '../../styles/films.css'

/** The two films, in reading order. Shape and place in the grid are set in styles/films.css. */
const reel: { id: FilmId; no: string; title: string; text: string }[] = [
  { id: 'portrait', no: '01', title: 'Skin, in soft light', text: 'A visual study of light, texture, and natural beauty.' },
  { id: 'serum', no: '02', title: 'The ritual of care', text: 'A conceptual expression of beauty, detail, and refinement.' },
]

/** Smooth-scroll to the films. Falls back to a jump with reduced motion. */
function toReel(e: React.MouseEvent) {
  e.preventDefault()
  const el = document.getElementById('fl-reel')
  if (!el) return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
}

export function Films() {
  const lead = films.hero
  return (
    <section className="section fl-section" id="films" aria-labelledby="hm-films-h">
      <div className="fl-lead">
        <img className="fl-lead-img" src={lead.poster} width={lead.width} height={lead.height} alt={lead.alt} loading="lazy" decoding="async" style={{ objectPosition: lead.focal }} />
        <div className="wrap fl-lead-wrap">
          <Reveal className="fl-intro">
            <p className="eyebrow fl-eyebrow">Inside V.Back</p>
            <h2 className="hm-h2 fl-h" id="hm-films-h">
              <span className="fl-h-line">The art of <em>care,</em></span>
              <span className="fl-h-line">beyond the surface.</span>
            </h2>
            <p className="hm-lede">An exploration of beauty, thoughtful details, and the philosophy behind V.Back.</p>
            <a className="fl-pill" href="#fl-reel" onClick={toReel}>
              A cinematic brand experience
              <svg viewBox="0 0 24 24" width="12" height="12" aria-hidden="true" focusable="false"><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg>
            </a>
          </Reveal>
        </div>
      </div>

      <div className="wrap">
        <div className="fl-grid" id="fl-reel">
          {reel.map((r, i) => {
            const film = films[r.id]
            return (
              <Reveal key={r.id} className={`fl fl--${r.id}`} delay={i * 0.12}>
                <figure className="fl-fig">
                  <FilmFrame film={film} />
                  <figcaption className="fl-cap">
                    <span className="fl-no">{r.no} / {r.title}<i aria-hidden="true" /></span>
                    <span className="fl-desc">{r.text}</span>
                  </figcaption>
                </figure>
              </Reveal>
            )
          })}
        </div>

        <Reveal className="fl-closing">
          <p className="fl-quote">Beauty is personal. <em>Care</em> should be, too.</p>
          <p className="fl-closing-text">Thoughtful aesthetic care begins with listening.</p>
          <span className="fl-rule" aria-hidden="true" />
          <SampleTag>AI-generated concept films</SampleTag>
          <p className="fl-note">These films and the portrait above were made with AI as temporary portfolio imagery. They show no real people, patients, clinicians, products or results. The serum is a fictional brand concept, not a product for sale.</p>
        </Reveal>
      </div>
    </section>
  )
}
