import { Check, GitBranch, Repeat2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Bit } from '@/types'
import { BIT_TYPE_META } from '@/lib/meta'
import { cn } from '@/lib/cn'

/**
 * A selectable search-result card for a single ScienceBit.
 * Shows a type badge, title and a short body snippet; toggles selection.
 */
export function BitSearchCard({
  bit,
  selected,
  onToggle,
}: {
  bit: Bit
  selected: boolean
  onToggle: (id: string) => void
}) {
  const meta = BIT_TYPE_META[bit.type]
  return (
    <div
      role="button"
      tabIndex={0}
      aria-pressed={selected}
      onClick={() => onToggle(bit.id)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onToggle(bit.id)
        }
      }}
      className={cn(
        'group relative cursor-pointer rounded-2xl border bg-white p-4 text-left shadow-card transition-all',
        'hover:-translate-y-0.5 hover:shadow-pop focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400',
        selected ? 'border-brand-400 ring-1 ring-brand-300' : 'border-slate-200/80',
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <span className={cn('st-chip', meta.bg, meta.color)}>{meta.label}</span>
        <span
          className={cn(
            'grid h-5 w-5 place-items-center rounded-md border transition-colors',
            selected
              ? 'border-brand-500 bg-brand-500 text-white'
              : 'border-slate-300 bg-white text-transparent group-hover:border-brand-300',
          )}
          aria-hidden
        >
          <Check size={13} strokeWidth={3} />
        </span>
      </div>

      <h4 className="mt-2 line-clamp-2 text-sm font-semibold leading-snug text-slate-900">
        {bit.title}
      </h4>
      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-500">{bit.body}</p>

      <div className="mt-3 flex items-center gap-3 text-[11px] text-slate-400">
        <Link
          to={`/bit/${bit.id}`}
          onClick={(e) => e.stopPropagation()}
          className="st-link font-medium"
        >
          {bit.id}
        </Link>
        {bit.parents.length > 0 && (
          <span className="inline-flex items-center gap-1" title="builds on antecedent bits">
            <GitBranch size={12} />
            {bit.parents.length}
          </span>
        )}
        <span className="inline-flex items-center gap-1" title="downstream reuse count">
          <Repeat2 size={12} />
          {bit.reuseCount}
        </span>
      </div>
    </div>
  )
}
