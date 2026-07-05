import { GitBranch } from 'lucide-react'
import { Badge } from '@/components/ui'
import { cn } from '@/lib/cn'
import { BIT_TYPE_META } from '@/lib/meta'
import type { Bit } from '@/types'

/**
 * Optional provenance link: pick antecedent bits (parents) from the existing
 * ledger so the new ScienceBits declare what prior work they build on.
 * Selecting a parent rewards its registrant with compounding REP-C at register.
 */
export function ParentPicker({
  bits,
  selected,
  onToggle,
}: {
  bits: Bit[]
  selected: string[]
  onToggle: (id: string) => void
}) {
  if (bits.length === 0) return null

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 text-sm font-semibold text-slate-800">
        <GitBranch size={16} className="text-brand-600" />
        Link antecedent ScienceBits
        <span className="font-normal text-slate-400">(optional provenance)</span>
      </div>
      <p className="text-xs text-slate-500">
        Declare which existing bits this work builds on. Their registrants earn
        compounding REP-C when your bits are registered.
      </p>
      <div className="grid gap-2 sm:grid-cols-2">
        {bits.map((b) => {
          const active = selected.includes(b.id)
          const meta = BIT_TYPE_META[b.type]
          return (
            <button
              type="button"
              key={b.id}
              onClick={() => onToggle(b.id)}
              aria-pressed={active}
              className={cn(
                'flex items-start gap-2 rounded-xl border p-2.5 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400',
                active
                  ? 'border-brand-300 bg-brand-50'
                  : 'border-slate-200 bg-white hover:border-brand-200 hover:bg-slate-50',
              )}
            >
              <span
                className={cn(
                  'mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded border',
                  active
                    ? 'border-brand-500 bg-brand-500 text-white'
                    : 'border-slate-300 bg-white',
                )}
              >
                {active && (
                  <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none">
                    <path
                      d="M2.5 6.5l2.5 2.5 4.5-5"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </span>
              <span className="min-w-0">
                <span className="flex items-center gap-1.5">
                  <Badge className={cn(meta.bg, meta.color)}>{meta.label}</Badge>
                </span>
                <span className="mt-1 line-clamp-2 block text-xs leading-snug text-slate-600">
                  {b.title}
                </span>
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
