import { ArrowUpRight, ClipboardCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge, Card, EmptyState, TokenChip } from '@/components/ui'
import { cn } from '@/lib/cn'
import type { Bit, Review, ReviewStatus } from '@/types'

const statusColor: Record<ReviewStatus, 'green' | 'red' | 'amber' | 'slate'> = {
  accepted: 'green',
  rejected: 'red',
  in_review: 'amber',
  pending: 'slate',
}

/** Reviews authored by the persona — status + REP-R / PCC earned. */
export function ReviewHistory({
  reviews,
  bits,
  personaId,
}: {
  reviews: Review[]
  bits: Bit[]
  personaId: string
}) {
  const mine = reviews
    .filter((r) => r.reviewerId === personaId)
    .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1))

  const titleOf = (bitId: string) => bits.find((b) => b.id === bitId)?.title ?? bitId
  const totalRepR = mine.reduce((s, r) => s + r.earnedRepR, 0)
  const totalPcc = mine.reduce((s, r) => s + r.earnedPcc, 0)

  return (
    <Card>
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ClipboardCheck size={16} className="text-repr" />
          <h3 className="text-sm font-semibold text-slate-800">
            Reviews
            <span className="ml-1.5 font-normal text-slate-400">({mine.length})</span>
          </h3>
        </div>
        <span className="flex items-center gap-1.5">
          <TokenChip token="REP_R" amount={totalRepR} />
          <TokenChip token="PCC" amount={totalPcc} />
        </span>
      </div>

      {mine.length === 0 ? (
        <EmptyState
          title="No reviews yet"
          hint="Accepted reviews earn a separate REP-R ledger plus PCC capacity."
          icon={<ClipboardCheck size={28} />}
        />
      ) : (
        <ul className="divide-y divide-slate-100">
          {mine.map((r) => {
            const passed = r.checklist.filter((c) => c.passed).length
            return (
              <li key={r.id}>
                <Link
                  to={`/bit/${r.bitId}`}
                  className="group flex items-start gap-3 py-2.5 transition-colors hover:bg-slate-50/70"
                >
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-medium text-slate-800 group-hover:text-brand-700">
                      {titleOf(r.bitId)}
                    </div>
                    <div className="mt-0.5 flex flex-wrap items-center gap-2 text-[11px] text-slate-500">
                      <Badge color={statusColor[r.status]} className="capitalize">
                        {r.status.replace('_', ' ')}
                      </Badge>
                      <span>
                        checklist {passed}/{r.checklist.length}
                      </span>
                      {r.stakeRepR > 0 && <span>staked {r.stakeRepR} REP-R</span>}
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    {r.earnedRepR > 0 && <TokenChip token="REP_R" amount={r.earnedRepR} />}
                    {r.earnedPcc > 0 && <TokenChip token="PCC" amount={r.earnedPcc} />}
                    <ArrowUpRight
                      size={15}
                      className={cn('mt-0.5 text-slate-300 group-hover:text-brand-500')}
                    />
                  </div>
                </Link>
              </li>
            )
          })}
        </ul>
      )}
    </Card>
  )
}
