import { Link } from 'react-router-dom'
import { Lock, Sparkles } from 'lucide-react'
import { cn } from '@/lib/cn'
import { Badge } from '@/components/ui'
import type { Audience } from './audiences'
import type { Composed, ComposedSection } from './compose'

function SectionRefs({ refs }: { refs?: string[] }) {
  if (!refs || refs.length === 0) return null
  const unique = Array.from(new Set(refs))
  return (
    <div className="mt-2 flex flex-wrap items-center gap-1.5">
      <span className="text-[11px] font-medium uppercase tracking-wide text-slate-400">from</span>
      {unique.map((id) => (
        <Link
          key={id}
          to={`/bit/${id}`}
          className="st-chip bg-slate-100 text-slate-600 hover:bg-slate-200"
        >
          {id}
        </Link>
      ))}
    </div>
  )
}

function Section({ section }: { section: ComposedSection }) {
  return (
    <div className="border-t border-slate-100 pt-4 first:border-0 first:pt-0">
      <h4 className="text-sm font-bold text-slate-800">{section.heading}</h4>

      {section.stats && (
        <div className="mt-2 grid grid-cols-3 gap-2">
          {section.stats.map((s) => (
            <div key={s.label} className="rounded-xl bg-slate-50 px-3 py-2">
              <div className="text-lg font-bold tabular-nums text-slate-900">{s.value}</div>
              <div className="text-[11px] leading-tight text-slate-500">{s.label}</div>
            </div>
          ))}
        </div>
      )}

      {section.body && (
        <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-slate-600">
          {section.body}
        </p>
      )}

      {section.items && (
        <ul className="mt-2 space-y-1.5">
          {section.items.map((it, i) => (
            <li key={i} className="flex gap-2 text-sm leading-relaxed text-slate-600">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-300" />
              <span>{it}</span>
            </li>
          ))}
        </ul>
      )}

      {section.credits && (
        <div className="mt-2 space-y-1.5">
          {section.credits.map((c, i) => (
            <div
              key={i}
              className="flex items-center justify-between gap-3 rounded-xl bg-slate-50 px-3 py-2"
            >
              <div className="min-w-0">
                <div className="truncate text-sm font-medium text-slate-800">{c.name}</div>
                <div className="truncate text-[11px] text-slate-500">{c.bitTitle}</div>
              </div>
              <span className="st-chip shrink-0 bg-pay/10 text-pay">
                {Math.round(c.share * 100)}%
              </span>
            </div>
          ))}
        </div>
      )}

      <SectionRefs refs={section.refs} />
    </div>
  )
}

/**
 * Renders a composed audience view. For premium templates a subtle "branded /
 * PAY" ribbon is shown, but the full composition is still rendered — the free
 * result is never withheld; the lock only signals the optional revenue surface.
 */
export function ComposedView({
  audience,
  composed,
}: {
  audience: Audience
  composed: Composed
}) {
  const premium = audience.tier === 'premium'
  const Icon = audience.icon
  return (
    <div
      className={cn(
        'st-card overflow-hidden p-0',
        premium && 'ring-1 ring-requirement/30',
      )}
    >
      <div
        className={cn(
          'flex flex-wrap items-center justify-between gap-2 border-b px-5 py-3',
          premium ? 'border-requirement/20 bg-requirement/5' : 'border-slate-100 bg-brand-50/40',
        )}
      >
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-800">
          <Icon size={16} className={premium ? 'text-requirement' : 'text-brand-600'} />
          {audience.label} view
          <Badge color="slate" className="font-normal">
            {audience.tone}
          </Badge>
        </div>
        {premium ? (
          <span className="st-chip bg-requirement/10 text-requirement">
            <Lock size={11} /> premium (PAY)
          </span>
        ) : (
          <span className="st-chip bg-tech/10 text-tech">
            <Sparkles size={11} /> free · open access
          </span>
        )}
      </div>

      <article className="space-y-4 p-5">
        <header>
          <h3 className="text-xl font-bold leading-snug text-slate-900">{composed.title}</h3>
          <p className="mt-1 text-sm text-slate-500">{composed.standfirst}</p>
        </header>
        {composed.sections.map((s, i) => (
          <Section key={i} section={s} />
        ))}
        <p className="border-t border-slate-100 pt-3 text-[11px] leading-relaxed text-slate-400">
          {audience.accessNote}
        </p>
      </article>
    </div>
  )
}
