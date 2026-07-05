import { useMemo } from 'react'
import { Coins, HardDrive, IdCard } from 'lucide-react'
import { SectionHeading, Stat } from '@/components/ui'
import {
  balancesOf,
  currentPersona,
  tierById,
  useLedger,
} from '@/store/ledger'
import { ECON } from '@/lib/meta'
import { IdentityCard } from '@/components/wallet/IdentityCard'
import { TokenBalances } from '@/components/wallet/TokenBalances'
import { StorageQuota } from '@/components/wallet/StorageQuota'
import { ContributionHistory } from '@/components/wallet/ContributionHistory'
import { ReviewHistory } from '@/components/wallet/ReviewHistory'
import { ActivityFeed } from '@/components/wallet/ActivityFeed'

export default function WalletPage() {
  const me = useLedger(currentPersona)
  // Re-derive per-persona slices; each subscribes so the view updates on switch.
  const balances = useLedger((s) => balancesOf(s, me.id))
  const tier = useLedger((s) => tierById(s, me.membershipTierId))
  const bits = useLedger((s) => s.bits)
  const reviews = useLedger((s) => s.reviews)
  const tokenEvents = useLedger((s) => s.tokenEvents)

  const myBits = useMemo(
    () =>
      bits.filter(
        (b) =>
          b.registrantId === me.id ||
          b.roles.some((r) => r.person === me.id) ||
          b.splits.some((s) => s.personaId === me.id),
      ),
    [bits, me.id],
  )
  const myReviews = useMemo(
    () => reviews.filter((r) => r.reviewerId === me.id),
    [reviews, me.id],
  )
  const myEvents = useMemo(
    () => tokenEvents.filter((e) => e.personaId === me.id),
    [tokenEvents, me.id],
  )

  const meritScore = balances.REP_C + balances.REP_R
  const earnedPcc = Math.max(0, +(balances.PCC - ECON.BASE_CAPACITY).toFixed(2))

  return (
    <div className="space-y-8">
      <SectionHeading
        title="My wallet"
        subtitle="Your identity, tokens, capacity and history."
      />

      {/* At-a-glance stats */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat
          label="Reputation"
          value={meritScore.toLocaleString()}
          hint="REP-C + REP-R (soulbound merit)"
          icon={<IdCard size={16} />}
        />
        <Stat
          label="Governance"
          value={balances.GOV.toLocaleString()}
          hint="GOV voting power"
          icon={<Coins size={16} />}
        />
        <Stat
          label="Capacity"
          value={balances.PCC.toLocaleString()}
          hint={`base ${ECON.BASE_CAPACITY} · earned +${earnedPcc}`}
          icon={<HardDrive size={16} />}
        />
        <Stat
          label="Value (PAY)"
          value={balances.PAY.toLocaleString()}
          hint="fungible, money side"
          icon={<Coins size={16} />}
        />
      </div>

      {/* Identity + capacity */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <IdentityCard persona={me} tier={tier} />
        <StorageQuota pcc={balances.PCC} />
      </div>

      {/* Token balances */}
      <section>
        <SectionHeading
          title="Token balances"
          subtitle="Five tokens keeping merit and money on separate ledgers."
        />
        <TokenBalances balances={balances} />
      </section>

      {/* History: contributions + reviews */}
      <section>
        <SectionHeading
          title="Track record"
          subtitle="What you have contributed and reviewed on the shared record."
        />
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <ContributionHistory bits={myBits} personaId={me.id} />
          <ReviewHistory reviews={myReviews} bits={bits} personaId={me.id} />
        </div>
      </section>

      {/* Activity feed */}
      <section>
        <SectionHeading
          title="Activity"
          subtitle="Every token movement on your ledger, newest first."
        />
        <ActivityFeed events={myEvents} />
      </section>
    </div>
  )
}
