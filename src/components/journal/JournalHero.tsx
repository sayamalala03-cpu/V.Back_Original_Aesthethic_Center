import { Picture } from '../shared/Picture'

export function JournalHero() {
  return (
    <header className="jn-hero">
      <div className="jn-hero-img"><Picture id="journal-hero" sizes="(min-width: 960px) 50vw, 100vw" priority style={{ height: '100%' }} /></div>
      <div className="wrap jn-hero-grid">
        <div className="jn-hero-copy">
          <p className="jn-eyebrow">The V.Back Journal</p>
          <h1 className="jn-h1" id="jn-h1">Notes on <em>care.</em></h1>
          <p className="jn-lede">Thoughtful perspectives on aesthetic treatments, skin health, and the journey toward informed personal care.</p>
          <i className="jn-rule" aria-hidden="true" />
          <p className="jn-note" role="note">Sample editorial drafts for a fictional clinic. Not yet reviewed by a medical professional, and not medical advice. AI-generated concept image.</p>
        </div>
      </div>
    </header>
  )
}
