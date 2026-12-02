import { readingMinutes, statusLabel, type Article } from '../../data/journal'

const Clock = () => (
  <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.6" /><path d="M12 7v5.2l3.4 2" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
)

/** Reading time, plus the status. A date appears only when the article is actually published. */
export function ArticleMeta({ article }: { article: Article }) {
  const published = article.status === 'published' && article.publishedAt
  return (
    <p className="jn-meta">
      <span className={published ? 'jn-status' : 'jn-status jn-status--draft'}>{statusLabel(article)}</span>
      <span className="jn-read"><Clock />{readingMinutes(article)} min read</span>
    </p>
  )
}
