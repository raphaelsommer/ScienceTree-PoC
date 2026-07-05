import { Archive, Fingerprint } from 'lucide-react'
import { Badge, Card, EmptyState, TokenChip } from '@/components/ui'
import { BIT_TYPE_META } from '@/lib/meta'
import { cn } from '@/lib/cn'
import { bitById, useLedger } from '@/store/ledger'
import type { Review } from '@/types'
import { REVIEW_STATUS_META } from './reviewMeta'

/** Accepted / rejected reviews, with the REP-R / PCC each accepted review earned. */
export function CompletedReviews({ reviews }: { reviews: Review[] }) {
  if (reviews.length === 0) {
    return (
      <EmptyState
        icon={<Archive size={26} />}
        title="No completed reviews yet"
        hint="Decisions you make on queued reviews are recorded here with their earned tokens."
      />
    )
  }
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {reviews.map((r) => (
        <CompletedRow key={r.id} review={r} />
      ))}
    </div>
  )
}

function CompletedRow({ review }: { review: Review }) {
  const bit = useLedger((s) => bitById(s, review.bitId))
  const accepted = review.status === 'accepted'
  const status = REVIEW_STATUS_META[review.status]
  const typeMeta = bit ? BIT_TYPE_META[bit.type] : null

  return (
    <Card as="article" className="flex flex-col gap-3">
      <div className="flex items-start justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          {typeMeta && (
            <span className={cn('st-chip', typeMeta.bg, typeMeta.color)}>{typeMeta.label}</span>
          )}
          <Badge color={status.color}>
            {status.icon}
            {status.label}
          </Badge>
        </div>
        <span
          className="inline-flex shrink-0 items-center gap-1 text-[11px] text-slate-400"
          title="Reviewer commitment"
        >
          <Fingerprint size={11} />
          <span className="st-mono">{review.reviewerCommitment.slice(0, 12)}…</span>
        </span>
      </div>

      <h3 className="line-clamp-2 text-sm font-semibold text-slate-900">
        {bit ? bit.title : 'Bit unavailable'}
      </h3>

      {review.comment && (
        <p className="line-clamp-2 text-xs italic leading-snug text-slate-500">
          “{review.comment}”
        </p>
      )}

      <div className="mt-auto border-t border-slate-100 pt-3">
        {accepted ? (
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs text-slate-500">Earned</span>
            <TokenChip token="REP_R" amount={review.earnedRepR} />
            <TokenChip token="PCC" amount={review.earnedPcc} />
          </div>
        ) : (
          <span className="text-xs text-slate-500">No tokens minted on rejection.</span>
        )}
      </div>
    </Card>
  )
}
