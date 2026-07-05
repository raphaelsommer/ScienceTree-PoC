import { ArrowRight } from 'lucide-react'
import { LandingSection, Reveal } from './Reveal'
import { REQUIREMENTS } from './content'

export function Requirements() {
  return (
    <LandingSection
      id="requirements"
      eyebrow="What a fair record must satisfy"
      title="Eight requirements the design has to meet"
      intro="The problems above translate directly into requirements. Everything ScienceTree does is a consequence of holding all eight at once."
    >
      <div className="grid gap-3 sm:grid-cols-2">
        {REQUIREMENTS.map((r, i) => {
          const Icon = r.icon
          return (
            <Reveal key={r.id} delay={i * 0.04}>
              <div className="flex items-center gap-3 rounded-xl border border-requirement/15 bg-requirement-soft/40 px-4 py-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-requirement/10 text-requirement">
                  <Icon size={18} />
                </span>
                <div className="min-w-0">
                  <span className="text-xs font-bold uppercase tracking-wide text-requirement">
                    {r.id}
                  </span>
                  <p className="text-sm font-medium leading-tight text-slate-800">{r.title}</p>
                </div>
              </div>
            </Reveal>
          )
        })}
      </div>

      <Reveal delay={0.1}>
        <div className="mt-6 flex items-center justify-center gap-2 text-sm text-slate-500">
          <span className="st-chip bg-problem/10 text-problem">Problems P1–P6</span>
          <ArrowRight size={16} className="text-slate-400" />
          <span className="st-chip bg-requirement/10 text-requirement">Requirements R1–R8</span>
          <ArrowRight size={16} className="text-slate-400" />
          <span className="st-chip bg-brand-100 text-brand-700">The architecture below</span>
        </div>
      </Reveal>
    </LandingSection>
  )
}
