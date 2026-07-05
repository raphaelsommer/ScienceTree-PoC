import { useMemo, useState } from 'react'
import { AlertTriangle, FilePenLine, RotateCcw, ShieldCheck } from 'lucide-react'
import { cn } from '@/lib/cn'
import { contentHash } from '@/lib/hash'
import { Badge, Button, Modal } from '@/components/ui'
import type { Bit, Block } from '@/types'

/** Recompute a bit's CURRENT content hash exactly as the chain does at registration. */
function currentHash(bit: Bit): string {
  return contentHash(`${bit.id}|${bit.body}|${bit.registrantId}|${bit.createdAt}`)
}

/**
 * Render two hashes side by side and highlight the hex characters that differ,
 * so a mismatch is visually obvious.
 */
function HashCompare({ stored, current }: { stored: string; current: string }) {
  const match = stored === current
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <div>
        <div className="mb-1 text-[0.72rem] font-semibold uppercase tracking-wide text-slate-500">
          On-chain hash (stored at registration)
        </div>
        <code className="block break-all rounded-lg bg-slate-50 p-2 font-mono text-[0.76rem] text-slate-700">
          {stored}
        </code>
      </div>
      <div>
        <div className="mb-1 text-[0.72rem] font-semibold uppercase tracking-wide text-slate-500">
          Recomputed hash (of current content)
        </div>
        <code
          className={cn(
            'block break-all rounded-lg p-2 font-mono text-[0.76rem]',
            match ? 'bg-tech/5 text-slate-700' : 'bg-problem/5',
          )}
        >
          {current.split('').map((ch, i) => {
            const differs = ch !== stored[i]
            return (
              <span
                key={i}
                className={cn(differs && 'rounded bg-problem/20 font-bold text-problem')}
              >
                {ch}
              </span>
            )
          })}
        </code>
      </div>
    </div>
  )
}

export function TamperDemo({
  bit,
  block,
  onTamper,
}: {
  bit: Bit
  block: Block
  onTamper: (bitId: string, newBody: string) => void
}) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(bit.body)

  // The block's stored hash is what was written on-chain (== bit.registeredHash).
  const storedHash = block.hash
  const nowHash = useMemo(() => currentHash(bit), [bit])
  const match = storedHash === nowHash
  const tampered = bit.tampered === true

  const openEditor = () => {
    setDraft(bit.body)
    setEditing(true)
  }

  const applyEdit = () => {
    onTamper(bit.id, draft)
    setEditing(false)
  }

  return (
    <div
      className={cn(
        'rounded-2xl border p-4 transition-colors',
        match ? 'border-tech/30 bg-tech/[0.04]' : 'border-problem/40 bg-problem/[0.05]',
      )}
    >
      {/* verdict banner */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div
            className={cn(
              'grid h-9 w-9 place-items-center rounded-xl',
              match ? 'bg-tech/15 text-tech' : 'bg-problem/15 text-problem',
            )}
          >
            {match ? <ShieldCheck size={18} /> : <AlertTriangle size={18} />}
          </div>
          <div>
            <div
              className={cn(
                'text-sm font-bold',
                match ? 'text-tech' : 'text-problem',
              )}
            >
              {match ? 'MATCHES — integrity intact' : 'HASH MISMATCH — tamper detected'}
            </div>
            <div className="text-xs text-slate-500">
              {match
                ? "The current content still hashes to the value written on-chain."
                : "The content changed after registration, so it no longer matches the ledger."}
            </div>
          </div>
        </div>
        {tampered && (
          <Badge color="red" className="font-semibold">
            content edited off-chain
          </Badge>
        )}
      </div>

      {/* which bit */}
      <div className="mb-3 flex flex-wrap items-center gap-2 text-sm">
        <span className="text-slate-500">Registered bit:</span>
        <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[0.78rem] text-slate-700">
          {bit.id}
        </code>
        <span className="font-medium text-slate-700">{bit.title}</span>
      </div>

      {/* current body */}
      <div className="mb-4 rounded-xl border border-slate-200 bg-white p-3">
        <div className="mb-1 text-[0.72rem] font-semibold uppercase tracking-wide text-slate-400">
          off-chain content (body)
        </div>
        <p className="whitespace-pre-wrap break-words text-sm text-slate-600">{bit.body}</p>
      </div>

      <HashCompare stored={storedHash} current={nowHash} />

      {/* controls */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <Button variant="danger" size="sm" onClick={openEditor}>
          <FilePenLine size={15} />
          Edit content
        </Button>
        {tampered && (
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
            <RotateCcw size={13} />
            Use the top-bar <strong className="font-semibold">Reset</strong> to restore the demo.
          </span>
        )}
      </div>

      <p className="mt-3 text-xs italic leading-snug text-slate-500">
        Editing the off-chain file changes its content, so its recomputed hash no longer equals the
        one notarised on-chain — <strong>any later change breaks the hash</strong>. That is exactly
        what makes the ledger tamper-evident.
      </p>

      {/* editor modal */}
      <Modal open={editing} onClose={() => setEditing(false)} title="Edit off-chain content">
        <p className="mb-3 text-sm text-slate-500">
          Simulate someone silently editing the stored file for{' '}
          <code className="rounded bg-slate-100 px-1 font-mono text-[0.78rem]">{bit.id}</code>. The
          on-chain hash will not change — but it will no longer match.
        </p>
        <textarea
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          rows={6}
          className="w-full resize-y rounded-xl border border-slate-200 bg-white p-3 text-sm text-slate-700 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
        />
        <div className="mt-4 flex justify-end gap-2">
          <Button variant="subtle" size="sm" onClick={() => setEditing(false)}>
            Cancel
          </Button>
          <Button
            variant="danger"
            size="sm"
            onClick={applyEdit}
            disabled={draft === bit.body}
          >
            <FilePenLine size={15} />
            Save edit (tamper)
          </Button>
        </div>
      </Modal>
    </div>
  )
}
