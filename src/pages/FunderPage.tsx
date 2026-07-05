import { Landmark, Wallet } from 'lucide-react'
import { SectionHeading, Stat, TokenChip } from '@/components/ui'
import { balancesOf, currentPersona, useLedger } from '@/store/ledger'
import { MembershipTiers } from '@/components/funder/MembershipTiers'
import { FundingPools } from '@/components/funder/FundingPools'
import { ProportionalPayout } from '@/components/funder/ProportionalPayout'
import { StorageEconomicsLoop } from '@/components/funder/StorageEconomicsLoop'
import { fmtPay, totalPayInPools } from '@/components/funder/util'

export default function FunderPage() {
  const me = useLedger(currentPersona)
  const myPay = useLedger((s) => balancesOf(s, me.id).PAY)
  const pooled = useLedger(totalPayInPools)
  const poolCount = useLedger((s) => s.pools.length)
  const isFunder = me.role === 'funder'

  return (
    <div className="animate-fade-up space-y-6">
      <SectionHeading
        icon={<Landmark size={18} />}
        title="Funding"
        subtitle="A funded commons: means-based fees, pools, and value split by input."
      />

      {/* Summary + acting-persona hint */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Stat
          label="In funding pools"
          value={`${fmtPay(pooled)} PAY`}
          hint={`${poolCount} shared pool${poolCount === 1 ? '' : 's'} for the commons`}
          icon={<Landmark size={16} />}
        />
        <Stat
          label={`Your PAY · ${me.name.split(' ').slice(-1)[0]}`}
          value={`${fmtPay(myPay)} PAY`}
          hint={isFunder ? 'Funder wallet — plenty to fund pools' : 'Switch to Dr. Nadia Haddad (funder) for a fuller wallet'}
          icon={<Wallet size={16} />}
        />
        <div className="st-card flex flex-col justify-center p-4">
          <span className="text-xs font-medium uppercase tracking-wide text-slate-500">Money vs. merit</span>
          <div className="mt-2 flex flex-wrap items-center gap-1.5 text-xs text-slate-600">
            <TokenChip token="PAY" /> funds the commons; it buys neither
            <TokenChip token="REP_C" /> nor <TokenChip token="PCC" />.
          </div>
        </div>
      </div>

      <MembershipTiers />
      <FundingPools />
      <ProportionalPayout />
      <StorageEconomicsLoop />
    </div>
  )
}
