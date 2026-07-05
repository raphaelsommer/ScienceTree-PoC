import { useMemo, useState } from 'react'
import { Landmark, Plus, Vote as VoteIcon } from 'lucide-react'
import { Button, EmptyState, SectionHeading, Stat } from '@/components/ui'
import {
  balancesOf,
  currentPersona,
  useLedger,
  type CreateProposalInput,
} from '@/store/ledger'
import type { VoteChoice } from '@/types'
import { CreateProposalModal } from '@/components/governance/CreateProposalModal'
import { ProposalCard } from '@/components/governance/ProposalCard'
import { forWeight } from '@/components/governance/meta'

type Filter = 'all' | 'open' | 'passed' | 'rejected'

const FILTERS: { key: Filter; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'open', label: 'Open' },
  { key: 'passed', label: 'Passed' },
  { key: 'rejected', label: 'Rejected' },
]

export default function GovernancePage() {
  const proposals = useLedger((s) => s.proposals)
  const me = useLedger(currentPersona)
  const govBalance = useLedger((s) => balancesOf(s, s.currentPersonaId).GOV)
  const createProposal = useLedger((s) => s.createProposal)
  const castVote = useLedger((s) => s.castVote)

  const [filter, setFilter] = useState<Filter>('all')
  const [modalOpen, setModalOpen] = useState(false)

  const visible = useMemo(
    () => (filter === 'all' ? proposals : proposals.filter((p) => p.status === filter)),
    [proposals, filter],
  )

  const openCount = proposals.filter((p) => p.status === 'open').length
  const passedCount = proposals.filter((p) => p.status === 'passed').length
  const nearQuorum = proposals.filter(
    (p) => p.status === 'open' && forWeight(p) >= p.quorum * 0.5,
  ).length

  const handleCreate = (input: CreateProposalInput) => {
    createProposal(input)
    setFilter('all')
  }

  const handleCast = (proposalId: string) => (choice: VoteChoice, publicReason: string) => {
    castVote(proposalId, me.id, choice, publicReason || undefined)
  }

  return (
    <div className="animate-fade-up">
      <SectionHeading
        title="Governance"
        subtitle="Token-weighted proposals — each justified by public reasons (R8)."
        icon={<Landmark size={20} />}
        actions={
          <Button
            onClick={() => setModalOpen(true)}
            className="bg-gov text-white hover:bg-gov/90 shadow-sm"
          >
            <Plus size={16} />
            New proposal
          </Button>
        }
      />

      <div className="mb-5 grid gap-3 sm:grid-cols-3">
        <Stat
          label="Open proposals"
          value={openCount}
          hint="Awaiting votes"
          icon={<VoteIcon size={16} />}
        />
        <Stat
          label="Passed"
          value={passedCount}
          hint="Reached FOR-weight quorum"
          icon={<Landmark size={16} />}
        />
        <Stat
          label="Your voting power"
          value={`${govBalance} GOV`}
          hint={`Voting as ${me.name}`}
        />
      </div>

      <div className="mb-4 rounded-xl border border-gov/15 bg-gov/[0.03] px-4 py-3 text-sm text-slate-600">
        <span className="font-semibold text-gov">Public-reason constraint (R8).</span> Every
        proposal and every For/Against vote must carry grounds all members could reasonably accept.
        “Because one doctrine commands it” is not admissible. Vote weight is your{' '}
        <b>GOV</b> balance — and REP→GOV is capped/quadratic, so influence sits closer to
        one-person-one-vote than one-euro-one-vote.
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-2">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={
              filter === f.key
                ? 'rounded-full bg-gov px-3 py-1 text-xs font-medium text-white'
                : 'rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 hover:bg-slate-200'
            }
          >
            {f.label}
          </button>
        ))}
        {nearQuorum > 0 && (
          <span className="ml-auto text-xs text-slate-400">
            {nearQuorum} open proposal{nearQuorum === 1 ? '' : 's'} past half quorum
          </span>
        )}
      </div>

      {visible.length === 0 ? (
        <EmptyState
          icon={<Landmark size={28} />}
          title="No proposals here"
          hint={
            filter === 'all'
              ? 'Open the first proposal to start decentralised decision-making.'
              : `No ${filter} proposals yet. Try another filter.`
          }
          action={
            <Button
              onClick={() => setModalOpen(true)}
              className="bg-gov text-white hover:bg-gov/90 shadow-sm"
            >
              <Plus size={16} />
              New proposal
            </Button>
          }
        />
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          {visible.map((p) => (
            <ProposalCard
              key={p.id}
              proposal={p}
              currentPersonaId={me.id}
              govBalance={govBalance}
              onCast={handleCast(p.id)}
            />
          ))}
        </div>
      )}

      <CreateProposalModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onCreate={handleCreate}
      />
    </div>
  )
}
