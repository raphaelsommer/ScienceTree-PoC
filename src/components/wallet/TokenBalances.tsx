import { Lock, Unlock } from 'lucide-react'
import { Card, TokenChip } from '@/components/ui'
import { TOKEN_META, TOKEN_ORDER } from '@/lib/meta'
import { cn } from '@/lib/cn'
import type { TokenBalances as Balances } from '@/types'

/** All five tokens for the current persona, split by the merit / money membrane. */
export function TokenBalances({ balances }: { balances: Balances }) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
      {TOKEN_ORDER.map((token) => {
        const m = TOKEN_META[token]
        return (
          <Card key={token} className="flex flex-col gap-2.5">
            <div className="flex items-center justify-between">
              <TokenChip token={token} />
              <span
                className={cn(
                  'st-chip text-[11px]',
                  m.side === 'merit' ? 'bg-repc/10 text-repc' : 'bg-pay/10 text-pay',
                )}
              >
                {m.side === 'merit' ? 'merit side' : 'money side'}
              </span>
            </div>

            <div className="flex items-baseline gap-1.5">
              <span className={cn('text-3xl font-bold tabular-nums', m.color)}>
                {balances[token].toLocaleString()}
              </span>
              <span className="text-sm font-medium text-slate-400">{m.short}</span>
            </div>

            <p className="text-xs font-medium leading-snug text-slate-700">{m.label}</p>
            <p className="text-xs leading-snug text-slate-500">{m.description}</p>

            <div className="mt-auto flex items-center gap-1.5 border-t border-slate-100 pt-2 text-[11px] text-slate-500">
              {m.soulbound ? (
                <>
                  <Lock size={12} className="text-slate-400" />
                  <span>Soulbound · non-transferable</span>
                </>
              ) : (
                <>
                  <Unlock size={12} className="text-slate-400" />
                  <span>Fungible · transferable</span>
                </>
              )}
              {!m.purchasable && (
                <span className="ml-auto rounded-full bg-slate-100 px-1.5 py-0.5 font-medium text-slate-500">
                  not for sale
                </span>
              )}
            </div>
          </Card>
        )
      })}
    </div>
  )
}
