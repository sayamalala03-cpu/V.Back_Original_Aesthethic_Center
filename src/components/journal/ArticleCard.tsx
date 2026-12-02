import { Link } from 'react-router-dom'
import { Picture } from '../shared/Picture'
import { categoryLabel, type Article } from '../../data/journal'
import { routes } from '../../lib/routes'
import { ArticleMeta } from './ArticleMeta'

export function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="jn-card">
      <div className="jn-card-img">
        <Picture id={article.image} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw" style={{ height: '100%' }} />
      </div>
      <div className="jn-card-body">
        <span className="jn-cat">{categoryLabel(article.category)}</span>
        <h3><Link className="jn-card-link" to={routes.article(article.slug)}>{article.title}</Link></h3>
        <p>{article.excerpt}</p>
        <div className="jn-card-foot">
          <ArticleMeta article={article} />
          <span className="jn-more" aria-hidden="true">Read Article <i>→</i></span>
        </div>
      </div>
    </article>
  )
}
