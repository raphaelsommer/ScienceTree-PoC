import { ArrowRight, Repeat2, User, X } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Badge, Button } from '@/components/ui'
import { cn } from '@/lib/cn'
import { BIT_TYPE_META } from '@/lib/meta'
import { personaById, useLedger } from '@/store/ledger'
import type { Bit } from '@/types'
import { BIT_TYPE_HEX } from './palette'

/** Detail card for the currently selected bit; sits beside the graph. */
export function BitSidePanel({ bit, onClose }: { bit: Bit; onClose: () => void }) {
  const navigate = useNavigate()
  const registrant = useLedger((s) => personaById(s, bit.registrantId))
  const meta = BIT_TYPE_META[bit.type]
  const hex = BIT_TYPE_HEX[bit.type]

  return (
    <div className="st-card flex h-full flex-col p-4">
      <div className="flex items-start justify-between gap-2">
        <span
          className={cn('st-chip text-[11px] font-semibold uppercase tracking-wide', meta.bg, meta.color)}
        >
          {meta.label}
        </span>
        <button
          onClick={onClose}
          className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
          aria-label="Close panel"
        >
          <X size={16} />
        </button>
      </div>

      <h3 className="mt-2 text-sm font-bold leading-snug text-slate-900">{bit.title}</h3>
      <p className="mt-1 font-mono text-[11px] text-slate-400">{bit.id}</p>

      <div className="mt-4 space-y-3 text-sm">
        <div className="flex items-center gap-2 text-slate-600">
          <User size={15} className="text-slate-400" />
          <span>
            Registered by{' '}
            <span className="font-semibold text-slate-800">{registrant?.name ?? bit.registrantId}</span>
            {registrant && (
              <span className="text-slate-400"> · {registrant.institution}</span>
            )}
          </span>
        </div>

        <div className="flex items-center gap-2 text-slate-600">
          <Repeat2 size={15} style={{ color: hex }} />
          <span>
            Reused{' '}
            <span className="font-semibold tabular-nums text-slate-800">{bit.reuseCount}×</span>{' '}
            downstream
            {bit.reuseCount > 0 && (
              <span className="text-slate-400"> — each reuse compounds the author's REP-C</span>
            )}
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          <Badge color="slate">{bit.parents.length} parent{bit.parents.length === 1 ? '' : 's'}</Badge>
          <Badge color="slate">status: {bit.status}</Badge>
        </div>
      </div>

      <div className="mt-auto pt-4">
        <Button size="sm" className="w-full" onClick={() => navigate(`/bit/${bit.id}`)}>
          Open full bit
          <ArrowRight size={15} />
        </Button>
      </div>
    </div>
  )
}
