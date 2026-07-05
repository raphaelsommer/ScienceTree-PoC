import { useMemo, useState } from 'react'
import { AlertTriangle, Flame, Sparkles } from 'lucide-react'
import { cn } from '@/lib/cn'
import { Button, TokenChip } from '@/components/ui'
import { TOKEN_META, TOKEN_ORDER } from '@/lib/meta'
import { balancesOf, useLedger } from '@/store/ledger'
import type { TokenType } from '@/types'

/**
 * The admin tool: pick a persona + token + amount + reason, then mint or burn.
 * Reinforces the firewall in copy: minting PAY as if it were reputation is flagged.
 */
export function MintBurnConsole() {
  const personas = useLedger((s) => s.personas)
  const balances = useLedger((s) => s.balances)
  const mintToken = useLedger((s) => s.mintToken)
  const burnToken = useLedger((s) => s.burnToken)

  const [personaId, setPersonaId] = useState(
    () => personas.find((p) => p.id === 'p_carla')?.id ?? personas[0]?.id ?? '',
  )
  const [token, setToken] = useState<TokenType>('REP_C')
  const [amount, setAmount] = useState('10')
  const [reason, setReason] = useState('')

  const amt = Number(amount)
  const validAmount = Number.isFinite(amt) && amt > 0
  const m = TOKEN_META[token]
  const currentBal = balancesOf(
    { balances } as Parameters<typeof balancesOf>[0],
    personaId,
  )[token]

  const overBurn = validAmount && amt > currentBal
  const canSubmit = personaId !== '' && validAmount && reason.trim().length > 0

  // Firewall nudge: PAY is the only money token; treating it as "merit" is the
  // exact confusion the membrane forbids. We warn but do not block PAY mints,
  // because PAY *is* legitimately minted (e.g. fiat top-ups) — just never as REP.
  const payWarning = useMemo(() => {
    if (token !== 'PAY') return null
    const r = reason.toLowerCase()
    if (/(rep|reput|merit|publish|pcc|gov|credit|standing)/.test(r)) {
      return 'This reason describes merit. PAY can never stand in for reputation or publishing rights — mint REP-C, REP-R or PCC through earned events instead.'
    }
    return null
  }, [token, reason])

  const doMint = () => {
    if (!canSubmit) return
    mintToken(personaId, token, amt, reason.trim())
    setReason('')
  }
  const doBurn = () => {
    if (!canSubmit) return
    burnToken(personaId, token, amt, reason.trim())
    setReason('')
  }

  const fieldCls =
    'w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100'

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
            Token
          </span>
          <select
            className={fieldCls}
            value={token}
            onChange={(e) => setToken(e.target.value as TokenType)}
          >
            {TOKEN_ORDER.map((t) => (
              <option key={t} value={t}>
                {TOKEN_META[t].short} — {TOKEN_META[t].label}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">
            Amount
          </span>
          <input
            type="number"
            min={0}
            step="any"
            className={fieldCls}
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </label>

        <label className="block">
          <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">
            Reason (logged)
          </span>
          <input
            type="text"
            placeholder="e.g. Manual correction after audit"
            className={fieldCls}
            value={reason}
            onChange={(e) => setReason(e.target.value)}
          />
        </label>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-slate-500">
        <span>Current balance:</span>
        <TokenChip token={token} amount={currentBal} />
        {validAmount && (
          <span className={cn('font-medium', m.color)}>
            → after mint {(+(currentBal + amt).toFixed(2)).toLocaleString()} / after burn{' '}
            {Math.max(0, +(currentBal - amt).toFixed(2)).toLocaleString()}
          </span>
        )}
      </div>

      {payWarning && (
        <div className="mt-3 flex items-start gap-2 rounded-xl border border-problem/25 bg-problem/[0.06] px-3 py-2 text-xs text-problem">
          <AlertTriangle size={15} className="mt-0.5 shrink-0" />
          <span>{payWarning}</span>
        </div>
      )}

      {overBurn && (
        <div className="mt-3 flex items-start gap-2 rounded-xl border border-requirement/30 bg-requirement/[0.08] px-3 py-2 text-xs text-requirement">
          <AlertTriangle size={15} className="mt-0.5 shrink-0" />
          <span>
            Burn exceeds balance — it will be clamped to zero ({currentBal.toLocaleString()}{' '}
            {m.short} available).
          </span>
        </div>
      )}

      <div className="mt-4 flex flex-wrap gap-2">
        <Button onClick={doMint} disabled={!canSubmit}>
          <Sparkles size={15} />
          Mint {validAmount ? amt.toLocaleString() : ''} {m.short}
        </Button>
        <Button variant="danger" onClick={doBurn} disabled={!canSubmit}>
          <Flame size={15} />
          Burn {validAmount ? amt.toLocaleString() : ''} {m.short}
        </Button>
      </div>
    </div>
  )
}
