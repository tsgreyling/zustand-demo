import type { Filter } from '../types'

interface Props {
  filter:    Filter
  setFilter: (f: Filter) => void
}

// With Zustand, this entire Props interface disappears.
// The component reads filter and setFilter from the store directly.
export function FilterBar({ filter, setFilter }: Props): JSX.Element {
  const FILTERS: Filter[] = ['all', 'active', 'done']
  return (
    <nav className="filters">
      {FILTERS.map((f) => (
        <button
          key={f}
          className={filter === f ? 'filter-btn active' : 'filter-btn'}
          onClick={() => setFilter(f)}
        >
          {f}
        </button>
      ))}
    </nav>
  )
}
