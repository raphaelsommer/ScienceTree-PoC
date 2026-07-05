import { Workflow } from 'lucide-react'
import { Card, SectionHeading } from '@/components/ui'

/**
 * Fig-5 style storage-economics loop:
 *   means-based fees → funded pool → base capacity for all → quality work → PCC → capped extra capacity.
 * A crossed-out "€ → capacity" arrow makes the "no pay-to-upload" rule visible.
 */
export function StorageEconomicsLoop() {
  return (
    <Card>
      <SectionHeading
        icon={<Workflow size={18} />}
        title="Storage-economics loop"
        subtitle="Fig-5 · Money funds the commons and buys equal base capacity for everyone — but extra capacity is earned by quality work, never bought."
      />

      <svg viewBox="0 0 860 300" className="w-full" role="img" aria-label="Storage economics loop diagram">
        <defs>
          <marker id="fx-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" fill="#94a3b8" />
          </marker>
          <marker id="fx-arrow-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" fill="#B5432F" />
          </marker>
        </defs>

        {/* Top row: fees → pool → base capacity */}
        <FxNode x={20} y={30} w={190} h={62} title="Means-based fees" sub="R6 · pay by means" tone="pay" />
        <FxNode x={335} y={30} w={190} h={62} title="Funded pool" sub="the commons" tone="pay" />
        <FxNode x={650} y={30} w={190} h={62} title="Base capacity for all" sub="100 PCC · equal" tone="tech" />

        {/* Bottom row: quality work → PCC → capped extra */}
        <FxNode x={650} y={200} w={190} h={62} title="Quality work" sub="review · curation · reuse" tone="brand" />
        <FxNode x={335} y={200} w={190} h={62} title="Earned PCC" sub="minted, not bought" tone="pcc" />
        <FxNode x={20} y={200} w={190} h={62} title="Capped extra capacity" sub="≤10% review · ≤5% onboarding" tone="pcc" />

        {/* Arrows (top row L→R) */}
        <line x1={210} y1={61} x2={335} y2={61} stroke="#94a3b8" strokeWidth={2} markerEnd="url(#fx-arrow)" />
        <line x1={525} y1={61} x2={650} y2={61} stroke="#94a3b8" strokeWidth={2} markerEnd="url(#fx-arrow)" />
        {/* down the right side */}
        <line x1={745} y1={92} x2={745} y2={200} stroke="#94a3b8" strokeWidth={2} markerEnd="url(#fx-arrow)" />
        {/* bottom row R→L */}
        <line x1={650} y1={231} x2={525} y2={231} stroke="#94a3b8" strokeWidth={2} markerEnd="url(#fx-arrow)" />
        <line x1={335} y1={231} x2={210} y2={231} stroke="#94a3b8" strokeWidth={2} markerEnd="url(#fx-arrow)" />

        {/* The forbidden path: € → capacity, crossed out */}
        <line
          x1={115}
          y1={200}
          x2={115}
          y2={92}
          stroke="#B5432F"
          strokeWidth={2}
          strokeDasharray="6 5"
          markerEnd="url(#fx-arrow-red)"
        />
        {/* crossing "no" mark */}
        <g stroke="#B5432F" strokeWidth={2.5} strokeLinecap="round">
          <line x1={98} y1={135} x2={132} y2={161} />
          <line x1={132} y1={135} x2={98} y2={161} />
        </g>
        <text x={140} y={150} fontSize="12" fontWeight="600" fill="#B5432F">
          € → capacity
        </text>
        <text x={140} y={166} fontSize="11" fill="#B5432F">
          no pay-to-upload
        </text>
      </svg>

      <p className="mt-2 text-xs leading-relaxed text-slate-500">
        Fees buy the commons its equal <span className="font-medium text-slate-600">base</span> capacity — the
        same 100 PCC for a Nairobi lab and a Stuttgart chair. Beyond that, capacity is only ever{' '}
        <span className="font-medium text-slate-600">earned</span> through reviewing, curation and useful
        reuse. Euros never convert straight into the right to publish more.
      </p>
    </Card>
  )
}

const TONE: Record<string, { fill: string; stroke: string; title: string; sub: string }> = {
  pay: { fill: '#E1EDF3', stroke: '#2E6E8E', title: '#224e63', sub: '#2E6E8E' },
  tech: { fill: '#E3EFE6', stroke: '#3E7C4F', title: '#2f5d3c', sub: '#3E7C4F' },
  brand: { fill: '#eef6fa', stroke: '#4f95b5', title: '#224e63', sub: '#275d78' },
  pcc: { fill: '#F6E9D5', stroke: '#C9822B', title: '#8a5a1e', sub: '#C9822B' },
}

function FxNode({
  x,
  y,
  w,
  h,
  title,
  sub,
  tone,
}: {
  x: number
  y: number
  w: number
  h: number
  title: string
  sub: string
  tone: keyof typeof TONE
}) {
  const t = TONE[tone]
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={14} fill={t.fill} stroke={t.stroke} strokeWidth={1.5} />
      <text x={x + w / 2} y={y + 26} textAnchor="middle" fontSize="14" fontWeight="700" fill={t.title}>
        {title}
      </text>
      <text x={x + w / 2} y={y + 45} textAnchor="middle" fontSize="11.5" fill={t.sub}>
        {sub}
      </text>
    </g>
  )
}
