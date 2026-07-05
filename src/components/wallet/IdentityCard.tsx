import { Building2, Globe, KeyRound, ShieldCheck } from 'lucide-react'
import { Badge, Card } from '@/components/ui'
import { cn } from '@/lib/cn'
import type { MembershipTier, Persona } from '@/types'

/** Identity card — who the current persona is + their means-based membership tier. */
export function IdentityCard({
  persona,
  tier,
}: {
  persona: Persona
  tier?: MembershipTier
}) {
  return (
    <Card className="flex flex-col gap-5">
      <div className="flex items-start gap-4">
        <span
          className={cn(
            'grid h-16 w-16 shrink-0 place-items-center rounded-2xl text-xl font-bold text-white shadow-sm',
            persona.accent,
          )}
        >
          {persona.initials}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-xl font-bold text-slate-900">{persona.name}</h3>
            <Badge color="brand" className="capitalize">
              {persona.role}
            </Badge>
          </div>
          {persona.bio && (
            <p className="mt-1.5 text-sm leading-snug text-slate-600">{persona.bio}</p>
          )}
        </div>
      </div>

      <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Field icon={<KeyRound size={15} />} label="ORCID">
          <a
            href={`https://orcid.org/${persona.orcid}`}
            target="_blank"
            rel="noreferrer"
            className="st-mono st-link"
          >
            {persona.orcid}
          </a>
        </Field>
        <Field icon={<Building2 size={15} />} label="Institution">
          {persona.institution}
        </Field>
        <Field icon={<Globe size={15} />} label="Country">
          {persona.country}
        </Field>
        <Field icon={<ShieldCheck size={15} />} label="Membership tier">
          {tier ? (
            <span>
              {tier.label}
              <span className="ml-1 text-slate-400">
                · {tier.feePayPerYear.toLocaleString()} PAY / yr
              </span>
            </span>
          ) : (
            <span className="text-slate-400">—</span>
          )}
        </Field>
      </dl>

      {tier && (
        <p className="rounded-xl bg-brand-50/70 px-3 py-2 text-xs leading-snug text-brand-800">
          {tier.description}
        </p>
      )}

      <p className="border-t border-slate-100 pt-3 text-xs leading-snug text-slate-500">
        You own your <span className="font-semibold text-slate-700">authorship claim + priority</span>;
        the consortium <span className="font-semibold text-slate-700">collectively maintains the ledger</span>.
      </p>
    </Card>
  )
}

function Field({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode
  label: string
  children: React.ReactNode
}) {
  return (
    <div>
      <dt className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wide text-slate-400">
        <span className="text-slate-400">{icon}</span>
        {label}
      </dt>
      <dd className="mt-0.5 text-sm font-medium text-slate-800">{children}</dd>
    </div>
  )
}
