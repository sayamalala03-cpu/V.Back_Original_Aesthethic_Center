import { useMemo, useState } from 'react'
import { useTitle } from '../../lib/useTitle'
import { collection, featuredArticle } from '../../data/journal'
import { JournalHero } from '../../components/journal/JournalHero'
import { FeaturedArticle } from '../../components/journal/FeaturedArticle'
import { JournalCategoryFilter, type Filter } from '../../components/journal/JournalCategoryFilter'
import { ArticleGrid } from '../../components/journal/ArticleGrid'
import { NewsletterSection } from '../../components/journal/NewsletterSection'
import { JournalCTA } from '../../components/journal/JournalCTA'
import '../../styles/journal.css'

export default function Journal() {
  useTitle('Journal: Notes on care')
  const [filter, setFilter] = useState<Filter>('all')
  const featured = featuredArticle()
  const shown = useMemo(() => collection().filter((a) => filter === 'all' || a.category === filter), [filter])
  return (
    <main className="jn">
      <JournalHero />
      <FeaturedArticle article={featured} />
      <JournalCategoryFilter value={filter} onChange={setFilter} />
      <section className="wrap jn-collection" aria-label="Articles">
        <ArticleGrid articles={shown} id={filter} />
      </section>
      <NewsletterSection />
      <JournalCTA />
    </main>
  )
}
