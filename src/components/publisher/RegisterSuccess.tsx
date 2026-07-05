import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, Layers, RotateCcw } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button, TokenChip } from '@/components/ui'
import { BIT_TYPE_META, ECON } from '@/lib/meta'
import type { Bit } from '@/types'

/**
 * Celebratory success state: the just-registered bits, the REP-C minted per bit,
 * and cross-links to each bit's detail page and to the ledger.
 */
export function RegisterSuccess({
  bits,
  onReset,
}: {
  bits: Bit[]
  onReset: () => void
}) {
  const totalRepC = bits.length * ECON.REP_C_ON_ACCEPT

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-5"
    >
      <div className="rounded-2xl border border-tech/30 bg-tech/5 p-5">
        <div className="flex items-start gap-3">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 300, damping: 18 }}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-tech/15 text-tech"
          >
            <CheckCircle2 size={24} />
          </motion.div>
          <div>
            <h3 className="text-base font-bold text-slate-900">
              {bits.length} ScienceBit{bits.length === 1 ? '' : 's'} registered on
              the ledger
            </h3>
            <p className="mt-0.5 text-sm text-slate-600">
              Each bit was hashed into a new block. You minted{' '}
              <span className="font-semibold text-repc">
                {totalRepC} REP-C
              </span>{' '}
              ({ECON.REP_C_ON_ACCEPT} per bit) — soulbound contribution
              reputation, not money.
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <TokenChip token="REP_C" amount={totalRepC} />
              <Link to="/ledger">
                <Button variant="secondary" size="sm">
                  <Layers size={15} />
                  View on ledger
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <ul className="space-y-2">
        {bits.map((b, i) => {
          const meta = BIT_TYPE_META[b.type]
          return (
            <motion.li
              key={b.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 + i * 0.05 }}
            >
              <Link
                to={`/bit/${b.id}`}
                className="group flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3 transition-colors hover:border-brand-300 hover:bg-brand-50/40"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span className={`st-chip font-semibold ${meta.bg} ${meta.color}`}>
                    {meta.label}
                  </span>
                  <span className="truncate text-sm font-medium text-slate-800">
                    {b.title}
                  </span>
                </div>
                <div className="flex shrink-0 items-center gap-2 text-slate-400">
                  <span className="hidden font-mono text-[11px] sm:inline">
                    {b.id}
                  </span>
                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:text-brand-600"
                  />
                </div>
              </Link>
            </motion.li>
          )
        })}
      </ul>

      <div className="flex justify-center pt-1">
        <Button variant="ghost" onClick={onReset}>
          <RotateCcw size={16} />
          Publish another paper
        </Button>
      </div>
    </motion.div>
  )
}
