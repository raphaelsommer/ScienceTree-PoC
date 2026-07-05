import { useMemo, useState } from 'react'
import { Blocks, Boxes, FlaskConical, ShieldCheck } from 'lucide-react'
import { SectionHeading, Stat } from '@/components/ui'
import { cn } from '@/lib/cn'
import { bitById, personaById, useLedger } from '@/store/ledger'
import { BlockCard, ChainLink, GenesisMarker } from '@/components/ledger/BlockCard'
import { FileVsChain } from '@/components/ledger/FileVsChain'
import { TamperDemo } from '@/components/ledger/TamperDemo'
import type { LedgerState } from '@/store/ledger'

export default function LedgerPage() {
  const blocks = useLedger((s) => s.blocks)
  const bits = useLedger((s) => s.bits)
  const tamperWithBit = useLedger((s) => s.tamperWithBit)
  // Read the whole store once so the selector helpers can resolve ids reactively.
  const state = useLedger((s) => s)

  // The bit demoed in the tamper section — default to the flagship multi-author result (b5).
  const [demoBitId, setDemoBitId] = useState('b5')

  const orderedBlocks = useMemo(
    () => [...blocks].sort((a, b) => a.index - b.index),
    [blocks],
  )

  // Resolve a role/registrant person string to a persona name; roles may reference several
  // personas (not just the block's registrant), and some are free-text names, so fall back to raw.
  const resolvePerson = (id: string) => personaById(state, id)?.name ?? id

  const resolve = (s: LedgerState, block: (typeof blocks)[number]) => {
    const bit = bitById(s, block.bitId)
    const registrant = personaById(s, block.registrantId)
    return { bit, registrant }
  }

  // Pick a block whose bit exists for the file-vs-chain explainer (the interview guide b4 shows
  // heavy blobs + multilingual metadata nicely; fall back to the first on-chain block).
  const explainerBlock =
    orderedBlocks.find((b) => b.bitId === 'b4') ?? orderedBlocks[0]
  const explainerBit = explainerBlock ? bitById(state, explainerBlock.bitId) : undefined

  // Candidate blocks/bits for the tamper demo (any on-chain bit still resolvable).
  const demoBlock =
    orderedBlocks.find((b) => b.bitId === demoBitId) ??
    orderedBlocks.find((b) => bitById(state, b.bitId))
  const demoBit = demoBlock ? bitById(state, demoBlock.bitId) : undefined

  const tamperedCount = bits.filter((b) => b.tampered).length

  return (
    <div className="animate-fade-up space-y-8">
      <SectionHeading
        title="Ledger"
        subtitle="Blocks, hashes, and a live tamper-evidence demo."
        icon={<Blocks size={18} />}
      />

      {/* at-a-glance */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Stat
          label="Blocks on chain"
          value={orderedBlocks.length}
          hint="append-only, one per registered bit"
          icon={<Boxes size={16} />}
        />
        <Stat
          label="Registered bits"
          value={bits.filter((b) => b.status !== 'under_review' && b.status !== 'draft').length}
          hint="notarised birth certificates"
          icon={<FlaskConical size={16} />}
        />
        <Stat
          label="Integrity"
          value={
            <span className={tamperedCount ? 'text-problem' : 'text-tech'}>
              {tamperedCount ? `${tamperedCount} tampered` : 'all intact'}
            </span>
          }
          hint={tamperedCount ? 'reset restores the chain' : 'every hash matches its block'}
          icon={<ShieldCheck size={16} />}
        />
      </div>

      {/* ── Tamper-evidence demo (the money shot) ─────────────────────────── */}
      <section>
        <SectionHeading
          title="Tamper-evidence"
          subtitle="Edit a registered bit's off-chain content and watch its hash stop matching the block."
        />
        <div className="mb-3 flex flex-wrap items-center gap-2 text-sm">
          <span className="text-slate-500">Registered bit:</span>
          <div className="flex flex-wrap gap-1.5">
            {orderedBlocks
              .filter((b) => bitById(state, b.bitId))
              .map((b) => (
                <button
                  key={b.bitId}
                  onClick={() => setDemoBitId(b.bitId)}
                  className={cn(
                    'rounded-lg border px-2 py-1 font-mono text-[0.76rem] transition-colors',
                    b.bitId === demoBlock?.bitId
                      ? 'border-brand-300 bg-brand-50 text-brand-700'
                      : 'border-slate-200 bg-white text-slate-500 hover:bg-slate-50',
                    bitById(state, b.bitId)?.tampered && 'ring-1 ring-problem/40',
                  )}
                >
                  {b.bitId}
                </button>
              ))}
          </div>
        </div>
        {demoBit && demoBlock ? (
          <TamperDemo bit={demoBit} block={demoBlock} onTamper={tamperWithBit} />
        ) : null}
      </section>

      {/* ── File vs. chain explainer (§3a) ───────────────────────────────── */}
      <section>
        <SectionHeading
          title="Two stores, one link"
          subtitle="Why not just put ScienceBits on university servers? Because a file store and a ledger solve different problems."
        />
        {explainerBit && explainerBlock ? (
          <FileVsChain
            bit={explainerBit}
            block={explainerBlock}
            registrant={personaById(state, explainerBlock.registrantId)}
            resolvePerson={resolvePerson}
          />
        ) : null}
      </section>

      {/* ── The chain itself ─────────────────────────────────────────────── */}
      <section>
        <SectionHeading
          title="The chain"
          subtitle="Each block registers one bit; prevHash links them into an ordered, append-only ledger."
        />
        <div className="space-y-1">
          {orderedBlocks.map((block, i) => {
            const { bit, registrant } = resolve(state, block)
            const isGenesis = i === 0
            return (
              <div key={block.id}>
                {isGenesis ? <GenesisMarker /> : <ChainLink prevHash={block.prevHash} />}
                <div className="mt-1">
                  <BlockCard
                    block={block}
                    bit={bit}
                    registrant={registrant}
                    bitTitle={bit?.title}
                    isGenesis={isGenesis}
                    resolvePerson={resolvePerson}
                  />
                </div>
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}
