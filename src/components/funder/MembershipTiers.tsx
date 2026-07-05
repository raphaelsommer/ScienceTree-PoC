import { Check, Scale } from 'lucide-react'
import { Badge, Card, SectionHeading } from '@/components/ui'
import { ECON } from '@/lib/meta'
import { cn } from '@/lib/cn'
import { useLedger } from '@/store/ledger'
import type { MembershipTier, Persona } from '@/types'
import { fmtPay } from './util'

const tierColor: Record<string, 'green' | 'amber' | 'red' | 'slate'> = {
  tier_high: 'red',
  tier_mid: 'amber',
  tier_low: 'green',
}

function TierSelect({ persona }: { persona: Persona }) {
  const tiers = useLedger((s) => s.tiers)
  const setMembershipTier = useLedger((s) => s.setMembershipTier)
  return (
    <select
      aria-label={`Membership tier for ${persona.name}`}
      value={persona.membershipTierId}
      onChange={(e) => setMembershipTier(persona.id, e.target.value)}
      className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-sm font-medium text-slate-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
    >
      {tiers.map((t) => (
        <option key={t.id} value={t.id}>
          {t.label}
        </option>
      ))}
    </select>
  )
}

export function MembershipTiers() {
  const tiers = useLedger((s) => s.tiers)
  const personas = useLedger((s) => s.personas)

  // The fairness contrast the professor should notice.
  const amara = personas.find((p) => p.id === 'p_amara')
  const lukas = personas.find((p) => p.id === 'p_lukas')
  const amaraTier = amara && tiers.find((t) => t.id === amara.membershipTierId)
  const lukasTier = lukas && tiers.find((t) => t.id === lukas.membershipTierId)

  return (
    <Card>
      <SectionHeading
        icon={<Scale size={18} />}
        title="Means-based membership"
        subtitle="R6 · Rawls' difference principle — those with the most means pay the most, yet everyone gets the same base capacity."
      />

      {/* The tier menu */}
      <div className="grid gap-3 sm:grid-cols-3">
        {tiers.map((t: MembershipTier) => (
          <div key={t.id} className="rounded-xl border border-slate-200 bg-slate-50/50 p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-semibold text-slate-800">{t.label}</span>
              <Badge color={tierColor[t.id] ?? 'slate'}>{fmtPay(t.feePayPerYear)} PAY/yr</Badge>
            </div>
            <p className="mt-1.5 text-xs leading-snug text-slate-500">{t.description}</p>
            <div className="mt-3 flex items-center gap-1.5 text-xs font-medium text-tech">
              <Check size={13} />
              {ECON.BASE_CAPACITY} PCC base capacity
            </div>
          </div>
        ))}
      </div>

      {/* Per-persona tier + fee, with an editable control */}
      <div className="mt-5 overflow-hidden rounded-xl border border-slate-200">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-4 py-2.5 font-semibold">Member</th>
              <th className="px-4 py-2.5 font-semibold">Tier</th>
              <th className="px-4 py-2.5 text-right font-semibold">Annual fee</th>
              <th className="px-4 py-2.5 text-right font-semibold">Base capacity</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {personas.map((p) => {
              const tier = tiers.find((t) => t.id === p.membershipTierId)
              return (
                <tr key={p.id} className="hover:bg-slate-50/60">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={cn(
                          'grid h-8 w-8 shrink-0 place-items-center rounded-lg text-[11px] font-bold text-white',
                          p.accent,
                        )}
                      >
                        {p.initials}
                      </span>
                      <div className="min-w-0">
                        <div className="truncate font-medium text-slate-800">{p.name}</div>
                        <div className="truncate text-xs text-slate-500">
                          {p.institution} · {p.country}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <TierSelect persona={p} />
                  </td>
                  <td className="px-4 py-3 text-right font-semibold tabular-nums text-slate-800">
                    {tier ? `${fmtPay(tier.feePayPerYear)} PAY` : '—'}
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums text-tech">
                    {ECON.BASE_CAPACITY} PCC
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {/* The explicit fairness point */}
      {amara && lukas && amaraTier && lukasTier && (
        <div className="mt-4 rounded-xl border border-brand-200 bg-brand-50/60 p-4 text-sm leading-relaxed text-slate-700">
          <span className="font-semibold text-brand-800">The fairness point.</span>{' '}
          {amara.institution} ({amara.country}) pays{' '}
          <span className="font-semibold tabular-nums">{fmtPay(amaraTier.feePayPerYear)} PAY</span>{' '}
          while {lukas.institution} ({lukas.country}) pays{' '}
          <span className="font-semibold tabular-nums">{fmtPay(lukasTier.feePayPerYear)} PAY</span> —{' '}
          {lukasTier.feePayPerYear > amaraTier.feePayPerYear ? (
            <>
              a{' '}
              <span className="font-semibold tabular-nums">
                {(lukasTier.feePayPerYear / amaraTier.feePayPerYear).toFixed(1)}×
              </span>{' '}
              difference. Yet both receive the same{' '}
              <span className="font-semibold">{ECON.BASE_CAPACITY} PCC</span> base capacity. Fees track
              means; capacity is equal.
            </>
          ) : (
            <>
              yet both receive the same{' '}
              <span className="font-semibold">{ECON.BASE_CAPACITY} PCC</span> base capacity. Change a
              tier above to see means-based fees adjust while base capacity stays equal.
            </>
          )}
        </div>
      )}
    </Card>
  )
}
