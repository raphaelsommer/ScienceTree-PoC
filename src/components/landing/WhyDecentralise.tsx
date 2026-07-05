import { ArrowDown } from 'lucide-react'
import { Reveal } from './Reveal'

const STEPS = [
  {
    kind: 'premise',
    text: 'The fairness problems are caused by a value-capturing central intermediary.',
  },
  {
    kind: 'premise',
    text: 'Any architecture that keeps a central owner of the record keeps the cause.',
  },
  {
    kind: 'premise',
    text: 'Therefore the record must be maintained without an owner.',
  },
  {
    kind: 'conclusion',
    text: 'A replicated, consensus-validated ledger is the minimal technology that achieves this.',
  },
] as const

export function WhyDecentralise() {
  return (
    <section id="why" className="scroll-mt-24">
      <Reveal>
        <div className="overflow-hidden rounded-3xl border border-brand-200/60 bg-gradient-to-br from-brand-950 to-brand-800 px-6 py-12 text-white sm:px-10 sm:py-14">
          <div className="mx-auto max-w-2xl text-center">
            <span className="st-chip bg-white/10 text-brand-100 ring-1 ring-inset ring-white/15">
              Why decentralise at all?
            </span>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
              Decentralisation is not a feature. It is the only design consistent with removing the
              intermediary.
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-brand-100/90">
              We do not assume a blockchain — we derive it. The argument is a short syllogism the
              professor can read top to bottom.
            </p>
          </div>

          <ol className="mx-auto mt-9 max-w-xl space-y-3">
            {STEPS.map((s, i) => (
              <Reveal key={i} delay={i * 0.08} as="li">
                <div className="flex flex-col items-center">
                  <div
                    className={
                      s.kind === 'conclusion'
                        ? 'w-full rounded-2xl border border-tech/40 bg-tech/25 px-5 py-4 text-center text-[15px] font-semibold ring-1 ring-inset ring-tech/30'
                        : 'w-full rounded-2xl border border-white/10 bg-white/5 px-5 py-3.5 text-center text-[15px]'
                    }
                  >
                    {s.kind === 'conclusion' && (
                      <span className="mb-1 block text-xs font-bold uppercase tracking-wide text-tech/90">
                        ∴ Therefore
                      </span>
                    )}
                    {s.text}
                  </div>
                  {i < STEPS.length - 1 && (
                    <ArrowDown className="my-1.5 text-brand-300/70" size={18} />
                  )}
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </Reveal>
    </section>
  )
}
