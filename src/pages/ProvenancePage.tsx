import '@xyflow/react/dist/style.css'
import { useMemo, useState } from 'react'
import { GitFork, Info } from 'lucide-react'
import { Card, EmptyState, SectionHeading, Stat } from '@/components/ui'
import { BitSidePanel } from '@/components/provenance/BitSidePanel'
import { Legend } from '@/components/provenance/Legend'
import { ProvenanceGraph } from '@/components/provenance/ProvenanceGraph'
import { useLedger } from '@/store/ledger'
import type { BitType } from '@/types'

export default function ProvenancePage() {
  const bits = useLedger((s) => s.bits)
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const selectedBit = useMemo(
    () => bits.find((b) => b.id === selectedId) ?? null,
    [bits, selectedId],
  )

  const presentTypes = useMemo(
    () => new Set<BitType>(bits.map((b) => b.type)),
    [bits],
  )

  const edgeCount = useMemo(() => {
    const ids = new Set(bits.map((b) => b.id))
    return bits.reduce(
      (acc, b) => acc + b.parents.filter((p) => ids.has(p)).length,
      0,
    )
  }, [bits])

  const mostReused = useMemo(
    () => bits.reduce((top, b) => (b.reuseCount > (top?.reuseCount ?? -1) ? b : top), bits[0]),
    [bits],
  )

  return (
    <div className="space-y-5">
      <SectionHeading
        title="Provenance"
        subtitle="The derivation / citation graph of ScienceBits."
        icon={<GitFork size={18} />}
      />

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Stat label="ScienceBits" value={bits.length} hint="nodes in the graph" />
        <Stat label="Derivations" value={edgeCount} hint="parent → child edges" />
        <Stat label="Bit types" value={presentTypes.size} hint="colour-coded" />
        <Stat
          label="Most reused"
          value={mostReused ? `${mostReused.reuseCount}×` : '—'}
          hint={mostReused ? mostReused.id : undefined}
        />
      </div>

      {bits.length === 0 ? (
        <Card>
          <EmptyState
            title="No ScienceBits yet"
            hint="Register bits on the Publish view and their derivation graph appears here."
            icon={<GitFork size={28} />}
          />
        </Card>
      ) : (
        <Card className="p-4">
          <div className="mb-3">
            <Legend present={presentTypes} />
          </div>

          <div className="grid gap-4 lg:grid-cols-[1fr_20rem]">
            <div className="h-[70vh] overflow-hidden rounded-2xl border border-slate-200 bg-[#FBFAF6]">
              <ProvenanceGraph
                bits={bits}
                selectedId={selectedId}
                onSelect={setSelectedId}
              />
            </div>

            <div className="h-[70vh]">
              {selectedBit ? (
                <BitSidePanel bit={selectedBit} onClose={() => setSelectedId(null)} />
              ) : (
                <div className="st-card grid h-full place-items-center p-6 text-center">
                  <div>
                    <div className="mx-auto mb-3 grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-500">
                      <GitFork size={20} />
                    </div>
                    <p className="text-sm font-medium text-slate-700">Click a bit</p>
                    <p className="mt-1 text-xs text-slate-500">
                      to see its type, registrant, reuse count and a link to the full bit.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="mt-3 flex items-start gap-2 rounded-xl bg-brand-50/70 px-3 py-2 text-xs text-brand-800">
            <Info size={14} className="mt-0.5 shrink-0 text-brand-500" />
            <p>
              This graph is exactly what a plain file store can't give you: explicit provenance and
              priority — who built on whom, and who got there first.
            </p>
          </div>
        </Card>
      )}
    </div>
  )
}
