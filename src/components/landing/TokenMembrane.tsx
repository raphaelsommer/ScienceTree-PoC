import { Link } from 'react-router-dom'
import { ArrowRight, ShieldX } from 'lucide-react'
import { TokenChip } from '@/components/ui'
import { TOKEN_META, TOKEN_ORDER } from '@/lib/meta'
import type { TokenType } from '@/types'
import { LandingSection, Reveal } from './Reveal'

export function TokenMembrane() {
  const merit = TOKEN_ORDER.filter((t) => TOKEN_META[t].side === 'merit')
  const money = TOKEN_ORDER.filter((t) => TOKEN_META[t].side === 'money')

  const column = (title: string, subtitle: string, tokens: TokenType[], accent: string) => (
    <div className="flex-1 rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold uppercase tracking-wide text-slate-800">{title}</h3>
        <span className={`h-2.5 w-2.5 rounded-full ${accent}`} />
      </div>
      <p className="mt-1 text-xs text-slate-500">{subtitle}</p>
      <div className="mt-4 space-y-2.5">
        {tokens.map((t) => (
          <div key={t} className="flex items-start gap-3">
            <TokenChip token={t} />
            <p className="text-xs leading-snug text-slate-600">{TOKEN_META[t].description}</p>
          </div>
        ))}
      </div>
    </div>
  )

  return (
    <LandingSection
      id="tokens"
      eyebrow="The token membrane"
      title="Merit and money never touch"
      intro="Five differentiated tokens split what a person has earned from what a person can buy. Reputation is soulbound; only one token is fungible and fiat-connected."
    >
      <div className="flex flex-col items-stretch gap-4 lg:flex-row lg:items-center">
        {column('Merit side', 'Earned, mostly soulbound, never for sale', merit, 'bg-tech')}

        <Reveal className="flex shrink-0 justify-center">
          <div className="flex flex-col items-center gap-2 rounded-2xl border-2 border-dashed border-problem/40 bg-problem-soft/40 px-4 py-5 text-center">
            <ShieldX className="text-problem" size={22} />
            <span className="max-w-[9rem] text-xs font-semibold leading-tight text-problem">
              No amount of PAY ever mints REP or PCC
            </span>
          </div>
        </Reveal>

        {column('Money side', 'Fungible, fiat-connected, funds the commons', money, 'bg-pay')}
      </div>

      <Reveal delay={0.1}>
        <div className="mt-6 flex justify-center">
          <Link
            to="/tokens"
            className="inline-flex items-center gap-2 rounded-xl border border-brand-200 bg-white px-5 py-2.5 text-sm font-semibold text-brand-700 transition-colors hover:bg-brand-50"
          >
            Walk through the full membrane <ArrowRight size={16} />
          </Link>
        </div>
      </Reveal>
    </LandingSection>
  )
}
