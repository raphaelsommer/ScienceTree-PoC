import { ArrowRight, Database, FileText, Fingerprint, Link2 } from 'lucide-react'
import { shortHash } from '@/lib/hash'
import type { Bit, Block, Persona } from '@/types'

const fmtTime = (iso: string) => {
  const d = new Date(iso)
  return isNaN(d.getTime()) ? iso : d.toISOString().replace('T', ' ').slice(0, 16) + 'Z'
}

/** A monospace key/value row for the on-chain panel. */
function KV({ k, v, accent = false }: { k: string; v: React.ReactNode; accent?: boolean }) {
  return (
    <div className="flex items-start justify-between gap-3 border-t border-gov/10 py-1.5 first:border-t-0">
      <span className={accent ? 'text-gov' : 'text-slate-500'}>{k}</span>
      <span className="min-w-0 break-all text-right text-slate-700">{v}</span>
    </div>
  )
}

/**
 * §3a "two stores, one link" explainer.
 * LEFT: off-chain content store (the .md + heavy blobs → availability).
 * RIGHT: on-chain registration block (hash + metadata → provenance, priority, credit).
 */
export function FileVsChain({
  bit,
  block,
  registrant,
  resolvePerson,
}: {
  bit: Bit
  block: Block
  registrant?: Persona
  /** personaId → display name; used to resolve role attributions. */
  resolvePerson: (id: string) => string
}) {
  return (
    <div>
      <div className="grid items-stretch gap-4 lg:grid-cols-[1fr_auto_1fr]">
        {/* LEFT — off-chain content store */}
        <div className="rounded-2xl border border-requirement/40 bg-requirement/[0.05] p-4">
          <div className="mb-3 flex items-center gap-2">
            <div className="grid h-8 w-8 place-items-center rounded-lg bg-requirement/15 text-requirement">
              <Database size={16} />
            </div>
            <div>
              <div className="text-sm font-bold uppercase tracking-wide text-requirement">
                Off-chain content store
              </div>
              <div className="text-xs italic text-slate-500">
                the ScienceBit .md file + heavy blobs · federated across nodes / IPFS
              </div>
            </div>
          </div>

          {/* the .md file */}
          <div className="rounded-xl border border-requirement/30 bg-white p-3 font-mono text-[0.76rem] text-slate-700">
            <div className="mb-2 flex items-center gap-1.5 font-semibold text-slate-800">
              <FileText size={13} className="text-requirement" />
              {bit.id}.md
            </div>
            <div className="space-y-0.5 text-slate-600">
              <div># {bit.title}</div>
              <div className="text-slate-400">author: {registrant?.name ?? bit.registrantId}</div>
              <div className="whitespace-pre-wrap break-words text-slate-500">
                {bit.body.length > 180 ? bit.body.slice(0, 180) + '…' : bit.body}
              </div>
              <div className="pt-1 text-slate-400">+ dataset.csv, transcripts.zip (heavy blobs)</div>
            </div>
          </div>

          {/* the hash of the file */}
          <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-3 font-mono text-[0.76rem]">
            <div className="flex items-center gap-1.5 text-slate-500">
              <Fingerprint size={13} className="text-tech" />
              hash(file) =
            </div>
            <div className="mt-1 break-all font-semibold text-tech">{block.hash}</div>
          </div>

          <p className="mt-3 text-xs italic leading-snug text-requirement/90">
            Replicated on many nodes → available, censorship-resistant (Anna's-Archive-like). But a
            file store cannot prove <em>who</em> registered it first, or that it was never edited.
          </p>
        </div>

        {/* MIDDLE — the link */}
        <div className="flex flex-row items-center justify-center gap-1 lg:flex-col">
          <ArrowRight className="text-problem lg:hidden" size={20} />
          <div className="hidden lg:flex lg:flex-col lg:items-center">
            <Link2 size={18} className="text-problem" />
            <ArrowRight className="text-problem" size={20} />
          </div>
          <span className="text-center text-[0.7rem] font-medium italic text-problem">
            only the hash
            <br className="hidden lg:block" /> + metadata
          </span>
        </div>

        {/* RIGHT — on-chain registration block */}
        <div className="rounded-2xl border border-gov/40 bg-gov/[0.05] p-4">
          <div className="mb-3 flex items-center gap-2">
            <div className="grid h-8 w-8 place-items-center rounded-lg bg-gov/15 text-gov">
              <Link2 size={16} />
            </div>
            <div>
              <div className="text-sm font-bold uppercase tracking-wide text-gov">
                On-chain registration block
              </div>
              <div className="text-xs italic text-slate-500">
                the tamper-evident, ordered claim about the file
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-gov/25 bg-white p-3 font-mono text-[0.76rem]">
            <KV k="bitId" v={bit.id} />
            <KV k="content_hash" v={<span className="text-tech">{shortHash(block.hash)}</span>} />
            <KV
              k="parents"
              v={block.parents.length ? `[${block.parents.join(', ')}]` : '[] (root)'}
            />
            <KV
              k="registrant"
              v={
                <>
                  {registrant?.name ?? block.registrantId}{' '}
                  <span className="text-brand-600">← verified ID</span>
                </>
              }
            />
            <KV
              k="roles"
              accent
              v={block.roles.map((r) => `${resolvePerson(r.person)}:${r.role}`).join(' · ')}
            />
            <KV k="languages" accent v={block.languages.join(' · ')} />
            <KV k="timestamp" v={`${fmtTime(block.timestamp)} (priority)`} />
            <KV k="license" v={bit.license} />
          </div>

          <p className="mt-3 text-xs italic leading-snug text-gov/90">
            Immutable · replicated · consensus-validated. The block does <em>not</em> contain the
            research — it registers <strong>who</strong> claimed <strong>what</strong>,{' '}
            <strong>when</strong>, and on <strong>whose</strong> work it builds.
          </p>
        </div>
      </div>

      {/* takeaway */}
      <div className="mt-4 rounded-xl border border-brand-200 bg-brand-50/60 px-4 py-3 text-sm text-slate-700">
        <strong className="text-brand-700">Takeaway:</strong> a plain file store gives you{' '}
        <strong>availability</strong>; only the ledger gives you{' '}
        <strong>provenance, priority and credit</strong> — the properties a fair scientific record
        is actually about. The two layers are complementary, not alternatives.
      </div>
    </div>
  )
}
