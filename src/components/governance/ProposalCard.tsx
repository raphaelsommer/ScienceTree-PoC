import { ScrollText, ShieldCheck, Target } from 'lucide-react'
import { Badge, Card, ProgressBar } from '@/components/ui'
import { useLedger, personaById } from '@/store/ledger'
import type { Proposal, VoteChoice } from '@/types'
import {
  KIND_META,
  STATUS_META,
  abstainWeight,
  againstWeight,
  forWeight,
} from './meta'
import { VoteList } from './VoteList'
import { VotePanel } from './VotePanel'

function ProposerLine({ proposerId }: { proposerId: string }) {
  const persona = useLedger((s) => personaById(s, proposerId))
  return <>{persona?.name ?? proposerId}</>
}

export function ProposalCard({
  proposal,
  currentPersonaId,
  govBalance,
  onCast,
}: {
  proposal: Proposal
  currentPersonaId: string
  govBalance: number
  onCast: (choice: VoteChoice, publicReason: string) => void
}) {
  const kind = KIND_META[proposal.kind]
  const status = STATUS_META[proposal.status]
  const forW = forWeight(proposal)
  const againstW = againstWeight(proposal)
  const abstainW = abstainWeight(proposal)
  const pct = Math.min(100, Math.round((forW / proposal.quorum) * 100))
  const open = proposal.status === 'open'

  return (
    <Card as="article" className="animate-fade-up">
      <div className="flex flex-wrap items-center gap-2">
        <Badge color="violet">{kind.label}</Badge>
        <Badge color={status.color}>{status.label}</Badge>
        <span className="ml-auto text-xs text-slate-400">
          by <ProposerLine proposerId={proposal.proposerId} />
        </span>
      </div>

      <h3 className="mt-3 text-base font-bold text-slate-900">{proposal.title}</h3>
      <p className="mt-1 text-sm text-slate-600">{proposal.description}</p>

      {/* R8 — public-reason justification, shown prominently. */}
      <div className="mt-3 rounded-xl border border-gov/20 bg-gov/[0.04] p-3">
        <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-gov">
          <ShieldCheck size={13} />
          Public reason (R8)
        </div>
        <p className="mt-1 text-sm italic text-slate-700">“{proposal.publicReason}”</p>
      </div>

      {/* FOR-weight toward quorum. */}
      <div className="mt-4">
        <div className="flex items-center justify-between text-xs">
          <span className="flex items-center gap-1 font-medium text-slate-600">
            <Target size={13} className="text-gov" />
            FOR-weight toward quorum
          </span>
          <span className="tabular-nums text-slate-500">
            <span className="font-semibold text-gov">{forW}</span> / {proposal.quorum} GOV
          </span>
        </div>
        <ProgressBar
          value={forW}
          max={proposal.quorum}
          className="mt-1.5"
          barClass="bg-gov"
        />
        <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-0.5 text-[11px] text-slate-500">
          <span>
            For <span className="font-semibold tabular-nums text-tech">{forW}</span>
          </span>
          <span>
            Against <span className="font-semibold tabular-nums text-problem">{againstW}</span>
          </span>
          <span>
            Abstain <span className="font-semibold tabular-nums">{abstainW}</span>
          </span>
          <span className="ml-auto">{pct}% of quorum</span>
        </div>
      </div>

      {open && (
        <div className="mt-4">
          <VotePanel
            key={currentPersonaId}
            proposal={proposal}
            personaId={currentPersonaId}
            govBalance={govBalance}
            onCast={onCast}
          />
        </div>
      )}

      <div className="mt-4">
        <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500">
          <ScrollText size={13} />
          Votes &amp; their public reasons ({proposal.votes.length})
        </div>
        <VoteList votes={proposal.votes} />
      </div>
    </Card>
  )
}
