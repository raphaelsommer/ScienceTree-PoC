import { Coins, Flame, GitBranch, ScrollText, Table2 } from 'lucide-react'
import { SectionHeading, Stat } from '@/components/ui'
import { TOKEN_META, TOKEN_ORDER } from '@/lib/meta'
import { balancesOf, useLedger } from '@/store/ledger'
import { Membrane } from '@/components/tokens/Membrane'
import { BalancesMatrix } from '@/components/tokens/BalancesMatrix'
import { MintBurnConsole } from '@/components/tokens/MintBurnConsole'
import { RepGovConverter } from '@/components/tokens/RepGovConverter'
import { TokenLedgerLog } from '@/components/tokens/TokenLedgerLog'

export default function TokensPage() {
  const personas = useLedger((s) => s.personas)
  const balances = useLedger((s) => s.balances)
  const tokenEvents = useLedger((s) => s.tokenEvents)

  // Consortium-wide totals per side of the membrane.
  const totals = TOKEN_ORDER.reduce(
    (acc, t) => {
      const sum = personas.reduce(
        (a, p) => a + balancesOf({ balances } as Parameters<typeof balancesOf>[0], p.id)[t],
        0,
      )
      acc[TOKEN_META[t].side] += sum
      return acc
    },
    { merit: 0, money: 0 } as Record<'merit' | 'money', number>,
  )

  return (
    <div className="animate-fade-up space-y-8">
      <SectionHeading title="Tokens" subtitle="The merit ↔ money membrane." icon={<Coins size={18} />} />

      {/* Headline stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Stat
          label="Merit in circulation"
          value={totals.merit.toLocaleString()}
          hint="REP-C · REP-R · GOV · PCC — earned, non-purchasable"
          icon={<GitBranch size={16} />}
        />
        <Stat
          label="PAY in circulation"
          value={totals.money.toLocaleString()}
          hint="The only fungible, fiat-connected token"
          icon={<Coins size={16} />}
        />
        <Stat
          label="Ledger events"
          value={tokenEvents.length}
          hint="Every mint, burn, convert and payout"
          icon={<ScrollText size={16} />}
        />
      </div>

      {/* Hero: the membrane */}
      <Membrane />

      {/* Balances matrix */}
      <section>
        <SectionHeading
          title="Balances"
          subtitle="Personas × tokens — the whole consortium at a glance."
          icon={<Table2 size={18} />}
        />
        <BalancesMatrix />
      </section>

      {/* Admin tools: mint/burn + REP→GOV */}
      <section>
        <SectionHeading
          title="Token admin"
          subtitle="Mint or burn under the rules — and convert earned REP into governing power. Acting as Carla Reyes (admin) is recommended, but any persona works."
          icon={<Flame size={18} />}
        />
        <div className="grid gap-5 lg:grid-cols-2">
          <div>
            <div className="mb-2 text-sm font-semibold text-slate-700">Mint / burn console</div>
            <MintBurnConsole />
          </div>
          <div>
            <div className="mb-2 text-sm font-semibold text-slate-700">REP → GOV conversion</div>
            <RepGovConverter />
          </div>
        </div>
      </section>

      {/* Ledger log */}
      <section>
        <SectionHeading
          title="Token ledger"
          subtitle="Newest first — persona, token, signed amount, kind and reason."
          icon={<ScrollText size={18} />}
        />
        <TokenLedgerLog />
      </section>
    </div>
  )
}
