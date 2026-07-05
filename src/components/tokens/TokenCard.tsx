import { Lock, Unlock, Coins, Ban } from 'lucide-react'
import { cn } from '@/lib/cn'
import { TOKEN_META } from '@/lib/meta'
import type { TokenType } from '@/types'

/**
 * A single token identity card, coloured from TOKEN_META.
 * Reused by both membrane panels.
 */
export function TokenCard({ token }: { token: TokenType }) {
  const m = TOKEN_META[token]
  return (
    <div
      className={cn(
        'rounded-2xl border border-slate-200/70 bg-white p-4 ring-1 ring-inset transition-shadow hover:shadow-card',
        m.ring,
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <span className={cn('inline-flex items-center rounded-lg px-2 py-0.5 text-sm font-bold', m.bg, m.color)}>
            {m.short}
          </span>
          <div className="mt-1.5 text-sm font-semibold text-slate-800">{m.label}</div>
        </div>
        <span
          title={m.soulbound ? 'Soulbound — non-transferable' : 'Transferable / convertible'}
          className={cn(
            'grid h-7 w-7 shrink-0 place-items-center rounded-lg',
            m.soulbound ? cn(m.bg, m.color) : 'bg-slate-100 text-slate-500',
          )}
        >
          {m.soulbound ? <Lock size={14} /> : <Unlock size={14} />}
        </span>
      </div>

      <p className="mt-2 text-xs leading-relaxed text-slate-500">{m.description}</p>

      <div className="mt-3 flex flex-wrap gap-1.5">
        <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
          {m.soulbound ? <Lock size={11} /> : <Unlock size={11} />}
          {m.soulbound ? 'Soulbound' : 'Transferable'}
        </span>
        <span
          className={cn(
            'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium',
            m.purchasable ? 'bg-pay/10 text-pay' : 'bg-problem/10 text-problem',
          )}
        >
          {m.purchasable ? <Coins size={11} /> : <Ban size={11} />}
          {m.purchasable ? 'Purchasable' : 'Never for sale'}
        </span>
      </div>
    </div>
  )
}
