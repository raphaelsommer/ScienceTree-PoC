import { LandingSection, Reveal } from './Reveal'
import { PROBLEMS } from './content'

export function Problems() {
  return (
    <LandingSection
      id="problems"
      eyebrow="The fairness problems"
      title="Six ways the record is unfair today"
      intro="Each of these is a symptom of the same cause: a central intermediary that owns the scientific record and captures the value that flows through it."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PROBLEMS.map((p, i) => {
          const Icon = p.icon
          return (
            <Reveal key={p.id} delay={i * 0.05} className="h-full">
              <article className="group h-full rounded-2xl border border-problem/15 bg-problem-soft/40 p-5 transition-shadow hover:shadow-pop">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-problem/10 text-problem">
                    <Icon size={20} />
                  </span>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wide text-problem">
                      {p.id}
                    </span>
                    <h3 className="text-[15px] font-bold leading-tight text-slate-900">
                      {p.title}
                    </h3>
                  </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{p.body}</p>
                <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t border-problem/10 pt-3">
                  <span className="text-[11px] font-medium uppercase tracking-wide text-slate-400">
                    Motivates
                  </span>
                  {p.fixes.map((r) => (
                    <span
                      key={r}
                      className="st-chip bg-requirement/10 text-requirement ring-1 ring-inset ring-requirement/20"
                    >
                      {r}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          )
        })}
      </div>
    </LandingSection>
  )
}
