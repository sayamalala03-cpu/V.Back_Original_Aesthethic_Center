import { ArticleCard } from './ArticleCard'
import type { Article } from '../../data/journal'

/** `id` re-keys the grid when the category changes, so the cards fade in again. */
export function ArticleGrid({ articles, id }: { articles: Article[]; id: string }) {
  if (!articles.length) return <p className="jn-empty">No articles in this category yet.</p>
  return (
    <div className="jn-grid" key={id}>
      {articles.map((a) => <ArticleCard key={a.slug} article={a} />)}
    </div>
  )
}
