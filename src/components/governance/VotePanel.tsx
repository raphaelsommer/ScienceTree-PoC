import { useState } from 'react'
import { AlertTriangle, Check, Scale } from 'lucide-react'
import { Badge, Button } from '@/components/ui'
import { cn } from '@/lib/cn'
import type { Proposal, VoteChoice } from '@/types'
import { CHOICE_META, requiresPublicReason, voteOf } from './meta'

const CHOICES: VoteChoice[] = ['for', 'against', 'abstain']

const choiceButtonClass: Record<VoteChoice, string> = {
  for: 'data-[on=true]:border-tech data-[on=true]:bg-tech/10 data-[on=true]:text-tech',
  against: 'data-[on=true]:border-problem data-[on=true]:bg-problem/10 data-[on=true]:text-problem',
  abstain: 'data-[on=true]:border-slate-400 data-[on=true]:bg-slate-100 data-[on=true]:text-slate-700',
}

export function VotePanel({
  proposal,
  personaId,
  govBalance,
  onCast,
}: {
  proposal: Proposal
  personaId: string
  govBalance: number
  onCast: (choice: VoteChoice, publicReason: string) => void
}) {
  const existing = voteOf(proposal, personaId)
  const [choice, setChoice] = useState<VoteChoice>(existing?.choice ?? 'for')
  const [reason, setReason] = useState('')

  const needsReason = requiresPublicReason(choice)
  const reasonMissing = needsReason && reason.trim().length === 0
  const noWeight = govBalance <= 0
  const canSubmit = !reasonMissing && !noWeight

  const submit = () => {
    if (!canSubmit) return
    onCast(choice, reason.trim())
    setReason('')
  }

  return (
    <div className="rounded-xl border border-gov/20 bg-gov/[0.03] p-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-800">
          <Scale size={15} className="text-gov" />
          Cast your vote
        </div>
        <span className="text-xs text-slate-500">
          Weight ={' '}
          <span className="font-semibold tabular-nums text-gov">{govBalance} GOV</span>
        </span>
      </div>

      {existing && (
        <p className="mt-2 text-xs text-slate-500">
          You already voted{' '}
          <span className="font-medium">{CHOICE_META[existing.choice].label}</span> — voting again
          replaces it.
        </p>
      )}

      <div className="mt-3 grid grid-cols-3 gap-2">
        {CHOICES.map((c) => (
          <button
            key={c}
            type="button"
            data-on={choice === c}
            onClick={() => setChoice(c)}
            className={cn(
              'rounded-xl border border-slate-200 bg-white px-2 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50',
              'focus:outline-none focus-visible:ring-2 focus-visible:ring-gov/40',
              choiceButtonClass[c],
            )}
          >
            {CHOICE_META[c].label}
          </button>
        ))}
      </div>

      <div className="mt-3">
        <label className="flex items-center justify-between text-xs font-medium text-slate-600">
          <span>
            Public reason{' '}
            {needsReason ? (
              <span className="text-problem">*required (R8)</span>
            ) : (
              <span className="text-slate-400">(optional for abstain)</span>
            )}
          </span>
        </label>
        <textarea
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          rows={2}
          placeholder={
            needsReason
              ? 'Grounds every member could reasonably accept — not “because one doctrine commands it”.'
              : 'Optional note on why you abstain.'
          }
          className="mt-1 w-full resize-none rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:border-gov/40 focus:outline-none focus:ring-2 focus:ring-gov/20"
        />
        {reasonMissing && (
          <p className="mt-1 flex items-center gap-1 text-xs text-problem">
            <AlertTriangle size={12} />
            A public reason is mandatory to vote {CHOICE_META[choice].label.toLowerCase()} (R8).
          </p>
        )}
      </div>

      <div className="mt-3 flex items-center justify-between gap-3">
        <p className="text-xs text-slate-400">
          {noWeight
            ? 'This persona holds no GOV — switch to Carla or Lukas to vote.'
            : 'R8: only publicly acceptable reasons count as justification.'}
        </p>
        <Button
          size="sm"
          disabled={!canSubmit}
          onClick={submit}
          className="bg-gov text-white hover:bg-gov/90 shadow-sm shrink-0"
        >
          <Check size={15} />
          Cast vote
        </Button>
      </div>
    </div>
  )
}

export function ChoiceTag({ choice }: { choice: VoteChoice }) {
  const m = CHOICE_META[choice]
  return <Badge color={m.color}>{m.label}</Badge>
}
