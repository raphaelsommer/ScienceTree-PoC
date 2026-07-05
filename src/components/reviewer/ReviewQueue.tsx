import { Fingerprint, Inbox, UserX } from 'lucide-react'
import { Badge, Card, EmptyState } from '@/components/ui'
import { BIT_TYPE_META } from '@/lib/meta'
import { cn } from '@/lib/cn'
import { bitById, useLedger } from '@/store/ledger'
import type { Review } from '@/types'
import { REVIEW_STATUS_META, checklistProgress } from './reviewMeta'

/**
 * Blind review queue: reviews awaiting a decision (pending / in_review).
 * The bit under review is shown, but the author's real name is never revealed —
 * only the reviewer's own pseudonymous commitment.
 */
export function ReviewQueue({
  reviews,
  selectedId,
  onSelect,
}: {
  reviews: Review[]
  selectedId: string | null
  onSelect: (id: string) => void
}) {
  if (reviews.length === 0) {
    return (
      <EmptyState
        icon={<Inbox size={28} />}
        title="Queue is clear"
        hint="No reviews are pending or in progress. Completed decisions appear below."
      />
    )
  }

  return (
    <div className="space-y-3">
      {reviews.map((r) => (
        <QueueRow
          key={r.id}
          review={r}
          selected={r.id === selectedId}
          onSelect={() => onSelect(r.id)}
        />
      ))}
    </div>
  )
}

function QueueRow({
  review,
  selected,
  onSelect,
}: {
  review: Review
  selected: boolean
  onSelect: () => void
}) {
  const bit = useLedger((s) => bitById(s, review.bitId))
  const status = REVIEW_STATUS_META[review.status]
  const { passed, total } = checklistProgress(review.checklist)
  const typeMeta = bit ? BIT_TYPE_META[bit.type] : null

  return (
    <Card
      as="article"
      className={cn(
        'cursor-pointer transition-shadow hover:shadow-pop',
        selected && 'ring-2 ring-brand-400',
      )}
    >
      <button onClick={onSelect} className="w-full text-left focus:outline-none">
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {typeMeta && (
              <span className={cn('st-chip', typeMeta.bg, typeMeta.color)}>{typeMeta.label}</span>
            )}
            <Badge color={status.color}>
              {status.icon}
              {status.label}
            </Badge>
          </div>
          <span className="shrink-0 text-xs tabular-nums text-slate-500">
            {passed}/{total} checks
          </span>
        </div>

        <h3 className="mt-2 line-clamp-2 text-sm font-semibold text-slate-900">
          {bit ? bit.title : 'Bit unavailable'}
        </h3>

        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs">
          <span className="inline-flex items-center gap-1.5 text-slate-500">
            <UserX size={13} className="text-slate-400" />
            Author — blinded
          </span>
          <span className="inline-flex items-center gap-1.5 text-slate-500" title="Your pseudonymous commitment">
            <Fingerprint size={13} className="text-repr" />
            <span className="st-mono text-slate-500">{review.reviewerCommitment}</span>
          </span>
        </div>
      </button>
    </Card>
  )
}
