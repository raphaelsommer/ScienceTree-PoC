import { MessageSquareQuote, Users } from 'lucide-react'
import { cn } from '@/lib/cn'
import { useLedger, personaById } from '@/store/ledger'
import type { Vote } from '@/types'
import { ChoiceTag } from './VotePanel'

function VoterAvatar({ personaId }: { personaId: string }) {
  const persona = useLedger((s) => personaById(s, personaId))
  const initials = persona?.initials ?? '??'
  const accent = persona?.accent ?? 'bg-slate-400'
  return (
    <div
      className={cn(
        'grid h-7 w-7 shrink-0 place-items-center rounded-full text-[11px] font-semibold text-white',
        accent,
      )}
      title={persona?.name}
    >
      {initials}
    </div>
  )
}

function VoterName({ personaId }: { personaId: string }) {
  const persona = useLedger((s) => personaById(s, personaId))
  return <>{persona?.name ?? personaId}</>
}

export function VoteList({ votes }: { votes: Vote[] }) {
  if (votes.length === 0) {
    return (
      <p className="flex items-center gap-2 text-sm text-slate-400">
        <Users size={14} /> No votes cast yet.
      </p>
    )
  }
  // FOR first, then AGAINST, then ABSTAIN; heavier weight first within a group.
  const rank: Record<Vote['choice'], number> = { for: 0, against: 1, abstain: 2 }
  const sorted = [...votes].sort(
    (a, b) => rank[a.choice] - rank[b.choice] || b.weight - a.weight,
  )

  return (
    <ul className="space-y-2">
      {sorted.map((v) => (
        <li
          key={v.personaId}
          className="flex items-start gap-3 rounded-xl border border-slate-100 bg-white/60 p-3"
        >
          <VoterAvatar personaId={v.personaId} />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-medium text-slate-800">
                <VoterName personaId={v.personaId} />
              </span>
              <ChoiceTag choice={v.choice} />
              <span className="text-xs text-slate-500">
                weight <span className="font-semibold tabular-nums">{v.weight} GOV</span>
              </span>
            </div>
            {v.publicReason ? (
              <p className="mt-1 flex items-start gap-1.5 text-sm text-slate-600">
                <MessageSquareQuote size={14} className="mt-0.5 shrink-0 text-gov/70" />
                <span className="italic">“{v.publicReason}”</span>
              </p>
            ) : (
              <p className="mt-1 text-xs italic text-slate-400">No public reason given.</p>
            )}
          </div>
        </li>
      ))}
    </ul>
  )
}
