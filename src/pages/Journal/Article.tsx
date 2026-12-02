import { Link, useParams } from 'react-router-dom'
import { useTitle } from '../../lib/useTitle'
import { getArticle } from '../../data/journal'
import { ArticleDetail } from '../../components/journal/ArticleDetail'
import { RelatedArticles } from '../../components/journal/RelatedArticles'
import { JournalCTA } from '../../components/journal/JournalCTA'
import { routes } from '../../lib/routes'
import '../../styles/journal.css'

export default function JournalArticle() {
  const { slug } = useParams()
  const article = getArticle(slug)
  useTitle(article ? article.title : 'Article not found')
  if (!article) {
    return (
      <main className="jn">
        <div className="wrap jn-missing">
          <h1>That article could not be found.</h1>
          <Link className="btn btn-ghost btn-lg" to={routes.journal}>Back to Journal</Link>
        </div>
      </main>
    )
  }
  return (
    <main className="jn">
      <ArticleDetail article={article} />
      <RelatedArticles article={article} />
      <JournalCTA />
    </main>
  )
}
