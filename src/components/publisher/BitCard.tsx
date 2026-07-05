import { motion } from 'framer-motion'
import { Globe, Trash2, Users } from 'lucide-react'
import { Badge } from '@/components/ui'
import { cn } from '@/lib/cn'
import { BIT_TYPE_META } from '@/lib/meta'
import type { BitType } from '@/types'
import type { SplitBit } from '@/services/splitter'

const BIT_TYPES: BitType[] = [
  'proposal',
  'theory',
  'method',
  'data',
  'claim',
  'result',
  'discussion',
]

/**
 * One editable ScienceBit card, shown after a split and before registration.
 * The user can edit the title/body/type or remove the bit entirely.
 */
export function BitCard({
  bit,
  index,
  onChange,
  onRemove,
}: {
  bit: SplitBit
  index: number
  onChange: (patch: Partial<SplitBit>) => void
  onRemove: () => void
}) {
  const meta = BIT_TYPE_META[bit.type]

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.3, delay: Math.min(index * 0.06, 0.5) }}
      className="st-card p-4"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2">
          <span
            className={cn(
              'st-chip font-semibold',
              meta.bg,
              meta.color,
            )}
          >
            {meta.label}
          </span>
          <select
            aria-label="ScienceBit type"
            value={bit.type}
            onChange={(e) => onChange({ type: e.target.value as BitType })}
            className="rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs text-slate-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
          >
            {BIT_TYPES.map((t) => (
              <option key={t} value={t}>
                {BIT_TYPE_META[t].label}
              </option>
            ))}
          </select>
        </div>
        <button
          type="button"
          aria-label="Remove ScienceBit"
          onClick={onRemove}
          className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-problem/10 hover:text-problem"
        >
          <Trash2 size={16} />
        </button>
      </div>

      <input
        aria-label="ScienceBit title"
        value={bit.title}
        onChange={(e) => onChange({ title: e.target.value })}
        className="mt-3 w-full rounded-lg border border-transparent bg-transparent text-sm font-semibold text-slate-900 outline-none transition-colors hover:border-slate-200 focus:border-brand-300 focus:bg-white focus:px-2 focus:py-1"
      />

      <textarea
        aria-label="ScienceBit body"
        value={bit.body}
        rows={3}
        onChange={(e) => onChange({ body: e.target.value })}
        className="mt-2 w-full resize-y rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-sm leading-relaxed text-slate-600 outline-none focus:border-brand-300 focus-visible:ring-2 focus-visible:ring-brand-100"
      />

      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500">
        {bit.roles.length > 0 && (
          <div className="flex items-center gap-1.5">
            <Users size={13} className="text-slate-400" />
            <div className="flex flex-wrap gap-1.5">
              {bit.roles.map((r, i) => (
                <span
                  key={i}
                  className="rounded-md bg-slate-100 px-1.5 py-0.5"
                  title={`${r.person} — ${r.role}`}
                >
                  <span className="font-medium text-slate-700">{r.person}</span>
                  <span className="text-slate-400"> · {r.role}</span>
                </span>
              ))}
            </div>
          </div>
        )}
        {bit.languages.length > 0 && (
          <div className="flex items-center gap-1.5">
            <Globe size={13} className="text-slate-400" />
            {bit.languages.map((l) => (
              <Badge key={l} color="slate">
                {l}
              </Badge>
            ))}
          </div>
        )}
      </div>
    </motion.article>
  )
}
