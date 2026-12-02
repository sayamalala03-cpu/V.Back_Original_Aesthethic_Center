import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { Picture } from '../shared/Picture'
import { subscribe } from '../../lib/newsletter'
import { routes } from '../../lib/routes'

export function NewsletterSection() {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const result = await subscribe(email)
    setMessage(result.ok ? 'Thank you. You are subscribed.' : 'Thank you for your interest. Subscriptions are not connected on this sample site yet, so your address was not saved.')
  }

  return (
    <section className="wrap" aria-labelledby="jn-news-h">
      <div className="jn-news">
        <div className="jn-news-img" aria-hidden="true"><Picture id="brand-serum" sizes="200px" style={{ height: '100%' }} /></div>
        <div className="jn-news-copy">
          <h2 id="jn-news-h">A little more care, in your inbox.</h2>
          <p>Receive thoughtful articles and updates about aesthetic care and skin health.</p>
        </div>
        <form className="jn-news-form" onSubmit={onSubmit} noValidate={false}>
          <label className="sr-only" htmlFor="jn-email">Email address</label>
          <div className="jn-news-field">
            <input id="jn-email" type="email" required autoComplete="email" placeholder="Your email address" value={email} onChange={(e) => setEmail(e.target.value)} />
            <button className="btn btn-cta" type="submit">Subscribe <span aria-hidden="true">→</span></button>
          </div>
          <p className="jn-news-priv">We respect your privacy. <Link to={routes.privacy}>Privacy Policy</Link></p>
          <p className="jn-news-msg" role="status" aria-live="polite">{message}</p>
        </form>
      </div>
    </section>
  )
}
