import { KeyRound, Lock, ShieldCheck } from 'lucide-react'
import { TokenChip } from '@/components/ui'

/**
 * §5a explainer callout: blind, pseudonymous-but-accountable review, enforced
 * in code. The reviewer proves eligibility and stakes REP-R without revealing
 * identity; on close the escrow contract credits REP-R while the author never
 * learns who reviewed. REP-R lives on a ledger separate from REP-C, so
 * reviewing is visibly creditable work.
 */
export function BlindReviewExplainer() {
  return (
    <div className="animate-fade-up rounded-2xl border border-repr/20 bg-repr/5 p-5">
      <div className="flex items-start gap-3">
        <div className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-repr/10 text-repr">
          <Lock size={18} />
        </div>
        <div className="min-w-0">
          <h3 className="text-sm font-bold text-slate-900">
            Blind review is enforced in code — not by trust
          </h3>
          <p className="mt-1 text-sm leading-relaxed text-slate-600">
            The reviewer proves eligibility and <strong>stakes REP-R</strong> without revealing who
            they are — the author only ever sees a cryptographic commitment. On close, the escrow
            contract credits the reviewer&apos;s <TokenChip token="REP_R" /> while the author never
            learns the reviewer&apos;s identity.
          </p>
          <ul className="mt-3 grid gap-2 sm:grid-cols-3">
            <li className="flex items-start gap-2 rounded-xl bg-white/70 p-2.5 ring-1 ring-inset ring-repr/10">
              <ShieldCheck size={15} className="mt-0.5 shrink-0 text-repr" />
              <span className="text-xs leading-snug text-slate-600">
                <span className="font-semibold text-slate-800">Accountable.</span> The commitment
                binds to a real reviewer, so bad reviews are still traceable.
              </span>
            </li>
            <li className="flex items-start gap-2 rounded-xl bg-white/70 p-2.5 ring-1 ring-inset ring-repr/10">
              <KeyRound size={15} className="mt-0.5 shrink-0 text-repr" />
              <span className="text-xs leading-snug text-slate-600">
                <span className="font-semibold text-slate-800">Pseudonymous.</span> Identity stays
                behind the commitment — the author cannot infer who reviewed.
              </span>
            </li>
            <li className="flex items-start gap-2 rounded-xl bg-white/70 p-2.5 ring-1 ring-inset ring-repr/10">
              <Lock size={15} className="mt-0.5 shrink-0 text-repr" />
              <span className="text-xs leading-snug text-slate-600">
                <span className="font-semibold text-slate-800">Creditable.</span> REP-R sits on a
                separate ledger from REP-C, so reviewing is visibly rewarded work.
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}
