import { useState } from 'react'
import { ArrowRight, PiggyBank, Plus } from 'lucide-react'
import { Badge, Button, Card, Modal, ProgressBar, SectionHeading } from '@/components/ui'
import { cn } from '@/lib/cn'
import { balancesOf, currentPersona, personaById, useLedger } from '@/store/ledger'
import type { FundingPool } from '@/types'
import { fmtPay } from './util'

function ContributionRow({ personaId, amount, poolTotal }: { personaId: string; amount: number; poolTotal: number }) {
  const persona = useLedger((s) => personaById(s, personaId))
  const pct = poolTotal > 0 ? (amount / poolTotal) * 100 : 0
  return (
    <div className="flex items-center gap-2.5 text-sm">
      <span
        className={cn(
          'grid h-6 w-6 shrink-0 place-items-center rounded-md text-[10px] font-bold text-white',
          persona?.accent ?? 'bg-slate-400',
        )}
      >
        {persona?.initials ?? '??'}
      </span>
      <span className="w-28 shrink-0 truncate text-slate-600">{persona?.name ?? personaId}</span>
      <ProgressBar value={pct} className="h-1.5" barClass="bg-pay" />
      <span className="w-24 shrink-0 text-right tabular-nums text-slate-700">{fmtPay(amount)} PAY</span>
      <span className="w-10 shrink-0 text-right text-xs tabular-nums text-slate-400">{Math.round(pct)}%</span>
    </div>
  )
}

function FundPoolModal({ pool, onClose }: { pool: FundingPool; onClose: () => void }) {
  const me = useLedger(currentPersona)
  const myPay = useLedger((s) => balancesOf(s, me.id).PAY)
  const fundPool = useLedger((s) => s.fundPool)
  const [amount, setAmount] = useState(1000)

  // Guard against a partial/invalid input (e.g. "-") making amount NaN → "Fund NaN PAY".
  const clamped = Math.max(0, Math.min(Number.isFinite(amount) ? amount : 0, myPay))
  const canFund = clamped > 0

  return (
    <Modal open onClose={onClose} title={`Fund: ${pool.name}`}>
      <p className="text-sm leading-relaxed text-slate-600">
        Move PAY from <span className="font-semibold text-slate-800">{me.name}</span> into the pool. You
        hold <span className="font-semibold tabular-nums">{fmtPay(myPay)} PAY</span>.
      </p>

      <div className="mt-4">
        <label className="text-xs font-medium uppercase tracking-wide text-slate-500">Amount (PAY)</label>
        <input
          type="number"
          min={0}
          max={myPay}
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
          className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm tabular-nums focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
        />
        <div className="mt-2 flex flex-wrap gap-1.5">
          {[500, 1000, 5000].map((v) => (
            <button
              key={v}
              onClick={() => setAmount(v)}
              disabled={v > myPay}
              className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-200 disabled:opacity-40"
            >
              {fmtPay(v)}
            </button>
          ))}
          <button
            onClick={() => setAmount(myPay)}
            className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-200"
          >
            Max
          </button>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3 text-sm">
        <span className="text-slate-600">Pool balance after</span>
        <span className="font-semibold tabular-nums text-slate-800">
          {fmtPay(pool.balancePay + clamped)} PAY
        </span>
      </div>

      <div className="mt-5 flex justify-end gap-2">
        <Button variant="ghost" onClick={onClose}>
          Cancel
        </Button>
        <Button
          disabled={!canFund}
          onClick={() => {
            fundPool(pool.id, me.id, clamped)
            onClose()
          }}
        >
          Fund {fmtPay(clamped)} PAY
        </Button>
      </div>
    </Modal>
  )
}

function PoolCard({ pool }: { pool: FundingPool }) {
  const [open, setOpen] = useState(false)
  const contributors = Object.entries(pool.contributions)
    .filter(([, amt]) => amt > 0)
    .sort((a, b) => b[1] - a[1])
  const contributedTotal = contributors.reduce((sum, [, amt]) => sum + amt, 0)

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-semibold text-slate-900">{pool.name}</h3>
          <p className="mt-0.5 max-w-md text-sm text-slate-500">{pool.purpose}</p>
        </div>
        <Badge color="brand" className="shrink-0">
          {fmtPay(pool.balancePay)} PAY
        </Badge>
      </div>

      <div className="mt-4 space-y-2">
        {contributors.length === 0 ? (
          <p className="text-sm text-slate-400">No contributions yet.</p>
        ) : (
          contributors.map(([pid, amt]) => (
            <ContributionRow key={pid} personaId={pid} amount={amt} poolTotal={contributedTotal} />
          ))
        )}
      </div>

      <div className="mt-4">
        <Button size="sm" variant="secondary" onClick={() => setOpen(true)}>
          <Plus size={15} /> Fund pool
        </Button>
      </div>

      {open && <FundPoolModal pool={pool} onClose={() => setOpen(false)} />}
    </div>
  )
}

export function FundingPools() {
  const pools = useLedger((s) => s.pools)

  return (
    <Card>
      <SectionHeading
        icon={<PiggyBank size={18} />}
        title="Funding pools"
        subtitle="A funded commons. Members and funders convert € → PAY into shared pools that pay for infrastructure and validation."
      />

      <div className="grid gap-4 lg:grid-cols-2">
        {pools.map((p) => (
          <PoolCard key={p.id} pool={p} />
        ))}
      </div>

      {/* The network-effect loop */}
      <div className="mt-5 rounded-xl border border-tech/30 bg-tech/5 p-4">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5 text-sm font-medium text-slate-700">
          {['More members', 'more infrastructure', 'more capacity', 'more bits', 'more value'].map(
            (step, i, arr) => (
              <span key={step} className="flex items-center gap-2">
                <span className="rounded-lg bg-white px-2.5 py-1 text-tech shadow-sm ring-1 ring-tech/20">
                  {step}
                </span>
                {i < arr.length - 1 && <ArrowRight size={14} className="text-tech/60" />}
              </span>
            ),
          )}
        </div>
        <p className="mt-2.5 text-xs leading-relaxed text-slate-500">
          The commons compounds. Each new member's fee funds shared infrastructure that lifts everyone's
          base capacity — which invites more contributions, more reuse, and more value to split back by input.
        </p>
      </div>
    </Card>
  )
}
