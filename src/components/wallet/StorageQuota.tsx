import { HardDrive, Sparkles } from 'lucide-react'
import { Card, ProgressBar } from '@/components/ui'
import { ECON } from '@/lib/meta'
import { cn } from '@/lib/cn'

/**
 * PCC storage-capacity gauge.
 * base capacity = ECON.BASE_CAPACITY (flat, every member gets it).
 * PCC balance above base = earned headroom, capped at ECON.REVIEW_CAP (≤10%).
 */
export function StorageQuota({ pcc }: { pcc: number }) {
  const base = ECON.BASE_CAPACITY
  const maxEarned = Math.round(base * ECON.REVIEW_CAP) // absolute earnable headroom (e.g. 10)
  const cap = base + maxEarned // total capacity ceiling under the review cap
  const earned = Math.max(0, +(pcc - base).toFixed(2)) // earned above base
  const cappedEarned = Math.min(earned, maxEarned)
  const headroomLeft = Math.max(0, +(maxEarned - cappedEarned).toFixed(2))
  const pctOfCap = Math.min(100, (pcc / cap) * 100)

  return (
    <Card className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-pcc/10 text-pcc">
            <HardDrive size={16} />
          </span>
          <div>
            <div className="text-sm font-semibold text-slate-800">Publishing capacity</div>
            <div className="text-xs text-slate-500">PCC quota to publish &amp; store</div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold tabular-nums text-slate-900">
            {pcc.toLocaleString()}
          </div>
          <div className="text-xs text-slate-500">/ {cap} PCC cap</div>
        </div>
      </div>

      <div>
        <div className="mb-1.5 flex items-center justify-between text-xs text-slate-500">
          <span>
            Base <span className="font-semibold text-slate-700">{base}</span>
            <span className="mx-1">·</span>
            earned <span className="font-semibold text-pcc">+{cappedEarned}</span>
          </span>
          <span>{Math.round(pctOfCap)}% of cap</span>
        </div>

        {/* Base-capacity fill (used vs base) via the shared ProgressBar. */}
        <div className="mb-0.5 text-[11px] text-slate-400">
          Base capacity used ({Math.min(pcc, base)} / {base})
        </div>
        <ProgressBar value={Math.min(pcc, base)} max={base} barClass="bg-brand-500" />

        {/* Earned-headroom fill (earned above base vs review cap). */}
        <div className="mb-0.5 mt-2.5 text-[11px] text-slate-400">
          Earned headroom above base (+{cappedEarned} / +{maxEarned})
        </div>
        <ProgressBar value={cappedEarned} max={maxEarned} barClass="bg-pcc" />

        <div className="mt-2 flex items-center gap-4 text-[11px] text-slate-500">
          <LegendDot className="bg-brand-500" label={`Base capacity (${base})`} />
          <LegendDot className="bg-pcc" label={`Earned headroom (≤ +${maxEarned})`} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Metric
          label="Earned above base"
          value={`+${cappedEarned}`}
          className="text-pcc"
          sub={`review cap ≤ ${Math.round(ECON.REVIEW_CAP * 100)}%`}
        />
        <Metric
          label="Headroom left"
          value={`${headroomLeft}`}
          className="text-slate-700"
          sub={`up to +${maxEarned} above base`}
        />
      </div>

      {earned > maxEarned && (
        <p className="rounded-xl bg-requirement/10 px-3 py-2 text-[11px] leading-snug text-requirement">
          Balance exceeds the review-earned cap; only +{maxEarned} counts as review headroom (extra
          from onboarding / other signals).
        </p>
      )}

      <p className="flex items-start gap-1.5 rounded-xl bg-pcc/5 px-3 py-2 text-xs leading-snug text-slate-600">
        <Sparkles size={14} className="mt-0.5 shrink-0 text-pcc" />
        <span>
          This capacity is <span className="font-semibold text-slate-800">earned, never bought</span> —
          minted by accepted reviews, curation and useful reuse. PAY cannot buy PCC.
        </span>
      </p>
    </Card>
  )
}

function Metric({
  label,
  value,
  sub,
  className,
}: {
  label: string
  value: string
  sub?: string
  className?: string
}) {
  return (
    <div className="rounded-xl border border-slate-200/80 bg-slate-50/60 px-3 py-2">
      <div className="text-[11px] font-medium uppercase tracking-wide text-slate-400">{label}</div>
      <div className={cn('text-xl font-bold tabular-nums', className)}>{value}</div>
      {sub && <div className="text-[11px] text-slate-400">{sub}</div>}
    </div>
  )
}

function LegendDot({ className, label }: { className: string; label: string }) {
  return (
    <span className="flex items-center gap-1.5">
      <span className={cn('h-2 w-2 rounded-full', className)} />
      {label}
    </span>
  )
}
