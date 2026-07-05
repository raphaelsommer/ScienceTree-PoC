import { Award, Banknote, ShieldAlert, ArrowRight } from 'lucide-react'
import { TOKEN_META, TOKEN_ORDER } from '@/lib/meta'
import type { TokenType } from '@/types'
import { TokenCard } from './TokenCard'

const meritTokens: TokenType[] = TOKEN_ORDER.filter((t) => TOKEN_META[t].side === 'merit')
const moneyTokens: TokenType[] = TOKEN_ORDER.filter((t) => TOKEN_META[t].side === 'money')

/**
 * The hero: the merit ↔ money membrane. Two panels separated by a "firewall"
 * divider that prints the core rule. The one permitted crossing (REP → GOV)
 * is drawn as an arrow that stays inside the merit side.
 */
export function Membrane() {
  return (
    <div className="st-card overflow-hidden p-0">
      <div className="grid gap-0 lg:grid-cols-[1fr_auto_1fr]">
        {/* MERIT side */}
        <section className="bg-gradient-to-br from-tech/[0.06] to-transparent p-5">
          <header className="mb-3 flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-tech/10 text-tech">
              <Award size={18} />
            </span>
            <div>
              <h3 className="text-base font-bold text-slate-900">MERIT</h3>
              <p className="text-xs text-slate-500">Soulbound / non-purchasable — earned, never bought</p>
            </div>
          </header>

          <div className="grid gap-3 sm:grid-cols-2">
            {meritTokens.map((t) => (
              <TokenCard key={t} token={t} />
            ))}
          </div>

          {/* The one permitted crossing — kept inside the merit side. */}
          <div className="mt-3 flex items-center gap-2 rounded-xl border border-gov/20 bg-gov/[0.06] px-3 py-2 text-xs text-slate-600">
            <span className="inline-flex items-center gap-1 font-semibold text-repc">REP</span>
            <ArrowRight size={14} className="text-gov" />
            <span className="inline-flex items-center gap-1 font-semibold text-gov">GOV</span>
            <span className="ml-1 text-slate-500">
              the only permitted crossing — earned influence (capped, quadratic). Money never appears here.
            </span>
          </div>
        </section>

        {/* FIREWALL divider */}
        <div className="relative flex items-center justify-center border-y border-slate-200 bg-slate-50/70 px-4 py-4 lg:border-x lg:border-y-0 lg:py-0">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(45deg,rgba(181,67,47,0.10)_0_6px,transparent_6px_12px)]"
          />
          <div className="relative flex max-w-xs flex-col items-center gap-2 text-center lg:max-w-[9rem]">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-problem/10 text-problem ring-4 ring-problem/10">
              <ShieldAlert size={20} />
            </span>
            <span className="text-[11px] font-bold uppercase tracking-wider text-problem">Firewall</span>
            <p className="text-[11px] font-medium leading-snug text-slate-600">
              No amount of PAY ever mints REP or PCC — reputation and the right to publish are earned,
              never bought.
            </p>
          </div>
        </div>

        {/* MONEY side */}
        <section className="bg-gradient-to-bl from-pay/[0.06] to-transparent p-5">
          <header className="mb-3 flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-pay/10 text-pay">
              <Banknote size={18} />
            </span>
            <div>
              <h3 className="text-base font-bold text-slate-900">MONEY</h3>
              <p className="text-xs text-slate-500">Fungible, fiat-connected — funds the commons</p>
            </div>
          </header>

          <div className="grid gap-3">
            {moneyTokens.map((t) => (
              <TokenCard key={t} token={t} />
            ))}
          </div>

          <p className="mt-3 rounded-xl border border-pay/20 bg-pay/[0.06] px-3 py-2 text-xs leading-relaxed text-slate-600">
            PAY pays membership fees, funds pools and is split by input share. It can buy compute and
            access — but it can never buy standing.
          </p>
        </section>
      </div>
    </div>
  )
}
