import { Link } from 'react-router-dom'
import { Picture } from '../shared/Picture'
import { categoryLabel, type Article } from '../../data/journal'
import { routes } from '../../lib/routes'
import { ArticleMeta } from './ArticleMeta'

export function FeaturedArticle({ article }: { article: Article }) {
  return (
    <section className="wrap jn-feature" aria-label="Featured article">
      <div className="jn-feature-img"><Picture id={article.image} sizes="(min-width: 860px) 55vw, 92vw" style={{ height: '100%' }} /></div>
      <div className="jn-feature-copy">
        <span className="jn-cat">{categoryLabel(article.category)}</span>
        <h2><Link className="jn-feature-link" to={routes.article(article.slug)}>{article.title}</Link></h2>
        <p>{article.excerpt}</p>
        <div className="jn-feature-foot">
          <ArticleMeta article={article} />
          <span className="jn-more" aria-hidden="true">Read Article <i>→</i></span>
        </div>
      </div>
    </section>
  )
}
