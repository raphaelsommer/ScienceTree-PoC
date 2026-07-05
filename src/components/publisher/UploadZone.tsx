import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { FileText, Sparkles, UploadCloud } from 'lucide-react'
import { Badge, Button } from '@/components/ui'
import { cn } from '@/lib/cn'
import { SAMPLE_PAPER } from '@/data/sampleSplit'

/**
 * The entry point of the Publisher flow: drag-and-drop / file-picker for a PDF,
 * plus a prominent "Load sample paper" button that uses the bundled, pre-split
 * paper (works offline, no API key needed).
 */
export function UploadZone({
  onFile,
  onSample,
  busy,
}: {
  onFile: (file: File) => void
  onSample: () => void
  busy: boolean
}) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [dragging, setDragging] = useState(false)

  function handleFiles(files: FileList | null) {
    const file = files?.[0]
    if (file) onFile(file)
  }

  return (
    <div className="grid gap-4 md:grid-cols-[1.4fr_1fr]">
      {/* Drop zone */}
      <div
        role="button"
        tabIndex={0}
        aria-label="Upload a PDF"
        onClick={() => !busy && inputRef.current?.click()}
        onKeyDown={(e) => {
          if ((e.key === 'Enter' || e.key === ' ') && !busy) {
            e.preventDefault()
            inputRef.current?.click()
          }
        }}
        onDragOver={(e) => {
          e.preventDefault()
          if (!busy) setDragging(true)
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault()
          setDragging(false)
          if (!busy) handleFiles(e.dataTransfer.files)
        }}
        className={cn(
          'group grid cursor-pointer place-items-center rounded-2xl border-2 border-dashed px-6 py-10 text-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400',
          dragging
            ? 'border-brand-400 bg-brand-50'
            : 'border-slate-300 bg-slate-50/60 hover:border-brand-300 hover:bg-brand-50/40',
          busy && 'pointer-events-none opacity-60',
        )}
      >
        <input
          ref={inputRef}
          type="file"
          accept="application/pdf,.pdf"
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />
        <motion.div
          animate={dragging ? { y: -4, scale: 1.05 } : { y: 0, scale: 1 }}
          className="mb-3 grid h-14 w-14 place-items-center rounded-2xl bg-brand-100 text-brand-600"
        >
          <UploadCloud size={26} />
        </motion.div>
        <p className="font-semibold text-slate-800">
          Drag a PDF here, or click to browse
        </p>
        <p className="mt-1 max-w-sm text-sm text-slate-500">
          The article text is extracted in your browser, then split into
          modular ScienceBits.
        </p>
      </div>

      {/* Sample card */}
      <div className="flex flex-col justify-between rounded-2xl border border-brand-200 bg-white p-5 shadow-card">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <Badge color="brand">
              <Sparkles size={12} />
              Sample paper
            </Badge>
          </div>
          <div className="flex items-start gap-3">
            <div className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-600">
              <FileText size={18} />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold leading-snug text-slate-900">
                {SAMPLE_PAPER.title}
              </p>
              <p className="mt-0.5 text-xs text-slate-500">
                {SAMPLE_PAPER.authors} · {SAMPLE_PAPER.venue}
              </p>
              <p className="mt-1 font-mono text-[11px] text-slate-400">
                doi:{SAMPLE_PAPER.doi}
              </p>
            </div>
          </div>
        </div>
        <Button
          className="mt-4 w-full"
          onClick={onSample}
          disabled={busy}
        >
          <Sparkles size={16} />
          Load sample paper
        </Button>
      </div>
    </div>
  )
}
