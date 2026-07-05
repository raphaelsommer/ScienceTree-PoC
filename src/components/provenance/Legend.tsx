import { Repeat2 } from 'lucide-react'
import { BIT_TYPE_META } from '@/lib/meta'
import type { BitType } from '@/types'
import { BIT_TYPE_HEX } from './palette'

const ORDER: BitType[] = ['proposal', 'theory', 'method', 'data', 'claim', 'result', 'discussion']

/** Maps node colours to bit types, plus the reuse-badge cue. */
export function Legend({ present }: { present: Set<BitType> }) {
  const types = ORDER.filter((t) => present.has(t))
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
      {types.map((t) => (
        <span key={t} className="inline-flex items-center gap-1.5 text-xs text-slate-600">
          <span
            className="h-2.5 w-2.5 rounded-full ring-2 ring-white"
            style={{ background: BIT_TYPE_HEX[t] }}
          />
          {BIT_TYPE_META[t].label}
        </span>
      ))}
      <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
        <span className="inline-flex items-center gap-0.5 rounded-full bg-slate-700 px-1.5 py-0.5 text-[10px] font-bold text-white">
          <Repeat2 size={11} />n
        </span>
        reused n× downstream (bigger node · compounds REP-C)
      </span>
    </div>
  )
}
