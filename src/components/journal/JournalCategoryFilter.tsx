import { categories, type CategoryId } from '../../data/journal'

export type Filter = 'all' | CategoryId

export function JournalCategoryFilter({ value, onChange }: { value: Filter; onChange: (f: Filter) => void }) {
  const items: { id: Filter; label: string }[] = [{ id: 'all', label: 'All Articles' }, ...categories]
  return (
    <nav className="jn-filter" aria-label="Article categories">
      <div className="wrap jn-filter-row">
        {items.map((c) => (
          <button key={c.id} type="button" className="jn-chip" aria-pressed={value === c.id} onClick={() => onChange(c.id)}>{c.label}</button>
        ))}
      </div>
    </nav>
  )
}
