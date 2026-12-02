import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Picture } from '../shared/Picture'
import { categoryLabel, type Article } from '../../data/journal'
import { routes } from '../../lib/routes'
import { ArticleMeta } from './ArticleMeta'

function ShareButton({ title }: { title: string }) {
  const [msg, setMsg] = useState('')
  const share = async () => {
    const url = window.location.href
    try {
      if (navigator.share) { await navigator.share({ title, url }); return }
      await navigator.clipboard.writeText(url)
      setMsg('Link copied')
    } catch {
      setMsg('Copy the address from your browser to share')
    }
  }
  return (
    <div className="jn-share">
      <button type="button" className="btn btn-ghost" onClick={share}>Share this article</button>
      <span role="status" aria-live="polite">{msg}</span>
    </div>
  )
}

export function ArticleDetail({ article }: { article: Article }) {
  const intro = article.body[0]
  const rest = article.body.slice(1)
  return (
    <article className="jn-article">
      <header className="wrap jn-art-head">
        <Link className="jn-back" to={routes.journal}><span aria-hidden="true">←</span> Back to Journal</Link>
        <span className="jn-cat">{categoryLabel(article.category)}</span>
        <h1>{article.title}</h1>
        <p className="jn-art-intro">{article.excerpt}</p>
        <ArticleMeta article={article} />
      </header>
      <div className="wrap jn-art-img"><Picture id={article.image} sizes="(min-width: 1100px) 1000px, 94vw" priority style={{ height: '100%' }} /></div>
      <div className="wrap jn-art-body">
        {article.status !== 'published' && (
          <p className="jn-review" role="note"><b>Editorial draft.</b> Written for a fictional portfolio clinic and not yet reviewed by a qualified medical professional. It is general information, not medical advice.</p>
        )}
        {intro?.t === 'p' && <p className="jn-lead">{intro.text}</p>}
        {rest.map((b, i) => {
          if (b.t === 'h2') return <h2 key={i}>{b.text}</h2>
          if (b.t === 'p') return <p key={i}>{b.text}</p>
          if (b.t === 'ul') return <ul key={i}>{b.items.map((it) => <li key={it}>{it}</li>)}</ul>
          return <aside key={i} className="jn-callout"><b>{b.title}</b><p>{b.text}</p></aside>
        })}
        <ShareButton title={article.title} />
      </div>
    </article>
  )
}
