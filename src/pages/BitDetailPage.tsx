import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  Blocks,
  FileText,
  Fingerprint,
  GitFork,
  IdCard,
  Languages as LanguagesIcon,
  PieChart,
  ScrollText,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react'
import {
  Badge,
  Button,
  Card,
  EmptyState,
  ProgressBar,
  SectionHeading,
} from '@/components/ui'
import { OnChainBlock } from '@/components/bit/OnChainBlock'
import { PersonaAvatar } from '@/components/bit/PersonaAvatar'
import { BIT_TYPE_META } from '@/lib/meta'
import { contentHash, shortHash } from '@/lib/hash'
import { cn } from '@/lib/cn'
import { bitById, useLedger } from '@/store/ledger'
import type { BitStatus } from '@/types'

// ---------------------------------------------------------------------------
// Small helpers
// ---------------------------------------------------------------------------
const STATUS_META: Record<BitStatus, { label: string; color: Parameters<typeof Badge>[0]['color'] }> = {
  draft: { label: 'Draft', color: 'slate' },
  registered: { label: 'Registered', color: 'brand' },
  under_review: { label: 'Under review', color: 'amber' },
  accepted: { label: 'Accepted', color: 'green' },
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleString('en-GB', {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'UTC',
  })
}

const LANG_LABEL: Record<string, string> = { en: 'English', sw: 'Swahili', de: 'German', fr: 'French' }
const langLabel = (code: string) => LANG_LABEL[code] ?? code.toUpperCase()

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------
export default function BitDetailPage() {
  const { id } = useParams()
  const bit = useLedger((s) => bitById(s, id ?? ''))
  const bits = useLedger((s) => s.bits)
  const blocks = useLedger((s) => s.blocks)
  const personas = useLedger((s) => s.personas)

  // Resolve a person reference (may be a persona id or a free-text name).
  const persona = (pid: string) => personas.find((p) => p.id === pid)
  const personName = (pid: string) => persona(pid)?.name ?? pid

  if (!bit) {
    return (
      <div className="animate-fade-up">
        <SectionHeading title="ScienceBit" subtitle="A single unit's birth certificate." />
        <EmptyState
          icon={<FileText size={28} />}
          title={id ? `No ScienceBit “${id}” found` : 'No ScienceBit selected'}
          hint="This id doesn't exist in the ledger. It may have been reset, or the link is stale."
          action={
            <Link to="/provenance">
              <Button variant="secondary">
                <ArrowLeft size={16} /> Back to the provenance graph
              </Button>
            </Link>
          }
        />
      </div>
    )
  }

  const typeMeta = BIT_TYPE_META[bit.type]
  const statusMeta = STATUS_META[bit.status]
  const registrant = persona(bit.registrantId)
  const block = blocks.find((b) => b.bitId === bit.id)

  // Integrity: recompute the content hash and compare to what was written on-chain.
  const currentHash = contentHash(`${bit.id}|${bit.body}|${bit.registrantId}|${bit.createdAt}`)
  const hashMatches = !!bit.registeredHash && currentHash === bit.registeredHash
  const integrityBroken = bit.tampered || (bit.registeredHash ? !hashMatches : false)

  // Provenance: parents (antecedents) and children (bits reusing this one).
  const parentBits = bit.parents
    .map((pid) => bits.find((b) => b.id === pid))
    .filter((b): b is NonNullable<typeof b> => !!b)
  const reusedBy = bits.filter((b) => b.parents.includes(bit.id))

  return (
    <div className="animate-fade-up space-y-6">
      <Link to="/provenance" className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-700">
        <ArrowLeft size={15} /> Provenance graph
      </Link>

      {/* 1. HEADER --------------------------------------------------------- */}
      <Card className="p-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className={cn('st-chip font-semibold', typeMeta.bg, typeMeta.color)}>{typeMeta.label}</span>
          <Badge color={statusMeta.color}>{statusMeta.label}</Badge>
          <span className="st-chip bg-slate-100 text-slate-600">
            <ScrollText size={13} /> {bit.license}
          </span>
          {bit.languages.map((code) => (
            <span key={code} className="st-chip bg-slate-100 text-slate-600" title={langLabel(code)}>
              <LanguagesIcon size={13} /> {langLabel(code)}
            </span>
          ))}
        </div>
        <h1 className="mt-3 text-2xl font-bold leading-snug text-slate-900">{bit.title}</h1>
        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-500">
          <span className="st-mono text-slate-400">{bit.id}</span>
          <span>Registered {formatDate(bit.createdAt)} UTC</span>
          {bit.sourcePaper && <span className="text-slate-400">Source: {bit.sourcePaper}</span>}
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* LEFT COLUMN (main) -------------------------------------------- */}
        <div className="space-y-6 lg:col-span-2">
          {/* 3. BODY ---------------------------------------------------- */}
          <Card>
            <SectionHeading title="Content" icon={<FileText size={18} />} subtitle="The claim this ScienceBit registers." />
            <p className="whitespace-pre-line text-[15px] leading-relaxed text-slate-700">{bit.body}</p>
          </Card>

          {/* 4. ON-CHAIN BLOCK ----------------------------------------- */}
          <Card>
            <SectionHeading
              title="On-chain record"
              icon={<Blocks size={18} />}
              subtitle="The immutable block written when this bit was registered."
              actions={
                <Link to="/ledger">
                  <Button variant="ghost" size="sm">
                    View ledger
                  </Button>
                </Link>
              }
            />
            {block ? (
              <OnChainBlock block={block} registrantName={personName(block.registrantId)} />
            ) : (
              <EmptyState
                icon={<Blocks size={26} />}
                title="Not yet on-chain"
                hint="This bit is still under review — it gets a block (and a priority timestamp) the moment its review is accepted."
              />
            )}
          </Card>

          {/* 7. TYPED ROLES (P5/R7) ------------------------------------ */}
          <Card>
            <SectionHeading
              title="Who did which part"
              icon={<Users size={18} />}
              subtitle="Typed person → role attribution (P5 / R7): micro-contributions are visible, not hidden behind one author block."
            />
            <div className="overflow-hidden rounded-xl border border-slate-200">
              <table className="w-full text-sm">
                <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-4 py-2 font-medium">Person</th>
                    <th className="px-4 py-2 font-medium">Role</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {bit.roles.map((r, i) => {
                    const p = persona(r.person)
                    return (
                      <tr key={`${r.person}-${r.role}-${i}`} className="hover:bg-slate-50/60">
                        <td className="px-4 py-2.5">
                          <div className="flex items-center gap-2.5">
                            {p ? (
                              <PersonaAvatar accent={p.accent} initials={p.initials} size="sm" />
                            ) : (
                              <PersonaAvatar initials={r.person.slice(0, 2).toUpperCase()} size="sm" />
                            )}
                            <span className="font-medium text-slate-800">{p?.name ?? r.person}</span>
                          </div>
                        </td>
                        <td className="px-4 py-2.5">
                          <Badge color="slate">{r.role}</Badge>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </Card>

          {/* 8. CREDIT SPLIT (DP-3) ------------------------------------ */}
          <Card>
            <SectionHeading
              title="Credit split"
              icon={<PieChart size={18} />}
              subtitle="DP-3: credit and any PAY payout are distributed by proportional input share — not by author order."
            />
            <div className="space-y-4">
              {bit.splits.map((s) => {
                const p = persona(s.personaId)
                const pct = Math.round(s.share * 100)
                return (
                  <div key={s.personaId}>
                    <div className="mb-1.5 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        {p ? (
                          <PersonaAvatar accent={p.accent} initials={p.initials} size="sm" />
                        ) : (
                          <PersonaAvatar initials={s.personaId.slice(0, 2).toUpperCase()} size="sm" />
                        )}
                        <span className="text-sm font-medium text-slate-800">{p?.name ?? s.personaId}</span>
                      </div>
                      <span className="st-mono text-sm font-semibold tabular-nums text-slate-700">{pct}%</span>
                    </div>
                    <ProgressBar value={s.share * 100} barClass="bg-pay" />
                  </div>
                )
              })}
            </div>
          </Card>
        </div>

        {/* RIGHT COLUMN (sidebar) ---------------------------------------- */}
        <div className="space-y-6">
          {/* 2. REGISTRANT / AUTHORSHIP --------------------------------- */}
          <Card>
            <SectionHeading title="Registrant" icon={<IdCard size={18} />} />
            {registrant ? (
              <div className="flex items-start gap-3">
                <PersonaAvatar accent={registrant.accent} initials={registrant.initials} size="lg" />
                <div className="min-w-0">
                  <div className="font-bold text-slate-900">{registrant.name}</div>
                  <div className="text-sm text-slate-600">{registrant.institution}</div>
                  <div className="text-sm text-slate-500">{registrant.country}</div>
                  <div className="mt-1 st-mono text-xs text-slate-400">ORCID {registrant.orcid}</div>
                </div>
              </div>
            ) : (
              <div className="flex items-start gap-3">
                <PersonaAvatar initials={bit.registrantId.slice(0, 2).toUpperCase()} size="lg" />
                <div className="text-sm text-slate-600">
                  Unknown registrant <span className="st-mono text-xs text-slate-400">{bit.registrantId}</span>
                </div>
              </div>
            )}
            <div className="mt-4 rounded-xl bg-brand-50 p-3 text-sm text-brand-800">
              <Sparkles size={15} className="mb-1 inline text-brand-600" />{' '}
              You own the <strong>authorship claim</strong> and a <strong>priority timestamp</strong> — the record proves
              you registered this first, and no one can quietly overwrite it.
            </div>
          </Card>

          {/* 5. INTEGRITY ---------------------------------------------- */}
          <Card>
            <SectionHeading title="Integrity" icon={<Fingerprint size={18} />} />
            {integrityBroken ? (
              <div className="rounded-xl border border-problem/30 bg-problem/10 p-4">
                <div className="flex items-center gap-2 font-semibold text-problem">
                  <ShieldAlert size={18} /> INTEGRITY BROKEN
                </div>
                <p className="mt-1 text-sm text-problem/90">
                  Content changed since registration — the recomputed hash no longer matches the one written on-chain.
                </p>
                <HashCompare current={currentHash} registered={bit.registeredHash} broken />
              </div>
            ) : bit.registeredHash ? (
              <div className="rounded-xl border border-tech/30 bg-tech/10 p-4">
                <div className="flex items-center gap-2 font-semibold text-tech">
                  <ShieldCheck size={18} /> Verified
                </div>
                <p className="mt-1 text-sm text-tech/90">
                  The recomputed content hash matches the value written on-chain — this bit is unchanged since
                  registration.
                </p>
                <HashCompare current={currentHash} registered={bit.registeredHash} />
              </div>
            ) : (
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
                No on-chain hash yet — integrity is verifiable once this bit is registered on the ledger.
              </div>
            )}
            <p className="mt-3 text-xs text-slate-500">
              Tampering is demonstrated live on the{' '}
              <Link to="/ledger" className="st-link">
                ledger view
              </Link>
              .
            </p>
          </Card>

          {/* 6. PROVENANCE --------------------------------------------- */}
          <Card>
            <SectionHeading title="Provenance" icon={<GitFork size={18} />} subtitle="How this bit sits in the derivation DAG." />

            <div className="mb-4 flex items-center gap-2 rounded-xl bg-repc/10 px-3 py-2 text-sm text-repc">
              <strong className="text-lg tabular-nums">{bit.reuseCount}</strong>
              <span>downstream reuse{bit.reuseCount === 1 ? '' : 's'} — each one compounds this bit's REP-C.</span>
            </div>

            <div className="mb-4">
              <div className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-slate-400">Builds on (parents)</div>
              {parentBits.length ? (
                <ul className="space-y-1.5">
                  {parentBits.map((p) => (
                    <li key={p.id}>
                      <Link
                        to={`/bit/${p.id}`}
                        className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm hover:border-brand-300 hover:bg-brand-50/50"
                      >
                        <span className={cn('st-chip shrink-0 text-[0.7rem]', BIT_TYPE_META[p.type].bg, BIT_TYPE_META[p.type].color)}>
                          {BIT_TYPE_META[p.type].label}
                        </span>
                        <span className="truncate text-slate-700">{p.title}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-slate-500">No antecedents — this is a root of the graph.</p>
              )}
            </div>

            <div>
              <div className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-slate-400">Reused by</div>
              {reusedBy.length ? (
                <ul className="space-y-1.5">
                  {reusedBy.map((c) => (
                    <li key={c.id}>
                      <Link
                        to={`/bit/${c.id}`}
                        className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm hover:border-brand-300 hover:bg-brand-50/50"
                      >
                        <span className={cn('st-chip shrink-0 text-[0.7rem]', BIT_TYPE_META[c.type].bg, BIT_TYPE_META[c.type].color)}>
                          {BIT_TYPE_META[c.type].label}
                        </span>
                        <span className="truncate text-slate-700">{c.title}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-slate-500">Not yet reused by any later bit.</p>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Sub-components local to this page
// ---------------------------------------------------------------------------

/** Show the recomputed vs. on-chain hash, short form with full value on hover. */
function HashCompare({
  current,
  registered,
  broken = false,
}: {
  current: string
  registered?: string
  broken?: boolean
}) {
  return (
    <div className="mt-3 space-y-1.5 st-mono text-xs">
      <div className="flex items-center justify-between gap-2">
        <span className="text-slate-500">on-chain</span>
        <span className="tabular-nums text-slate-700" title={registered}>
          {registered ? shortHash(registered) : '—'}
        </span>
      </div>
      <div className="flex items-center justify-between gap-2">
        <span className="text-slate-500">recomputed</span>
        <span className={cn('tabular-nums', broken ? 'text-problem' : 'text-tech')} title={current}>
          {shortHash(current)}
        </span>
      </div>
    </div>
  )
}
