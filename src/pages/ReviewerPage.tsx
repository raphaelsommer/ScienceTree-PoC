import { useEffect, useMemo, useState } from 'react'
import { ClipboardCheck, ListChecks, ShieldCheck } from 'lucide-react'
import { SectionHeading, Stat, TokenChip } from '@/components/ui'
import { ECON } from '@/lib/meta'
import { useLedger } from '@/store/ledger'
import { BlindReviewExplainer } from '@/components/reviewer/BlindReviewExplainer'
import { CompletedReviews } from '@/components/reviewer/CompletedReviews'
import { ReviewPanel } from '@/components/reviewer/ReviewPanel'
import { ReviewQueue } from '@/components/reviewer/ReviewQueue'

export default function ReviewerPage() {
  const reviews = useLedger((s) => s.reviews)

  const queued = useMemo(
    () => reviews.filter((r) => r.status === 'pending' || r.status === 'in_review'),
    [reviews],
  )
  const completed = useMemo(
    () => reviews.filter((r) => r.status === 'accepted' || r.status === 'rejected'),
    [reviews],
  )
  const earnedRepR = useMemo(
    () => completed.reduce((a, r) => a + r.earnedRepR, 0),
    [completed],
  )

  const [selectedId, setSelectedId] = useState<string | null>(queued[0]?.id ?? null)

  // Keep a valid selection. Stay on the selected review even after it's decided
  // (so its "escrow released → earned REP-R/PCC" confirmation stays visible); only
  // fall back to the first queued item when the selection no longer exists (e.g. reset).
  useEffect(() => {
    if (selectedId && reviews.some((r) => r.id === selectedId)) return
    setSelectedId(queued[0]?.id ?? null)
  }, [reviews, queued, selectedId])

  return (
    <div className="animate-fade-up space-y-6">
      <SectionHeading
        title="Review"
        subtitle="Blind, pseudonymous-but-accountable peer review."
        icon={<ShieldCheck size={18} />}
      />

      <div className="grid gap-3 sm:grid-cols-3">
        <Stat
          label="In queue"
          value={queued.length}
          hint="Pending or in review"
          icon={<ListChecks size={16} />}
        />
        <Stat
          label="Completed"
          value={completed.length}
          hint="Accepted or rejected"
          icon={<ClipboardCheck size={16} />}
        />
        <Stat
          label="REP-R earned here"
          value={earnedRepR}
          hint={<span>at {ECON.REP_R_ON_REVIEW} REP-R per accepted review</span>}
          icon={<TokenChip token="REP_R" />}
        />
      </div>

      <BlindReviewExplainer />

      <div className="grid gap-6 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)]">
        <section>
          <SectionHeading
            title={<span className="text-base">Queue</span>}
            subtitle="Awaiting your decision."
          />
          <ReviewQueue reviews={queued} selectedId={selectedId} onSelect={setSelectedId} />
        </section>

        <section>
          <SectionHeading
            title={<span className="text-base">Workbench</span>}
            subtitle="Toggle the checklist, comment, then decide."
          />
          <ReviewPanel reviewId={selectedId} />
        </section>
      </div>

      <section>
        <SectionHeading
          title={<span className="text-base">Completed reviews</span>}
          subtitle="Decisions on record, with the REP-R / PCC each accepted review earned."
        />
        <CompletedReviews reviews={completed} />
      </section>
    </div>
  )
}
