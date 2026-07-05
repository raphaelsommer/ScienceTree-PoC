import { memo } from 'react'
import { Handle, Position, type NodeProps } from '@xyflow/react'
import { Repeat2 } from 'lucide-react'
import { cn } from '@/lib/cn'
import { BIT_TYPE_META } from '@/lib/meta'
import type { BitType } from '@/types'
import { BIT_TYPE_HEX } from './palette'

export interface BitNodeData {
  bitId: string
  type: BitType
  title: string
  reuseCount: number
  selected: boolean
  [key: string]: unknown
}

/**
 * A single ScienceBit in the provenance graph. Colour = bit type; a reuse badge
 * and a thicker, more prominent card signal higher downstream reuse (which is
 * what compounds REP-C).
 */
function BitNodeImpl({ data }: NodeProps) {
  const d = data as BitNodeData
  const meta = BIT_TYPE_META[d.type]
  const hex = BIT_TYPE_HEX[d.type]
  const reused = d.reuseCount > 0

  return (
    <div
      className={cn(
        'group relative rounded-2xl border bg-white px-3 py-2.5 text-left shadow-card transition-shadow hover:shadow-pop',
        d.selected ? 'border-2 ring-2 ring-offset-2' : 'border',
      )}
      style={{
        width: 190 + Math.min(d.reuseCount, 3) * 14,
        borderColor: hex,
        borderWidth: d.selected ? 2 : reused ? 2 : 1,
        ...(d.selected ? ({ '--tw-ring-color': hex } as Record<string, string>) : {}),
      }}
      title={d.title}
    >
      <Handle type="target" position={Position.Top} style={{ background: hex, width: 8, height: 8 }} />

      <div className="flex items-center justify-between gap-2">
        <span
          className={cn('st-chip text-[10px] font-semibold uppercase tracking-wide', meta.bg, meta.color)}
        >
          {meta.label}
        </span>
        {reused && (
          <span
            className="inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[10px] font-bold tabular-nums text-white"
            style={{ background: hex }}
            title={`${d.reuseCount}× reused downstream → compounding REP-C`}
          >
            <Repeat2 size={11} />
            {d.reuseCount}
          </span>
        )}
      </div>

      <p
        className={cn(
          'mt-1.5 line-clamp-3 font-semibold leading-snug text-slate-800',
          reused ? 'text-[13px]' : 'text-xs',
        )}
      >
        {d.title}
      </p>
      <p className="mt-1 font-mono text-[10px] text-slate-400">{d.bitId}</p>

      <Handle type="source" position={Position.Bottom} style={{ background: hex, width: 8, height: 8 }} />
    </div>
  )
}

export const BitNode = memo(BitNodeImpl)
