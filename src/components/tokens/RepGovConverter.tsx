import { useMemo, useState } from 'react'
import { ArrowRight, TrendingUp } from 'lucide-react'
import { cn } from '@/lib/cn'
import { Button, TokenChip } from '@/components/ui'
import { balancesOf, useLedger } from '@/store/ledger'

/**
 * REP → GOV conversion control. GOV gained = floor(sqrt(REP spent)) — quadratic,
 * anti-capture. A live preview makes clear influence tracks earned merit, not euros.
 */
export function RepGovConverter() {
  const personas = useLedger((s) => s.personas)
  const balances = useLedger((s) => s.balances)
  const convertRepToGov = useLedger((s) => s.convertRepToGov)

  const [personaId, setPersonaId] = useState(
    () => personas.find((p) => p.id === 'p_carla')?.id ?? personas[0]?.id ?? '',
  )
  const [repInput, setRepInput] = useState('16')

  const rep = Number(repInput)
  const validRep = Number.isFinite(rep) && rep > 0
  const bal = balancesOf({ balances } as Parameters<typeof balancesOf>[0], personaId)
  const repAvailable = bal.REP_C
  const govPreview = validRep ? Math.floor(Math.sqrt(rep)) : 0
  const overspend = validRep && rep > repAvailable
  const canConvert = personaId !== '' && validRep && govPreview > 0 && !overspend

  const fieldCls =
    'w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100'

  // A little scale to show the diminishing returns (16→4, 64→8, 100→10).
  const scale = useMemo(
    () =>
      [4, 16, 64, 100, 256].map((r) => ({ rep: r, gov: Math.floor(Math.sqrt(r)) })),
    [],
  )

  const doConvert = () => {
    if (!canConvert) return
    convertRepToGov(personaId, rep)
  }

  return (
    <div className="st-card p-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">
            Persona
          </span>
          <select
            className={fieldCls}
            value={personaId}
            onChange={(e) => setPersonaId(e.target.value)}
          >
            {personas.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} · {p.role}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">
            REP-C to spend
          </span>
          <input
            type="number"
            min={0}
            step="any"
            className={fieldCls}
            value={repInput}
            onChange={(e) => setRepInput(e.target.value)}
          />
        </label>
      </div>

      {/* Live preview */}
      <div className="mt-4 flex flex-wrap items-center gap-3 rounded-2xl border border-gov/20 bg-gov/[0.05] px-4 py-3">
        <div className="flex items-center gap-2 text-sm">
          <span className="font-semibold text-slate-500">spend</span>
          <TokenChip token="REP_C" amount={validRep ? rep : 0} />
          <ArrowRight size={16} className="text-gov" />
          <span className="font-semibold text-slate-500">gain</span>
          <TokenChip token="GOV" amount={govPreview} />
        </div>
        <span className="ml-auto text-xs text-slate-500">
          GOV = ⌊√REP⌋ — quadratic, so buying influence gets steeply harder.
        </span>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-slate-500">
        <span>REP-C available:</span>
        <TokenChip token="REP_C" amount={repAvailable} />
        {overspend && (
          <span className="font-medium text-problem">
            Not enough REP-C — {repAvailable.toLocaleString()} available.
          </span>
        )}
      </div>

      <Button className="mt-4" onClick={doConvert} disabled={!canConvert}>
        <TrendingUp size={15} />
        Convert {validRep ? rep.toLocaleString() : ''} REP-C → +{govPreview} GOV
      </Button>

      {/* Diminishing-returns scale */}
      <div className="mt-5">
        <div className="mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
          Anti-capture scale
        </div>
        <div className="flex flex-wrap gap-2">
          {scale.map((s) => (
            <span
              key={s.rep}
              className={cn(
                'inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2 py-1 text-[11px] tabular-nums text-slate-600',
              )}
            >
              <span className="font-semibold text-repc">{s.rep}</span>
              <ArrowRight size={11} className="text-slate-400" />
              <span className="font-semibold text-gov">{s.gov}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
