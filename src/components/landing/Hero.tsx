import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Boxes, Coins, GitFork, ShieldCheck, Upload, Users } from 'lucide-react'
import { Stat, TokenChip } from '@/components/ui'
import { TOKEN_ORDER } from '@/lib/meta'
import { useLedger } from '@/store/ledger'

export function Hero() {
  const bits = useLedger((s) => s.bits)
  const blocks = useLedger((s) => s.blocks)
  const personas = useLedger((s) => s.personas)
  const balances = useLedger((s) => s.balances)

  // PAY in circulation across all personas — the only fungible, fiat-connected token.
  const payInCirculation = Object.values(balances).reduce((sum, b) => sum + (b.PAY ?? 0), 0)

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
  }
  const item = {
    hidden: { opacity: 0, y: 14 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const } },
  }

  return (
    <section className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-card">
      {/* soft canopy backdrop echoing the logo */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(42rem 30rem at 88% -20%, rgba(62,124,79,0.10), transparent 60%), radial-gradient(38rem 30rem at -10% 0%, rgba(46,110,142,0.12), transparent 55%)',
        }}
      />
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative px-6 py-12 sm:px-10 sm:py-16 lg:px-14"
      >
        <motion.div variants={item} className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-tech/10 px-3 py-1 text-xs font-semibold text-tech ring-1 ring-inset ring-tech/20">
            <ShieldCheck size={14} /> Consortium DLT · faithful browser simulation
          </span>
        </motion.div>

        <motion.div variants={item} className="mt-6 flex items-center gap-4">
          <img
            src="/logo-scienctree.png"
            alt="ScienceTree logo"
            className="h-16 w-16 rounded-2xl shadow-sm ring-1 ring-slate-200/70 sm:h-20 sm:w-20"
          />
          <div>
            <h1 className="text-4xl font-black tracking-tight text-slate-900 sm:text-5xl">
              Science<span className="text-brand-500">Tree</span>
            </h1>
            <p className="mt-1 text-base font-medium text-slate-600 sm:text-lg">
              A fair, decentralised record for science —{' '}
              <span className="text-brand-700">credit by contribution, not by gatekeeper.</span>
            </p>
          </div>
        </motion.div>

        <motion.p
          variants={item}
          className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-700"
        >
          Science's fairness problems come from a central intermediary that owns the record and
          captures its value. ScienceTree splits research into modular{' '}
          <strong className="font-semibold text-slate-900">ScienceBits</strong>, notarises each on
          an owner-less consensus ledger, and shares credit by proportional input — separating
          merit from money by design.
        </motion.p>

        <motion.div variants={item} className="mt-8 flex flex-wrap gap-3">
          <Link
            to="/publisher"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-500 px-5 py-2.5 text-base font-semibold text-white shadow-sm transition-colors hover:bg-brand-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
          >
            <Upload size={18} /> Try: split a paper into ScienceBits <ArrowRight size={16} />
          </Link>
          <Link
            to="/provenance"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-brand-200 bg-white px-5 py-2.5 text-base font-semibold text-brand-700 transition-colors hover:bg-brand-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
          >
            <GitFork size={18} /> Explore the bit graph
          </Link>
        </motion.div>

        {/* live stats from the store */}
        <motion.div
          variants={item}
          className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4"
        >
          <Stat
            label="Bits registered"
            value={bits.length}
            hint="modular units of record"
            icon={<GitFork size={16} />}
          />
          <Stat
            label="Ledger blocks"
            value={blocks.length}
            hint="notarised on the chain"
            icon={<Boxes size={16} />}
          />
          <Stat
            label="Personas"
            value={personas.length}
            hint="across 4 countries"
            icon={<Users size={16} />}
          />
          <Stat
            label="PAY in circulation"
            value={payInCirculation.toLocaleString()}
            hint="the only money token"
            icon={<Coins size={16} />}
          />
        </motion.div>

        <motion.div variants={item} className="mt-5 flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium uppercase tracking-wide text-slate-400">
            Five differentiated tokens
          </span>
          {TOKEN_ORDER.map((t) => (
            <TokenChip key={t} token={t} />
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}
