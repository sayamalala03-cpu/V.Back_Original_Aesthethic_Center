import { useState, type FormEvent } from 'react'
import { categories } from '../../data/treatments'
import { useTitle } from '../../lib/useTitle'
import '../../styles/pages.css'
import '../../styles/info.css'

/** Demo form only. Nothing is sent, stored or emailed. A real booking system needs a database (planned: Supabase). */
export default function Consultation() {
  useTitle('Book a consultation')
  const [done, setDone] = useState(false)

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setDone(true)
  }

  return (
    <main className="pg">
      <header className="pg-head wrap">
        <p className="eyebrow">Book a consultation</p>
        <h1 className="pg-h1">
          Start with a <em>conversation</em>
        </h1>
        <p className="pg-lede">Tell us what you would like to discuss. A consultation is a chance to ask questions, with no obligation to book a treatment.</p>
        <p className="pg-sample" role="note">
          <span className="pg-tag">Demo form</span>
          This is a demonstration. Nothing you type is sent or saved, and no appointment is made.
        </p>
      </header>

      <section className="wrap in-block" aria-label="Consultation request">
        {done ? (
          <p className="in-ok" role="status">
            Thank you. This was a demo, so no request was sent and nothing was stored. A real version would confirm by email.
          </p>
        ) : (
          <form className="in-form" onSubmit={onSubmit}>
            <label>
              Your name
              <input name="name" type="text" autoComplete="off" placeholder="Sample name" />
            </label>
            <label>
              Email
              <input name="email" type="email" autoComplete="off" placeholder="name@example.com" />
            </label>
            <label>
              I would like to discuss
              <select name="interest" defaultValue="">
                <option value="" disabled>Choose an area</option>
                {categories.map((c) => (
                  <option key={c.slug} value={c.slug}>{c.name}</option>
                ))}
                <option value="not-sure">I am not sure yet</option>
              </select>
            </label>
            <label>
              Anything else
              <textarea name="message" placeholder="Questions or goals" />
            </label>
            <button type="submit" className="btn btn-cta btn-lg">
              <i className="dot" aria-hidden="true" />Send demo request <span className="arr" aria-hidden="true">→</span>
            </button>
          </form>
        )}
      </section>
    </main>
  )
}
