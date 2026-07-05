import { useState } from 'react'
import type { ReactNode } from 'react'
import { Check, Copy } from 'lucide-react'
import { shortHash } from '@/lib/hash'
import { cn } from '@/lib/cn'
import type { Block } from '@/types'

/** One key/value row in the monospace block. */
function Row({ k, children }: { k: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[7.5rem_1fr] gap-x-3 gap-y-0.5 py-1 sm:grid-cols-[9rem_1fr]">
      <span className="select-none text-slate-400">{k}</span>
      <span className="min-w-0 break-words text-slate-100">{children}</span>
    </div>
  )
}

/** A copyable hash: shows the short form, full value on hover, copies on click. */
function HashValue({ hash, label }: { hash: string; label: string }) {
  const [copied, setCopied] = useState(false)
  const copy = () => {
    navigator.clipboard?.writeText(hash).then(
      () => {
        setCopied(true)
        window.setTimeout(() => setCopied(false), 1200)
      },
      () => undefined,
    )
  }
  return (
    <button
      type="button"
      onClick={copy}
      title={`${label}: ${hash} (click to copy)`}
      className="group inline-flex max-w-full items-center gap-1.5 rounded text-left text-emerald-300 hover:text-emerald-200 focus:outline-none focus-visible:ring-1 focus-visible:ring-emerald-400"
    >
      <span className="truncate tabular-nums">{shortHash(hash)}</span>
      {copied ? (
        <Check size={13} className="shrink-0 text-emerald-400" />
      ) : (
        <Copy size={13} className="shrink-0 text-slate-500 opacity-0 transition-opacity group-hover:opacity-100" />
      )}
    </button>
  )
}

/**
 * The on-chain record for a bit, rendered as a Figure-3 style monospace
 * key/value block (dark terminal card). Hashes copy on click.
 */
export function OnChainBlock({
  block,
  registrantName,
  className,
}: {
  block: Block
  registrantName: string
  className?: string
}) {
  return (
    <div
      className={cn(
        'st-mono overflow-hidden rounded-2xl bg-slate-900 p-4 leading-relaxed text-slate-200 shadow-card',
        className,
      )}
    >
      <div className="mb-2 flex items-center justify-between border-b border-white/10 pb-2 text-[0.7rem] uppercase tracking-wider text-slate-400">
        <span>block #{block.index}</span>
        <span>{block.bitId}</span>
      </div>
      <div className="divide-y divide-white/5">
        <Row k="index">{block.index}</Row>
        <Row k="hash">
          <HashValue hash={block.hash} label="hash" />
        </Row>
        <Row k="prevHash">
          <HashValue hash={block.prevHash} label="prevHash" />
        </Row>
        <Row k="registrant">
          <span className="text-slate-100">{registrantName}</span>{' '}
          <span className="text-slate-500">({block.registrantId})</span>
        </Row>
        <Row k="timestamp">
          <span className="text-slate-100">{new Date(block.timestamp).toISOString()}</span>
        </Row>
        <Row k="parents">
          {block.parents.length ? (
            <span className="text-sky-300">[{block.parents.join(', ')}]</span>
          ) : (
            <span className="text-slate-500">[] (genesis / no antecedents)</span>
          )}
        </Row>
        <Row k="roles">
          <span className="text-slate-300">
            {block.roles.map((r) => `${r.person}:${r.role}`).join(', ')}
          </span>
        </Row>
        <Row k="languages">
          <span className="text-amber-200">[{block.languages.join(', ')}]</span>
        </Row>
      </div>
    </div>
  )
}
