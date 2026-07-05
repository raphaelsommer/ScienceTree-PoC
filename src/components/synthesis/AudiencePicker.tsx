import { Lock } from 'lucide-react'
import { cn } from '@/lib/cn'
import { AUDIENCES, type AudienceKey } from './audiences'

/**
 * Audience selector. Free (open-access) templates are always usable; premium
 * templates carry a "premium (PAY)" badge and a subtle lock affordance — the
 * optional revenue surface. Selecting still composes a full preview (the free
 * view is never gated); the lock is purely a branding/monetisation signal.
 */
export function AudiencePicker({
  value,
  onChange,
}: {
  value: AudienceKey
  onChange: (key: AudienceKey) => void
}) {
  return (
    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 xl:grid-cols-3">
      {AUDIENCES.map((a) => {
        const Icon = a.icon
        const active = a.key === value
        const premium = a.tier === 'premium'
        return (
          <button
            key={a.key}
            onClick={() => onChange(a.key)}
            aria-pressed={active}
            className={cn(
              'relative flex flex-col rounded-2xl border bg-white p-3.5 text-left shadow-card transition-all',
              'hover:-translate-y-0.5 hover:shadow-pop focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400',
              active ? 'border-brand-400 ring-1 ring-brand-300' : 'border-slate-200/80',
            )}
          >
            <div className="flex items-start justify-between gap-2">
              <span
                className={cn(
                  'grid h-9 w-9 place-items-center rounded-xl',
                  active ? 'bg-brand-500 text-white' : 'bg-brand-50 text-brand-600',
                )}
              >
                <Icon size={18} />
              </span>
              {premium ? (
                <span
                  className="st-chip bg-requirement/10 text-requirement"
                  title="Optional branded deliverable — the free views stay open."
                >
                  <Lock size={11} />
                  premium (PAY)
                </span>
              ) : (
                <span className="st-chip bg-tech/10 text-tech" title="Open access — never gated.">
                  free
                </span>
              )}
            </div>
            <div className="mt-2.5 text-sm font-semibold text-slate-900">{a.label}</div>
            <p className="mt-0.5 text-xs leading-relaxed text-slate-500">{a.blurb}</p>
          </button>
        )
      })}
    </div>
  )
}
