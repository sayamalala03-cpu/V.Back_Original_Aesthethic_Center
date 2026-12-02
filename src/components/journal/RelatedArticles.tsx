import { articles, type Article } from '../../data/journal'
import { ArticleCard } from './ArticleCard'

export function RelatedArticles({ article }: { article: Article }) {
  const list = article.related.map((s) => articles.find((a) => a.slug === s)).filter((a): a is Article => Boolean(a))
  if (!list.length) return null
  return (
    <section className="wrap jn-related" aria-labelledby="jn-rel-h">
      <h2 id="jn-rel-h">Keep reading</h2>
      <div className="jn-grid">{list.map((a) => <ArticleCard key={a.slug} article={a} />)}</div>
    </section>
  )
}
