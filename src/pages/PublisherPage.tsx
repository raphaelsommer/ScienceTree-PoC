import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  AlertTriangle,
  Cpu,
  Info,
  Loader2,
  Scissors,
  Sparkles,
  Stamp,
  Wand2,
} from 'lucide-react'
import { Badge, Button, Card, SectionHeading, TokenChip } from '@/components/ui'
import { cn } from '@/lib/cn'
import { ECON } from '@/lib/meta'
import { SAMPLE_PAPER, SAMPLE_SPLIT } from '@/data/sampleSplit'
import { splitPdf, type SplitBit } from '@/services/splitter'
import { currentPersona, useLedger } from '@/store/ledger'
import type { Bit } from '@/types'
import { UploadZone } from '@/components/publisher/UploadZone'
import { BitCard } from '@/components/publisher/BitCard'
import { ParentPicker } from '@/components/publisher/ParentPicker'
import { RegisterSuccess } from '@/components/publisher/RegisterSuccess'

type Stage = 'upload' | 'splitting' | 'review' | 'done'
/** How the current split was produced (drives the result badge). */
type Source = 'sample' | 'ai' | 'fallback'

/** A split bit plus a stable local key so React/framer-motion track edits and
 *  removals by identity, not array index. */
type DraftBit = SplitBit & { key: string }

let keySeq = 0
const withKeys = (bits: SplitBit[]): DraftBit[] =>
  bits.map((b) => ({ ...b, key: `draft_${keySeq++}` }))

export default function PublisherPage() {
  const me = useLedger(currentPersona)
  const bits = useLedger((s) => s.bits)
  const registerBits = useLedger((s) => s.registerBits)

  const [stage, setStage] = useState<Stage>('upload')
  const [source, setSource] = useState<Source>('sample')
  const [splitBits, setSplitBits] = useState<DraftBit[]>([])
  const [paperTitle, setPaperTitle] = useState<string>(SAMPLE_PAPER.title)
  const [parents, setParents] = useState<string[]>([])
  const [error, setError] = useState<string | undefined>()
  const [registered, setRegistered] = useState<Bit[]>([])

  function reset() {
    setStage('upload')
    setSplitBits([])
    setParents([])
    setError(undefined)
    setRegistered([])
  }

  async function handleSample() {
    setError(undefined)
    setSource('sample')
    setPaperTitle(SAMPLE_PAPER.title)
    setStage('splitting')
    // Brief theatrical pause so the split feels like work is happening.
    await new Promise((r) => setTimeout(r, 1100))
    setSplitBits(withKeys(SAMPLE_SPLIT))
    setStage('review')
  }

  async function handleFile(file: File) {
    setError(undefined)
    setPaperTitle(file.name.replace(/\.pdf$/i, ''))
    setStage('splitting')
    try {
      const res = await splitPdf(file)
      if (res.bits.length === 0) {
        setError(
          res.error ??
            'No ScienceBits could be extracted from this PDF. Try the sample paper.',
        )
        setStage('upload')
        return
      }
      setSource(res.fallback ? 'fallback' : 'ai')
      setSplitBits(withKeys(res.bits))
      setStage('review')
    } catch (e) {
      setError(
        e instanceof Error
          ? `Could not read that PDF: ${e.message}`
          : 'Could not read that PDF.',
      )
      setStage('upload')
    }
  }

  function patchBit(key: string, patch: Partial<SplitBit>) {
    setSplitBits((prev) =>
      prev.map((b) => (b.key === key ? { ...b, ...patch } : b)),
    )
  }

  function removeBit(key: string) {
    setSplitBits((prev) => prev.filter((b) => b.key !== key))
  }

  function toggleParent(id: string) {
    setParents((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id],
    )
  }

  function handleRegister() {
    if (splitBits.length === 0) return
    const ids = registerBits(
      splitBits.map((b) => ({
        type: b.type,
        title: b.title,
        body: b.body,
        roles: b.roles,
        languages: b.languages,
        parents,
        sourcePaper: paperTitle,
      })),
    )
    // Read the freshly-registered bits back out of the store for the success view.
    const all = useLedger.getState().bits
    const idSet = new Set(ids)
    setRegistered(all.filter((b) => idSet.has(b.id)))
    setStage('done')
  }

  return (
    <div className="animate-fade-up space-y-6">
      <SectionHeading
        title="Publish"
        subtitle="Upload a PDF, split it into ScienceBits, register them on the ledger."
        icon={<Wand2 size={18} />}
        actions={<RegistrantBadge name={me.name} initials={me.initials} accent={me.accent} />}
      />

      {error && (
        <div className="flex items-start gap-2 rounded-xl border border-problem/30 bg-problem/5 px-4 py-3 text-sm text-problem">
          <AlertTriangle size={16} className="mt-0.5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <AnimatePresence mode="wait">
        {stage === 'upload' && (
          <motion.div
            key="upload"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <UploadZone onFile={handleFile} onSample={handleSample} busy={false} />
          </motion.div>
        )}

        {stage === 'splitting' && (
          <motion.div
            key="splitting"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <SplittingState paper={paperTitle} />
          </motion.div>
        )}

        {stage === 'review' && (
          <motion.div
            key="review"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-semibold text-slate-800">
                  {splitBits.length} ScienceBit{splitBits.length === 1 ? '' : 's'}{' '}
                  from “{paperTitle}”
                </h3>
                <SourceBadge source={source} />
              </div>
              <Button variant="ghost" size="sm" onClick={reset}>
                Start over
              </Button>
            </div>

            <div className="grid gap-3 lg:grid-cols-2">
              <AnimatePresence>
                {splitBits.map((b, i) => (
                  <BitCard
                    key={b.key}
                    bit={b}
                    index={i}
                    onChange={(patch) => patchBit(b.key, patch)}
                    onRemove={() => removeBit(b.key)}
                  />
                ))}
              </AnimatePresence>
            </div>

            <Card>
              <ParentPicker
                bits={bits}
                selected={parents}
                onToggle={toggleParent}
              />
            </Card>

            <div className="sticky bottom-4 z-10 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white/90 p-4 shadow-pop backdrop-blur">
              <div className="text-sm text-slate-600">
                Registering as{' '}
                <span className="font-semibold text-slate-900">{me.name}</span>{' '}
                · will mint{' '}
                <span className="font-semibold text-repc">
                  {splitBits.length * ECON.REP_C_ON_ACCEPT} REP-C
                </span>
              </div>
              <Button
                size="lg"
                onClick={handleRegister}
                disabled={splitBits.length === 0}
              >
                <Stamp size={18} />
                Register {splitBits.length} bit{splitBits.length === 1 ? '' : 's'}{' '}
                on the ledger
              </Button>
            </div>
          </motion.div>
        )}

        {stage === 'done' && (
          <motion.div
            key="done"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <RegisterSuccess bits={registered} onReset={reset} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Small presentational helpers
// ---------------------------------------------------------------------------
function RegistrantBadge({
  name,
  initials,
  accent,
}: {
  name: string
  initials: string
  accent: string
}) {
  return (
    <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-1.5">
      <span
        className={cn(
          'grid h-7 w-7 place-items-center rounded-full text-xs font-bold text-white',
          accent,
        )}
      >
        {initials}
      </span>
      <div className="leading-tight">
        <div className="text-[11px] uppercase tracking-wide text-slate-400">
          Registrant
        </div>
        <div className="text-sm font-semibold text-slate-800">{name}</div>
      </div>
    </div>
  )
}

function SourceBadge({ source }: { source: Source }) {
  if (source === 'sample') {
    return (
      <Badge color="violet">
        <Sparkles size={12} />
        pre-split (offline)
      </Badge>
    )
  }
  if (source === 'ai') {
    return (
      <Badge color="green">
        <Cpu size={12} />
        AI-split
      </Badge>
    )
  }
  return (
    <span className="group relative inline-flex">
      <Badge color="amber">
        <Info size={12} />
        heuristic fallback
      </Badge>
      <span className="pointer-events-none absolute left-0 top-full z-20 mt-1.5 w-64 rounded-lg bg-slate-900 px-3 py-2 text-xs leading-snug text-white opacity-0 shadow-pop transition-opacity group-hover:opacity-100">
        No API key set, so the PDF was split with simple heuristics. Set{' '}
        <code className="font-mono text-[11px] text-brand-200">
          OPENROUTER_API_KEY
        </code>{' '}
        to enable live AI splitting.
      </span>
    </span>
  )
}

function SplittingState({ paper }: { paper: string }) {
  const steps = [
    { icon: <Loader2 size={15} className="animate-spin" />, label: 'Extracting text from PDF' },
    { icon: <Scissors size={15} />, label: 'Splitting into ScienceBits' },
    { icon: <Cpu size={15} />, label: 'Attributing contributor roles' },
  ]
  return (
    <Card className="grid place-items-center py-12 text-center">
      <motion.div
        animate={{ rotate: [0, -8, 8, 0] }}
        transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
        className="mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-brand-100 text-brand-600"
      >
        <Scissors size={26} />
      </motion.div>
      <p className="font-semibold text-slate-800">Splitting “{paper}”…</p>
      <div className="mt-4 space-y-2">
        {steps.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.35 }}
            className="flex items-center gap-2 text-sm text-slate-500"
          >
            <span className="text-brand-500">{s.icon}</span>
            {s.label}
          </motion.div>
        ))}
      </div>
      <div className="mt-4">
        <TokenChip token="REP_C" />
      </div>
    </Card>
  )
}
