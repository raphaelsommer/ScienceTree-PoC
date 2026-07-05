import { Link } from 'react-router-dom'
import { ArrowUpRight, Boxes, Link2 } from 'lucide-react'
import { cn } from '@/lib/cn'
import { shortHash } from '@/lib/hash'
import { BIT_TYPE_META } from '@/lib/meta'
import { Badge } from '@/components/ui'
import type { Bit, Block, Persona } from '@/types'

/** One key/value row in the monospace block body (Figure-3 "on-chain block" style). */
function Row({
  label,
  children,
  accent = false,
}: {
  label: string
  children: React.ReactNode
  accent?: boolean
}) {
  return (
    <div
      className={cn(
        'flex items-start gap-3 border-t border-slate-100 px-4 py-2 first:border-t-0',
        accent && 'bg-gov/[0.04]',
      )}
    >
      <span
        className={cn(
          'w-28 shrink-0 select-none text-[0.72rem] uppercase tracking-wide',
          accent ? 'text-gov' : 'text-slate-400',
        )}
      >
        {label}
      </span>
      <span className="min-w-0 flex-1 text-right text-[0.78rem] leading-relaxed text-slate-700">
        {children}
      </span>
    </div>
  )
}

const fmtTime = (iso: string) => {
  const d = new Date(iso)
  return isNaN(d.getTime()) ? iso : d.toISOString().replace('T', ' ').slice(0, 16) + 'Z'
}

export function BlockCard({
  block,
  bit,
  registrant,
  bitTitle,
  isGenesis,
  resolvePerson,
}: {
  block: Block
  bit?: Bit
  registrant?: Persona
  bitTitle?: string
  isGenesis: boolean
  /** personaId → display name/initials; falls back to the raw id for free-text names. */
  resolvePerson: (id: string) => string
}) {
  const typeMeta = bit ? BIT_TYPE_META[bit.type] : undefined

  return (
    <article className="st-card overflow-hidden font-mono">
      {/* header — index, short hash, bit type */}
      <header className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 bg-slate-50/70 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-brand-500 text-xs font-bold text-white">
            #{block.index}
          </span>
          <span className="text-[0.78rem] font-semibold text-slate-500">block</span>
          <span className="rounded bg-slate-200/70 px-1.5 py-0.5 text-[0.72rem] text-slate-600">
            {shortHash(block.hash)}
          </span>
        </div>
        {typeMeta && (
          <span
            className={cn(
              'st-chip font-sans text-[0.7rem] font-semibold',
              typeMeta.bg,
              typeMeta.color,
            )}
          >
            {typeMeta.label}
          </span>
        )}
      </header>

      {/* body — the on-chain key/value list */}
      <div>
        <Row label="hash">
          <span className="break-all text-tech">{block.hash}</span>
        </Row>
        <Row label="prevHash">
          {isGenesis ? (
            <span className="text-slate-400">
              {block.prevHash} <span className="not-italic">(genesis)</span>
            </span>
          ) : (
            <span className="break-all text-slate-400">{block.prevHash}</span>
          )}
        </Row>
        <Row label="bitId">
          <Link
            to={`/bit/${block.bitId}`}
            className="inline-flex items-center gap-0.5 text-brand-600 hover:underline"
            title={bitTitle}
          >
            {block.bitId}
            <ArrowUpRight size={12} className="shrink-0" />
          </Link>
          {bitTitle && (
            <span className="ml-2 font-sans text-[0.72rem] italic text-slate-400">
              {bitTitle}
            </span>
          )}
        </Row>
        <Row label="registrant">
          <span className="text-slate-700">
            {registrant?.name ?? block.registrantId}
          </span>
          {registrant && (
            <span className="ml-1.5 text-slate-400">({block.registrantId})</span>
          )}
        </Row>
        <Row label="timestamp">
          <span className="text-slate-600">{fmtTime(block.timestamp)}</span>
        </Row>
        <Row label="parents">
          {block.parents.length ? (
            <span className="inline-flex flex-wrap justify-end gap-1">
              [
              {block.parents.map((p, i) => (
                <span key={p}>
                  <Link to={`/bit/${p}`} className="text-brand-600 hover:underline">
                    {p}
                  </Link>
                  {i < block.parents.length - 1 && <span className="text-slate-400">, </span>}
                </span>
              ))}
              ]
            </span>
          ) : (
            <span className="text-slate-400">[] (root)</span>
          )}
        </Row>
        <Row label="roles" accent>
          <span className="inline-flex flex-wrap justify-end gap-x-2 gap-y-1">
            {block.roles.map((r) => (
              <span key={`${r.person}-${r.role}`} className="whitespace-nowrap">
                <span className="text-slate-500">{resolvePerson(r.person)}</span>
                <span className="text-slate-400">:</span>
                <span className="text-gov">{r.role}</span>
              </span>
            ))}
          </span>
        </Row>
        <Row label="languages" accent>
          <span className="inline-flex flex-wrap justify-end gap-1">
            {block.languages.map((l) => (
              <Badge key={l} color="violet" className="font-sans">
                {l}
              </Badge>
            ))}
          </span>
        </Row>
      </div>
    </article>
  )
}

/** The vertical chain link drawn between two ordered blocks (prevHash → hash). */
export function ChainLink({ prevHash }: { prevHash: string }) {
  return (
    <div className="flex items-center gap-2 pl-4 text-[0.7rem] text-slate-400">
      <div className="flex flex-col items-center">
        <span className="h-3 w-px bg-slate-300" />
        <Link2 size={13} className="text-brand-400" />
        <span className="h-3 w-px bg-slate-300" />
      </div>
      <span className="font-mono">
        prevHash links to <span className="text-slate-500">{shortHash(prevHash)}</span>
      </span>
    </div>
  )
}

export function GenesisMarker() {
  return (
    <div className="mb-1 flex items-center gap-2 pl-1 text-[0.72rem] font-medium text-slate-400">
      <Boxes size={14} className="text-brand-400" />
      Genesis — first append to an empty, ordered ledger
    </div>
  )
}
