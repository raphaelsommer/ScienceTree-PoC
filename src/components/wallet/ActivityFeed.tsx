import { Activity, ArrowDownLeft, ArrowUpRight } from 'lucide-react'
import { Card, EmptyState, TokenChip } from '@/components/ui'
import { cn } from '@/lib/cn'
import type { TokenEvent, TokenEventKind } from '@/types'

const kindLabel: Record<TokenEventKind, string> = {
  mint: 'Mint',
  burn: 'Burn',
  convert: 'Convert',
  pay: 'Payment',
  transfer: 'Transfer',
}

function fmtTime(iso: string): string {
  const d = new Date(iso)
  return d.toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

/** Reverse-chronological token events for the current persona. */
export function ActivityFeed({ events }: { events: TokenEvent[] }) {
  const mine = [...events].sort((a, b) => (a.timestamp < b.timestamp ? 1 : -1))

  return (
    <Card>
      <div className="mb-3 flex items-center gap-2">
        <Activity size={16} className="text-brand-500" />
        <h3 className="text-sm font-semibold text-slate-800">
          Activity
          <span className="ml-1.5 font-normal text-slate-400">({mine.length})</span>
        </h3>
      </div>

      {mine.length === 0 ? (
        <EmptyState
          title="No activity yet"
          hint="Every mint, burn, conversion and payment for this persona lands here."
          icon={<Activity size={28} />}
        />
      ) : (
        <ul className="relative space-y-3 before:absolute before:bottom-2 before:left-[7px] before:top-2 before:w-px before:bg-slate-100">
          {mine.map((e) => {
            const positive = e.amount >= 0
            return (
              <li key={e.id} className="relative flex items-start gap-3 pl-6">
                <span
                  className={cn(
                    'absolute left-0 top-1 grid h-3.5 w-3.5 place-items-center rounded-full ring-4 ring-white',
                    positive ? 'bg-tech/15 text-tech' : 'bg-problem/15 text-problem',
                  )}
                >
                  {positive ? <ArrowDownLeft size={9} /> : <ArrowUpRight size={9} />}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <TokenChip token={e.token} />
                    <span
                      className={cn(
                        'text-sm font-semibold tabular-nums',
                        positive ? 'text-tech' : 'text-problem',
                      )}
                    >
                      {positive ? '+' : ''}
                      {e.amount.toLocaleString()}
                    </span>
                    <span className="rounded-full bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wide text-slate-500">
                      {kindLabel[e.kind]}
                    </span>
                  </div>
                  <p className="mt-0.5 truncate text-xs text-slate-600" title={e.reason}>
                    {e.reason}
                  </p>
                </div>
                <time className="shrink-0 whitespace-nowrap text-[11px] text-slate-400">
                  {fmtTime(e.timestamp)}
                </time>
              </li>
            )
          })}
        </ul>
      )}
    </Card>
  )
}
