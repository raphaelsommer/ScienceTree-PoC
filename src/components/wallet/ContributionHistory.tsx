import { ArrowUpRight, FileStack } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge, Card, EmptyState, TokenChip } from '@/components/ui'
import { BIT_TYPE_META, ECON } from '@/lib/meta'
import { cn } from '@/lib/cn'
import type { Bit } from '@/types'

/** How the persona is attached to a bit — drives a small role label. */
function attachment(bit: Bit, personaId: string): string | null {
  if (bit.registrantId === personaId) return 'registrant'
  const role = bit.roles.find((r) => r.person === personaId)
  if (role) return role.role
  if (bit.splits.some((s) => s.personaId === personaId)) return 'co-contributor'
  return null
}

const statusColor: Record<Bit['status'], 'green' | 'amber' | 'brand' | 'slate'> = {
  accepted: 'green',
  under_review: 'amber',
  registered: 'brand',
  draft: 'slate',
}

/** Bits where the persona is registrant, or appears in roles / splits. */
export function ContributionHistory({
  bits,
  personaId,
}: {
  bits: Bit[]
  personaId: string
}) {
  const mine = bits
    .filter((b) => attachment(b, personaId) !== null)
    .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1))

  // Total REP-C credited from these contributions (accept + downstream reuse).
  const totalRepC = mine.reduce((sum, b) => {
    if (b.registrantId !== personaId) return sum
    const accept = b.status === 'accepted' || b.status === 'registered' ? ECON.REP_C_ON_ACCEPT : 0
    return sum + accept + b.reuseCount * 3
  }, 0)

  return (
    <Card>
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <FileStack size={16} className="text-brand-500" />
          <h3 className="text-sm font-semibold text-slate-800">
            Contributions
            <span className="ml-1.5 font-normal text-slate-400">({mine.length})</span>
          </h3>
        </div>
        <span className="flex items-center gap-1.5 text-xs text-slate-500">
          est. credit
          <TokenChip token="REP_C" amount={totalRepC} />
        </span>
      </div>

      {mine.length === 0 ? (
        <EmptyState
          title="No contributions yet"
          hint="Bits you register or co-author will appear here with their type and credit."
          icon={<FileStack size={28} />}
        />
      ) : (
        <ul className="divide-y divide-slate-100">
          {mine.map((bit) => {
            const meta = BIT_TYPE_META[bit.type]
            const att = attachment(bit, personaId)
            return (
              <li key={bit.id}>
                <Link
                  to={`/bit/${bit.id}`}
                  className="group flex items-start gap-3 py-2.5 transition-colors hover:bg-slate-50/70"
                >
                  <span className={cn('st-chip shrink-0', meta.bg, meta.color)}>{meta.label}</span>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-medium text-slate-800 group-hover:text-brand-700">
                      {bit.title}
                    </div>
                    <div className="mt-0.5 flex flex-wrap items-center gap-2 text-[11px] text-slate-500">
                      <Badge color={statusColor[bit.status]} className="capitalize">
                        {bit.status.replace('_', ' ')}
                      </Badge>
                      {att && att !== 'registrant' && (
                        <span className="capitalize text-slate-500">as {att.replace('-', ' ')}</span>
                      )}
                      {bit.reuseCount > 0 && (
                        <span>
                          reused <span className="font-semibold text-repc">×{bit.reuseCount}</span>
                        </span>
                      )}
                    </div>
                  </div>
                  <ArrowUpRight
                    size={15}
                    className="mt-1 shrink-0 text-slate-300 group-hover:text-brand-500"
                  />
                </Link>
              </li>
            )
          })}
        </ul>
      )}
    </Card>
  )
}
