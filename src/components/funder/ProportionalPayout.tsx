import { useMemo, useState } from 'react'
import { Coins, Split } from 'lucide-react'
import { Badge, Button, Card, EmptyState, SectionHeading, TokenChip } from '@/components/ui'
import { ECON } from '@/lib/meta'
import { cn } from '@/lib/cn'
import { bitById, personaById, useLedger } from '@/store/ledger'
import type { Bit, FundingPool, PayoutRecord } from '@/types'
import { bitLabel, fmtPay } from './util'

function PersonaTag({ personaId }: { personaId: string }) {
  const persona = useLedger((s) => personaById(s, personaId))
  return (
    <span className="inline-flex items-center gap-1.5">
      <span
        className={cn(
          'grid h-5 w-5 shrink-0 place-items-center rounded text-[9px] font-bold text-white',
          persona?.accent ?? 'bg-slate-400',
        )}
      >
        {persona?.initials ?? '??'}
      </span>
      <span className="text-slate-700">{persona?.name ?? personaId}</span>
    </span>
  )
}

/** Rows previewing how `net` PAY is split by the bit's input shares. */
function useSplitPreview(bit: Bit | undefined, amount: number) {
  return useMemo(() => {
    // Guard against a partial/invalid input (e.g. "-") making amount NaN → "NaN PAY".
    const gross = Number.isFinite(amount) ? Math.max(0, amount) : 0
    const fee = +(gross * ECON.OPERATING_FEE).toFixed(2)
    const net = +(gross - fee).toFixed(2)
    const rows = (bit?.splits ?? []).map((s) => ({
      personaId: s.personaId,
      share: s.share,
      pay: +(net * s.share).toFixed(2),
    }))
    return { gross, fee, net, rows }
  }, [bit, amount])
}

function PayoutHistoryRow({ record }: { record: PayoutRecord }) {
  const bit = useLedger((s) => bitById(s, record.bitId))
  const pool = useLedger((s) => s.pools.find((p) => p.id === record.poolId))
  const entries = Object.entries(record.distribution)
  return (
    <div className="rounded-xl border border-slate-200 p-3.5">
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0">
          <div className="truncate text-sm font-medium text-slate-800">
            {bit ? bitLabel(bit, 40) : record.bitId}
          </div>
          <div className="text-xs text-slate-500">
            from {pool?.name ?? record.poolId} · {new Date(record.timestamp).toLocaleDateString()}
          </div>
        </div>
        <Badge color="brand" className="shrink-0">
          {fmtPay(record.amountPay)} PAY net
        </Badge>
      </div>
      <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1.5">
        {entries.map(([pid, pay]) => (
          <span key={pid} className="inline-flex items-center gap-1.5 text-xs">
            <PersonaTag personaId={pid} />
            <span className="tabular-nums font-medium text-pay">{fmtPay(pay)} PAY</span>
          </span>
        ))}
      </div>
    </div>
  )
}

export function ProportionalPayout() {
  const pools = useLedger((s) => s.pools)
  const bits = useLedger((s) => s.bits)
  const payouts = useLedger((s) => s.payouts)
  const doPayout = useLedger((s) => s.payout)

  // Only bits with real input splits are worth paying out.
  const payableBits = useMemo(() => bits.filter((b) => b.splits.length > 0), [bits])

  const [poolId, setPoolId] = useState<string>(pools[0]?.id ?? '')
  const [bitId, setBitId] = useState<string>(
    payableBits.find((b) => b.id === 'b5')?.id ?? payableBits[0]?.id ?? '',
  )
  const [amount, setAmount] = useState(200)

  const pool: FundingPool | undefined = pools.find((p) => p.id === poolId)
  const bit = payableBits.find((b) => b.id === bitId)
  const preview = useSplitPreview(bit, amount)

  const poolBalance = pool?.balancePay ?? 0
  const overBudget = preview.gross > poolBalance
  const canPay = !!pool && !!bit && preview.gross > 0 && !overBudget

  return (
    <Card>
      <SectionHeading
        icon={<Split size={18} />}
        title="Proportional payout"
        subtitle="DP-3 · Revenue is split across a bit's contributors by their input share — net of a 5% operating fee. It is never captured privately, and PAY buys neither REP nor PCC."
      />

      <div className="grid gap-5 lg:grid-cols-2">
        {/* Controls + live split preview */}
        <div>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="text-xs font-medium uppercase tracking-wide text-slate-500">Pool</span>
              <select
                value={poolId}
                onChange={(e) => setPoolId(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
              >
                {pools.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} ({fmtPay(p.balancePay)} PAY)
                  </option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="text-xs font-medium uppercase tracking-wide text-slate-500">Amount (PAY)</span>
              <input
                type="number"
                min={0}
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm tabular-nums focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
              />
            </label>
          </div>

          <label className="mt-3 block">
            <span className="text-xs font-medium uppercase tracking-wide text-slate-500">ScienceBit</span>
            <select
              value={bitId}
              onChange={(e) => setBitId(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
            >
              {payableBits.map((b) => (
                <option key={b.id} value={b.id}>
                  {bitLabel(b, 52)}
                </option>
              ))}
            </select>
          </label>

          {/* Fee breakdown */}
          <div className="mt-4 space-y-1.5 rounded-xl bg-slate-50 px-4 py-3 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-500">Gross amount</span>
              <span className="tabular-nums text-slate-700">{fmtPay(preview.gross)} PAY</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">
                Operating fee ({Math.round(ECON.OPERATING_FEE * 100)}%)
              </span>
              <span className="tabular-nums text-slate-500">− {fmtPay(preview.fee)} PAY</span>
            </div>
            <div className="flex justify-between border-t border-slate-200 pt-1.5 font-semibold">
              <span className="text-slate-700">Distributed to contributors</span>
              <span className="tabular-nums text-slate-900">{fmtPay(preview.net)} PAY</span>
            </div>
          </div>

          {/* Split preview */}
          <div className="mt-4">
            <div className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-500">
              Split preview (by input share)
            </div>
            {bit && preview.rows.length > 0 ? (
              <div className="overflow-hidden rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left text-[11px] uppercase tracking-wide text-slate-500">
                    <tr>
                      <th className="px-3 py-2 font-semibold">Contributor</th>
                      <th className="px-3 py-2 text-right font-semibold">Share</th>
                      <th className="px-3 py-2 text-right font-semibold">Receives</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {preview.rows.map((r) => (
                      <tr key={r.personaId}>
                        <td className="px-3 py-2">
                          <PersonaTag personaId={r.personaId} />
                        </td>
                        <td className="px-3 py-2 text-right tabular-nums text-slate-600">
                          {Math.round(r.share * 100)}%
                        </td>
                        <td className="px-3 py-2 text-right font-semibold tabular-nums text-pay">
                          {fmtPay(r.pay)} PAY
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-sm text-slate-400">Select a bit with input shares.</p>
            )}
          </div>

          {overBudget && (
            <p className="mt-2 text-xs font-medium text-problem">
              Amount exceeds the pool balance ({fmtPay(poolBalance)} PAY).
            </p>
          )}

          <div className="mt-4">
            <Button
              disabled={!canPay}
              onClick={() => {
                if (!pool || !bit) return
                doPayout(pool.id, bit.id, preview.gross)
              }}
            >
              <Coins size={16} /> Run payout
            </Button>
          </div>

          <p className="mt-3 flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
            Value flows only as <TokenChip token="PAY" /> — never as
            <TokenChip token="REP_C" /> or <TokenChip token="PCC" />. Merit stays unbuyable.
          </p>
        </div>

        {/* History */}
        <div>
          <div className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-500">
            Payout history
          </div>
          {payouts.length === 0 ? (
            <EmptyState
              icon={<Coins size={26} />}
              title="No payouts yet"
              hint="Run a payout to distribute pool PAY across a bit's contributors by their input share."
            />
          ) : (
            <div className="space-y-2.5">
              {payouts.map((r) => (
                <PayoutHistoryRow key={r.id} record={r} />
              ))}
            </div>
          )}
        </div>
      </div>
    </Card>
  )
}
