import { ArrowLeftRight, Coins, Flame, Send, Sparkles } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { EmptyState, TokenChip } from '@/components/ui'
import { personaById, useLedger } from '@/store/ledger'
import type { TokenEventKind } from '@/types'

const kindMeta: Record<TokenEventKind, { label: string; icon: ReactNode; cls: string }> = {
  mint: { label: 'Mint', icon: <Sparkles size={12} />, cls: 'bg-tech/10 text-tech' },
  burn: { label: 'Burn', icon: <Flame size={12} />, cls: 'bg-problem/10 text-problem' },
  convert: { label: 'Convert', icon: <ArrowLeftRight size={12} />, cls: 'bg-gov/10 text-gov' },
  pay: { label: 'Pay', icon: <Coins size={12} />, cls: 'bg-pay/10 text-pay' },
  transfer: { label: 'Transfer', icon: <Send size={12} />, cls: 'bg-slate-100 text-slate-600' },
}

function relTime(iso: string): string {
  const then = new Date(iso).getTime()
  const diff = Date.now() - then
  if (!Number.isFinite(diff)) return ''
  const m = Math.round(diff / 60000)
  if (m < 1) return 'just now'
  if (m < 60) return `${m}m ago`
  const h = Math.round(m / 60)
  if (h < 24) return `${h}h ago`
  const d = Math.round(h / 24)
  return `${d}d ago`
}

/** Reverse-chronological token ledger. tokenEvents is already newest-first. */
export function TokenLedgerLog() {
  const events = useLedger((s) => s.tokenEvents)
  const personas = useLedger((s) => s.personas)

  if (events.length === 0) {
    return <EmptyState title="No token events yet" hint="Mint, burn or convert to write the first entry." />
  }

  return (
    <div className="st-card divide-y divide-slate-100 p-0">
      {events.map((e) => {
        const persona = personaById({ personas } as Parameters<typeof personaById>[0], e.personaId)
        const k = kindMeta[e.kind]
        const positive = e.amount >= 0
        return (
          <div key={e.id} className="flex items-start gap-3 px-4 py-3">
            <span
              className={cn('mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg', k.cls)}
              title={k.label}
            >
              {k.icon}
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-semibold text-slate-800">
                  {persona?.name ?? e.personaId}
                </span>
                <TokenChip token={e.token} />
                <span
                  className={cn(
                    'text-sm font-bold tabular-nums',
                    positive ? 'text-tech' : 'text-problem',
                  )}
                >
                  {positive ? '+' : ''}
                  {e.amount.toLocaleString()}
                </span>
                <span
                  className={cn(
                    'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide',
                    k.cls,
                  )}
                >
                  {k.label}
                </span>
              </div>
              <p className="mt-0.5 truncate text-xs text-slate-500">{e.reason}</p>
            </div>
            <span className="mt-0.5 shrink-0 text-[11px] tabular-nums text-slate-400">
              {relTime(e.timestamp)}
            </span>
          </div>
        )
      })}
    </div>
  )
}
