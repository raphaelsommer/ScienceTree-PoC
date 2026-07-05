import { useMemo, useState } from 'react'
import { Layers, ListChecks, Search, ShieldOff, Workflow, X } from 'lucide-react'
import { Button, EmptyState, SectionHeading } from '@/components/ui'
import { cn } from '@/lib/cn'
import { BIT_TYPE_META } from '@/lib/meta'
import { useLedger } from '@/store/ledger'
import type { Bit, BitType } from '@/types'
import { AUDIENCES, audienceByKey, type AudienceKey } from '@/components/synthesis/audiences'
import { AudiencePicker } from '@/components/synthesis/AudiencePicker'
import { BitSearchCard } from '@/components/synthesis/BitSearchCard'
import { ComposedView } from '@/components/synthesis/ComposedView'
import { compose } from '@/components/synthesis/compose'
import { rootBits, threadBits } from '@/components/synthesis/thread'

const BIT_TYPES = Object.keys(BIT_TYPE_META) as BitType[]

export default function SynthesisPage() {
  const bits = useLedger((s) => s.bits)
  const personas = useLedger((s) => s.personas)

  const [query, setQuery] = useState('')
  const [activeTypes, setActiveTypes] = useState<Set<BitType>>(new Set())
  const [selected, setSelected] = useState<Set<string>>(new Set())
  const [audience, setAudience] = useState<AudienceKey>('researcher')

  // --- search / filter -----------------------------------------------------
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return bits.filter((b) => {
      if (activeTypes.size > 0 && !activeTypes.has(b.type)) return false
      if (!q) return true
      return (
        b.title.toLowerCase().includes(q) ||
        b.body.toLowerCase().includes(q) ||
        b.type.toLowerCase().includes(q)
      )
    })
  }, [bits, query, activeTypes])

  const toggleType = (t: BitType) =>
    setActiveTypes((prev) => {
      const next = new Set(prev)
      next.has(t) ? next.delete(t) : next.add(t)
      return next
    })

  const toggleSelect = (id: string) =>
    setSelected((prev) => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })

  // Selected bits, ordered as in the store (stable, deterministic).
  const selectedBits = useMemo<Bit[]>(
    () => bits.filter((b) => selected.has(b.id)),
    [bits, selected],
  )

  // --- thread expansion ----------------------------------------------------
  // Offer roots of the *current selection* so one click grabs a whole thread.
  const threadRoots = useMemo(() => rootBits(selectedBits), [selectedBits])

  const expandThread = (rootId: string) =>
    setSelected((prev) => {
      const next = new Set(prev)
      for (const b of threadBits(rootId, bits)) next.add(b.id)
      return next
    })

  const composed = useMemo(
    () => compose(audience, selectedBits, personas),
    [audience, selectedBits, personas],
  )
  const activeAudience = audienceByKey(audience)

  const filtersActive = query.trim() !== '' || activeTypes.size > 0

  return (
    <div className="animate-fade-up">
      <SectionHeading
        title="Synthesis"
        subtitle="Compose audience-specific views from the ScienceBit graph."
        icon={<Layers size={18} />}
      />

      <p className="mb-5 flex items-start gap-2 rounded-xl border border-slate-200/80 bg-white px-3.5 py-2.5 text-xs leading-relaxed text-slate-500">
        <ShieldOff size={14} className="mt-0.5 shrink-0 text-tech" />
        <span>
          Pure application-layer module. It reads first-class ScienceBits and composes them
          deterministically — <span className="font-medium text-slate-600">no consensus, token
          or ledger writes.</span>
        </span>
      </p>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
        {/* ---------------- left: search + select ---------------- */}
        <div className="space-y-4">
          {/* search box */}
          <div className="relative">
            <Search
              size={16}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search bits by title, body or type…"
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-9 text-sm text-slate-800 placeholder:text-slate-400 focus:border-brand-300 focus:outline-none focus:ring-2 focus:ring-brand-100"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-0.5 text-slate-400 hover:bg-slate-100"
                aria-label="Clear search"
              >
                <X size={15} />
              </button>
            )}
          </div>

          {/* type filters */}
          <div className="flex flex-wrap gap-1.5">
            {BIT_TYPES.map((t) => {
              const meta = BIT_TYPE_META[t]
              const on = activeTypes.has(t)
              return (
                <button
                  key={t}
                  onClick={() => toggleType(t)}
                  className={cn(
                    'st-chip border transition-colors',
                    on
                      ? cn(meta.bg, meta.color, 'border-transparent ring-1 ring-inset ring-current')
                      : 'border-slate-200 bg-white text-slate-500 hover:bg-slate-50',
                  )}
                >
                  {meta.label}
                </button>
              )
            })}
            {filtersActive && (
              <button
                onClick={() => {
                  setQuery('')
                  setActiveTypes(new Set())
                }}
                className="st-chip text-slate-400 hover:text-slate-600"
              >
                <X size={12} /> clear
              </button>
            )}
          </div>

          {/* selection toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
            <span>
              {filtered.length} match{filtered.length === 1 ? '' : 'es'}
              {selected.size > 0 && (
                <>
                  {' · '}
                  <span className="font-medium text-brand-600">{selected.size} selected</span>
                </>
              )}
            </span>
            {selected.size > 0 && (
              <button
                onClick={() => setSelected(new Set())}
                className="inline-flex items-center gap-1 hover:text-slate-700"
              >
                <X size={12} /> deselect all
              </button>
            )}
          </div>

          {/* thread shortcuts */}
          {threadRoots.length > 0 && (
            <div className="rounded-xl border border-slate-200/80 bg-brand-50/40 p-3">
              <div className="flex items-center gap-1.5 text-xs font-medium text-slate-600">
                <Workflow size={13} /> Grab the whole thread
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {threadRoots.map((r) => (
                  <button
                    key={r.id}
                    onClick={() => expandThread(r.id)}
                    className="st-chip bg-white text-brand-700 ring-1 ring-inset ring-brand-200 hover:bg-brand-50"
                    title={`Add ${r.id} and everything downstream of it`}
                  >
                    + {r.id} → descendants
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* result cards */}
          {filtered.length === 0 ? (
            <EmptyState
              icon={<Search size={26} />}
              title="No bits match"
              hint="Try a different term or clear the type filters."
            />
          ) : (
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {filtered.map((b) => (
                <BitSearchCard
                  key={b.id}
                  bit={b}
                  selected={selected.has(b.id)}
                  onToggle={toggleSelect}
                />
              ))}
            </div>
          )}
        </div>

        {/* ---------------- right: audience + composed ---------------- */}
        <div className="space-y-4">
          <div>
            <div className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-slate-800">
              <ListChecks size={15} /> Compose an audience view
            </div>
            <AudiencePicker value={audience} onChange={setAudience} />
            <p className="mt-2 text-xs text-slate-500">{activeAudience.accessNote}</p>
          </div>

          {composed ? (
            <ComposedView audience={activeAudience} composed={composed} />
          ) : (
            <EmptyState
              icon={<Layers size={26} />}
              title="Select bits to compose a view"
              hint="Pick one or more cards on the left (or grab a whole thread), then choose an audience. The rendering recomposes instantly."
              action={
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() =>
                    setSelected(new Set(bits.filter((b) => b.type !== 'discussion').map((b) => b.id)))
                  }
                >
                  Select the sample thread
                </Button>
              }
            />
          )}

          {/* audience legend */}
          <div className="rounded-xl border border-slate-200/80 bg-white p-3 text-[11px] leading-relaxed text-slate-400">
            <span className="font-medium text-slate-500">Templates:</span>{' '}
            {AUDIENCES.map((a, i) => (
              <span key={a.key}>
                {a.label}
                <span className={a.tier === 'premium' ? 'text-requirement' : 'text-tech'}>
                  {' '}({a.tier === 'premium' ? 'premium (PAY)' : 'free'})
                </span>
                {i < AUDIENCES.length - 1 ? ' · ' : ''}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
