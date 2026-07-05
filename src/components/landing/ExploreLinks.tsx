import { Link } from 'react-router-dom'
import { NAV } from '@/lib/nav'
import { LandingSection, Reveal } from './Reveal'

/** A grid linking to every other view so the professor can dive in anywhere. */
export function ExploreLinks() {
  const items = NAV.filter((n) => n.path !== '/')
  return (
    <LandingSection
      id="explore"
      eyebrow="See it in motion"
      title="Dive into any part of the demo"
      intro="Every claim above is playable. Switch personas in the top bar to see the same ledger through a contributor's, reviewer's, admin's or funder's eyes."
    >
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((n, i) => (
          <Reveal key={n.path} delay={i * 0.04}>
            <Link
              to={n.path}
              className="group flex h-full items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-all hover:border-brand-200 hover:shadow-pop"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-500 group-hover:text-white">
                {n.icon}
              </span>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="text-[15px] font-bold text-slate-900">{n.label}</h3>
                  <span className="text-[10px] font-medium uppercase tracking-wide text-slate-400">
                    {n.group}
                  </span>
                </div>
                <p className="mt-0.5 text-sm leading-snug text-slate-500">{n.hint}</p>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </LandingSection>
  )
}

export function LandingFooter() {
  return (
    <footer className="mt-4 border-t border-slate-200 pt-8">
      <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
        <div className="flex items-center gap-3">
          <img src="/logo-scienctree.png" alt="ScienceTree" className="h-9 w-9 rounded-lg" />
          <div>
            <div className="text-sm font-bold text-slate-800">ScienceTree</div>
            <div className="text-xs text-slate-500">
              A proof-of-concept, not a live blockchain — a faithful browser simulation.
            </div>
          </div>
        </div>
        <div className="flex flex-col items-center gap-2 sm:items-end">
          <img src="/logo-dhbw.png" alt="DHBW Stuttgart" className="h-7 opacity-80" />
          <p className="text-xs text-slate-500">
            DHBW Stuttgart · Faire Wertverteilung in Gemeinschaften (DLT/Token)
          </p>
        </div>
      </div>
    </footer>
  )
}
