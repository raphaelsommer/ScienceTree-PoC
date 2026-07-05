import { Link } from 'react-router-dom'
import {
  ArrowDown,
  Coins,
  Cpu,
  FileCode2,
  HardDrive,
  Layers,
  type LucideIcon,
} from 'lucide-react'
import { LandingSection, Reveal } from './Reveal'

interface Layer {
  n: number
  name: string
  tag: string
  body: string
  icon: LucideIcon
  /** tailwind classes for the band accent (org/tech alternating). */
  band: string
  accentText: string
  /** optional route this layer maps to. */
  to?: string
  toLabel?: string
}

const LAYERS: Layer[] = [
  {
    n: 5,
    name: 'Application',
    tag: 'What people use',
    body: 'The bit editor, the provenance explorer and audience-specific synthesis views — built on everything below.',
    icon: Layers,
    band: 'bg-org-soft border-org/20',
    accentText: 'text-org',
    to: '/synthesis',
    toLabel: 'Open synthesis',
  },
  {
    n: 4,
    name: 'Tokens',
    tag: 'Merit / money membrane',
    body: 'REP-C, REP-R, GOV, PCC, PAY — five differentiated tokens that keep earned reputation strictly apart from purchasable value.',
    icon: Coins,
    band: 'bg-tech-soft border-tech/20',
    accentText: 'text-tech',
    to: '/tokens',
    toLabel: 'See the membrane',
  },
  {
    n: 3,
    name: 'Smart contracts',
    tag: 'The rules, executed',
    body: 'Bit registry & DAG, contribution-share splitting, review escrow, and the earned storage-quota — coordination without a coordinator.',
    icon: FileCode2,
    band: 'bg-org-soft border-org/20',
    accentText: 'text-org',
    to: '/ledger',
    toLabel: 'Inspect the ledger',
  },
  {
    n: 2,
    name: 'Ledger / consensus',
    tag: 'No owner',
    body: 'A permissioned, replicated append-only ledger validated by BFT / Proof-of-Authority among known nodes. Mining replaces the central institution.',
    icon: Cpu,
    band: 'bg-tech-soft border-tech/20',
    accentText: 'text-tech',
  },
  {
    n: 1,
    name: 'Node / physical',
    tag: 'Funded commons',
    body: 'Consortium-funded shared storage. Heavy blobs live off-chain, content-addressed; only their hash + metadata go on the chain.',
    icon: HardDrive,
    band: 'bg-org-soft border-org/20',
    accentText: 'text-org',
  },
]

export function ArchitectureStack() {
  return (
    <LandingSection
      id="architecture"
      eyebrow="How it is built"
      title="Five layers, and trust moves downward"
      intro="Each layer trusts only the one beneath it. At the very bottom sits no institution — just a replicated ledger no one owns."
    >
      <div className="grid gap-6 lg:grid-cols-[auto,1fr]">
        {/* trust arrow rail (hidden on small screens) */}
        <Reveal className="hidden lg:block">
          <div className="sticky top-24 flex h-full flex-col items-center">
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">
              Trust
            </span>
            <div className="my-3 flex-1 w-px bg-gradient-to-b from-org/30 via-tech/40 to-brand-500" />
            <ArrowDown className="text-brand-500" size={20} />
            <span className="mt-2 max-w-[5rem] text-center text-[11px] leading-tight text-slate-400">
              moves down to the owner-less base
            </span>
          </div>
        </Reveal>

        <div className="space-y-3">
          {LAYERS.map((l, i) => {
            const Icon = l.icon
            return (
              <Reveal key={l.n} delay={i * 0.06}>
                <div
                  className={`flex flex-col gap-3 rounded-2xl border px-5 py-4 sm:flex-row sm:items-center ${l.band}`}
                >
                  <div className="flex items-center gap-3 sm:w-56 sm:shrink-0">
                    <span
                      className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/70 ${l.accentText}`}
                    >
                      <Icon size={20} />
                    </span>
                    <div>
                      <div className="flex items-baseline gap-1.5">
                        <span className={`text-xs font-bold ${l.accentText}`}>L{l.n}</span>
                        <h3 className="text-[15px] font-bold text-slate-900">{l.name}</h3>
                      </div>
                      <span className="text-[11px] font-medium uppercase tracking-wide text-slate-500">
                        {l.tag}
                      </span>
                    </div>
                  </div>
                  <p className="flex-1 text-sm leading-relaxed text-slate-700">{l.body}</p>
                  {l.to && (
                    <Link
                      to={l.to}
                      className={`shrink-0 text-sm font-semibold ${l.accentText} underline-offset-2 hover:underline`}
                    >
                      {l.toLabel} →
                    </Link>
                  )}
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </LandingSection>
  )
}
