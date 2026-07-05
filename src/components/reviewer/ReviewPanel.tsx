import { useMemo } from 'react'
import { Check, Fingerprint, Lock, ShieldQuestion, UserX, X } from 'lucide-react'
import { Badge, Button, Card, EmptyState, ProgressBar, TokenChip } from '@/components/ui'
import { BIT_TYPE_META, ECON } from '@/lib/meta'
import { cn } from '@/lib/cn'
import { bitById, useLedger } from '@/store/ledger'
import type { ChecklistItem, Review } from '@/types'
import { REVIEW_STATUS_META, checklistProgress } from './reviewMeta'

/**
 * The workbench panel for one selected review: the double-blind bit under
 * review, the structured checklist (the acceptance gate), a comment field, and
 * the Accept / Reject decision that triggers the escrow release.
 */
export function ReviewPanel({ reviewId }: { reviewId: string | null }) {
  const review = useLedger((s) => s.reviews.find((r) => r.id === reviewId) ?? null)

  if (!review) {
    return (
      <EmptyState
        icon={<ShieldQuestion size={28} />}
        title="Select a review"
        hint="Pick an item from the queue to open the blind review workbench."
      />
    )
  }
  return <PanelBody review={review} />
}

function PanelBody({ review }: { review: Review }) {
  const bit = useLedger((s) => bitById(s, review.bitId))
  const setReviewChecklist = useLedger((s) => s.setReviewChecklist)
  const setReviewComment = useLedger((s) => s.setReviewComment)
  const decideReview = useLedger((s) => s.decideReview)

  const { passed, total } = checklistProgress(review.checklist)
  const allPassed = passed === total
  const decided = review.status === 'accepted' || review.status === 'rejected'
  const status = REVIEW_STATUS_META[review.status]
  const typeMeta = bit ? BIT_TYPE_META[bit.type] : null

  return (
    <Card className="space-y-5">
      {/* Header: status + blinded identities */}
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
        <span
          className="inline-flex items-center gap-1.5 rounded-full bg-repr/10 px-2.5 py-1 text-xs font-medium text-repr"
          title="Your pseudonymous commitment — shown to the author instead of your name"
        >
          <Fingerprint size={13} />
          <span className="st-mono">{review.reviewerCommitment}</span>
        </span>
      </div>

      {/* The bit under review — double-blind (author never revealed) */}
      <div>
        <h3 className="text-base font-bold leading-snug text-slate-900">
          {bit ? bit.title : 'Bit unavailable'}
        </h3>
        <div className="mt-1.5 flex items-center gap-1.5 text-xs text-slate-500">
          <UserX size={13} className="text-slate-400" />
          Author — blinded
          <span className="text-slate-300">·</span>
          <Lock size={12} className="text-slate-400" />
          double-blind
        </div>
        {bit && (
          <p className="mt-3 rounded-xl bg-slate-50 p-3.5 text-sm leading-relaxed text-slate-700">
            {bit.body}
          </p>
        )}
      </div>

      {/* Structured checklist — the acceptance gate */}
      <div>
        <div className="mb-2 flex items-center justify-between">
          <h4 className="text-sm font-semibold text-slate-800">Structured checklist</h4>
          <span
            className={cn(
              'text-xs font-medium tabular-nums',
              allPassed ? 'text-tech' : 'text-slate-500',
            )}
          >
            {passed}/{total} passed
          </span>
        </div>
        <ProgressBar
          value={passed}
          max={total}
          barClass={allPassed ? 'bg-tech' : 'bg-brand-500'}
          className="mb-3"
        />
        <ul className="space-y-2">
          {review.checklist.map((item) => (
            <ChecklistToggle
              key={item.key}
              item={item}
              disabled={decided}
              onToggle={(passed) => setReviewChecklist(review.id, item.key, passed)}
            />
          ))}
        </ul>
        <p className="mt-2 text-xs text-slate-500">
          The checklist is the acceptance gate — <strong>Accept unlocks only when every item
          passes</strong>.
        </p>
      </div>

      {/* Comment */}
      <div>
        <label htmlFor="review-comment" className="mb-1.5 block text-sm font-semibold text-slate-800">
          Review comment
        </label>
        <textarea
          id="review-comment"
          value={review.comment}
          disabled={decided}
          onChange={(e) => setReviewComment(review.id, e.target.value)}
          rows={3}
          placeholder="Explain the decision. Signed with your commitment, not your name."
          className="w-full resize-y rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-500"
        />
      </div>

      {/* Escrow release preview + decision */}
      {decided ? (
        <DecidedFooter review={review} />
      ) : (
        <EscrowFooter
          allPassed={allPassed}
          onAccept={() => decideReview(review.id, 'accepted')}
          onReject={() => decideReview(review.id, 'rejected')}
        />
      )}
    </Card>
  )
}

function ChecklistToggle({
  item,
  disabled,
  onToggle,
}: {
  item: ChecklistItem
  disabled: boolean
  onToggle: (passed: boolean) => void
}) {
  return (
    <li>
      <button
        type="button"
        disabled={disabled}
        onClick={() => onToggle(!item.passed)}
        className={cn(
          'flex w-full items-center gap-3 rounded-xl border px-3 py-2 text-left text-sm transition-colors',
          item.passed
            ? 'border-tech/30 bg-tech/5 text-slate-800'
            : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50',
          disabled && 'cursor-not-allowed opacity-70',
        )}
        aria-pressed={item.passed}
      >
        <span
          className={cn(
            'grid h-5 w-5 shrink-0 place-items-center rounded-md border transition-colors',
            item.passed ? 'border-tech bg-tech text-white' : 'border-slate-300 bg-white text-transparent',
          )}
        >
          <Check size={13} strokeWidth={3} />
        </span>
        <span className="min-w-0">{item.label}</span>
      </button>
    </li>
  )
}

function EscrowFooter({
  allPassed,
  onAccept,
  onReject,
}: {
  allPassed: boolean
  onAccept: () => void
  onReject: () => void
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
      <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
        <Lock size={13} className="text-repr" />
        On accept, the escrow contract releases:
      </div>
      <ReleasePreview className="mt-2" />
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <Button variant="primary" disabled={!allPassed} onClick={onAccept}>
          <Check size={16} />
          Accept
        </Button>
        <Button variant="danger" onClick={onReject}>
          <X size={16} />
          Reject
        </Button>
        {!allPassed && (
          <span className="text-xs text-slate-500">Accept is locked until all checks pass.</span>
        )}
      </div>
    </div>
  )
}

/** The tokens the acceptance signal mints, shown for both parties. */
function ReleasePreview({ className }: { className?: string }) {
  const rows = useMemo(
    () => [
      {
        who: 'Reviewer (you)',
        note: 'staked REP-R returned + earned',
        chips: (
          <>
            <TokenChip token="REP_R" amount={ECON.REP_R_ON_REVIEW} />
            <TokenChip token="PCC" amount={ECON.PCC_ON_REVIEW} />
          </>
        ),
      },
      {
        who: 'Author (blinded)',
        note: 'contribution reputation',
        chips: <TokenChip token="REP_C" amount={ECON.REP_C_ON_ACCEPT} />,
      },
    ],
    [],
  )
  return (
    <div className={cn('space-y-1.5', className)}>
      {rows.map((r) => (
        <div key={r.who} className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="text-xs font-semibold text-slate-700">{r.who}</div>
            <div className="text-[11px] text-slate-500">{r.note}</div>
          </div>
          <div className="flex shrink-0 flex-wrap items-center justify-end gap-1.5">{r.chips}</div>
        </div>
      ))}
      <p className="pt-1 text-[11px] leading-snug text-slate-500">
        The same acceptance signal that mints the reviewer&apos;s PCC also unlocks the author&apos;s
        publishing capacity — capacity is earned by review, never bought.
      </p>
    </div>
  )
}

function DecidedFooter({ review }: { review: Review }) {
  const accepted = review.status === 'accepted'
  return (
    <div
      className={cn(
        'rounded-xl border p-3.5',
        accepted ? 'border-tech/30 bg-tech/5' : 'border-problem/30 bg-problem/5',
      )}
    >
      <div className="flex items-center gap-2 text-sm font-semibold text-slate-800">
        {accepted ? (
          <Check size={16} className="text-tech" />
        ) : (
          <X size={16} className="text-problem" />
        )}
        {accepted ? 'Accepted — escrow released' : 'Rejected — no tokens minted'}
      </div>
      {accepted && (
        <div className="mt-2 flex flex-wrap items-center gap-1.5">
          <span className="text-xs text-slate-500">You earned</span>
          <TokenChip token="REP_R" amount={review.earnedRepR} />
          <TokenChip token="PCC" amount={review.earnedPcc} />
          <span className="text-xs text-slate-500">· author earned</span>
          <TokenChip token="REP_C" amount={ECON.REP_C_ON_ACCEPT} />
        </div>
      )}
    </div>
  )
}
