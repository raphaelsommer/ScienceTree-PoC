import { cn } from '@/lib/cn'
import { TOKEN_META, TOKEN_ORDER } from '@/lib/meta'
import { balancesOf, useLedger } from '@/store/ledger'

/**
 * Personas (rows) × tokens (columns) balance matrix.
 * The merit/money split is echoed by a subtle column tint.
 */
export function BalancesMatrix() {
  const personas = useLedger((s) => s.personas)
  const balances = useLedger((s) => s.balances)

  return (
    <div className="st-card overflow-x-auto p-0">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="border-b border-slate-200">
            <th className="sticky left-0 bg-white px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
              Persona
            </th>
            {TOKEN_ORDER.map((t) => {
              const m = TOKEN_META[t]
              return (
                <th
                  key={t}
                  className={cn(
                    'px-4 py-3 text-right text-xs font-bold',
                    m.color,
                    m.side === 'money' && 'bg-pay/[0.04]',
                  )}
                >
                  <span title={m.label}>{m.short}</span>
                </th>
              )
            })}
          </tr>
        </thead>
        <tbody>
          {personas.map((p) => {
            const bal = balancesOf({ balances } as Parameters<typeof balancesOf>[0], p.id)
            return (
              <tr key={p.id} className="border-b border-slate-100 last:border-0 hover:bg-slate-50/60">
                <td className="sticky left-0 bg-white px-4 py-2.5">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={cn(
                        'grid h-8 w-8 shrink-0 place-items-center rounded-lg text-[11px] font-bold text-white',
                        p.accent,
                      )}
                    >
                      {p.initials}
                    </span>
                    <div className="min-w-0">
                      <div className="truncate text-sm font-semibold text-slate-800">{p.name}</div>
                      <div className="truncate text-[11px] capitalize text-slate-400">{p.role}</div>
                    </div>
                  </div>
                </td>
                {TOKEN_ORDER.map((t) => {
                  const m = TOKEN_META[t]
                  const v = bal[t]
                  return (
                    <td
                      key={t}
                      className={cn(
                        'px-4 py-2.5 text-right tabular-nums',
                        m.side === 'money' && 'bg-pay/[0.03]',
                        v > 0 ? cn('font-semibold', m.color) : 'text-slate-300',
                      )}
                    >
                      {v.toLocaleString()}
                    </td>
                  )
                })}
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
