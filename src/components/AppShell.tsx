import { useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import { ChevronDown, Lock, RotateCcw, ShieldCheck } from 'lucide-react'
import { cn } from '@/lib/cn'
import { NAV, type NavItem } from '@/lib/nav'
import { ROLE_META } from '@/lib/roles'
import { currentPersona, useLedger } from '@/store/ledger'

function PersonaSwitcher() {
  const [open, setOpen] = useState(false)
  const personas = useLedger((s) => s.personas)
  const me = useLedger(currentPersona)
  const setPersona = useLedger((s) => s.setPersona)

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-left hover:bg-slate-50"
      >
        <span className={cn('grid h-8 w-8 place-items-center rounded-lg text-xs font-bold text-white', me.accent)}>
          {me.initials}
        </span>
        <span className="hidden sm:block">
          <span className="block text-sm font-semibold leading-tight text-slate-800">{me.name}</span>
          <span className="block text-xs capitalize leading-tight text-slate-500">
            {me.role} · {me.country}
          </span>
        </span>
        <ChevronDown size={16} className="text-slate-400" />
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div className="absolute right-0 z-20 mt-2 w-72 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-pop">
            <div className="border-b border-slate-100 px-3 py-2 text-xs font-medium uppercase tracking-wide text-slate-400">
              View the demo as…
            </div>
            {personas.map((p) => (
              <button
                key={p.id}
                onClick={() => {
                  setPersona(p.id)
                  setOpen(false)
                }}
                className={cn(
                  'flex w-full items-center gap-3 px-3 py-2.5 text-left hover:bg-slate-50',
                  p.id === me.id && 'bg-brand-50/60',
                )}
              >
                <span className={cn('grid h-9 w-9 place-items-center rounded-lg text-xs font-bold text-white', p.accent)}>
                  {p.initials}
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-semibold text-slate-800">{p.name}</span>
                  <span className="block truncate text-xs capitalize text-slate-500">
                    {p.role} · {p.institution}
                  </span>
                </span>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  )
}

function NavRow({ item, locked }: { item: NavItem; locked?: boolean }) {
  return (
    <NavLink
      to={item.path}
      end={item.path === '/'}
      title={locked ? `${item.label} — switch persona to act here` : item.hint}
      className={({ isActive }) =>
        cn(
          'flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-colors',
          isActive
            ? 'bg-brand-500 text-white shadow-sm'
            : locked
              ? 'text-slate-400 hover:bg-slate-100'
              : 'text-slate-600 hover:bg-slate-100',
        )
      }
    >
      {item.icon}
      <span className="flex-1">{item.label}</span>
      {locked && <Lock size={13} className="shrink-0 opacity-60" />}
    </NavLink>
  )
}

function NavSection({
  title,
  items,
  locked,
}: {
  title: string
  items: NavItem[]
  locked?: boolean
}) {
  if (items.length === 0) return null
  return (
    <div>
      <div className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
        {title}
      </div>
      <div className="space-y-0.5">
        {items.map((n) => (
          <NavRow key={n.path} item={n} locked={locked} />
        ))}
      </div>
    </div>
  )
}

function Sidebar() {
  const me = useLedger(currentPersona)
  const workspaces = NAV.filter((n) => n.access === 'workspace')
  const mine = workspaces.filter((n) => n.ownerRole === me.role)
  const others = workspaces.filter((n) => n.ownerRole !== me.role)
  const shared = NAV.filter((n) => n.access === 'shared')

  return (
    <aside className="hidden w-64 shrink-0 flex-col border-r border-slate-200 bg-white/70 lg:flex">
      <div className="flex items-center gap-2.5 px-5 py-4">
        <img src="/logo-scienctree.png" alt="ScienceTree" className="h-9 w-9 rounded-lg" />
        <div>
          <div className="text-[15px] font-extrabold leading-tight text-slate-900">ScienceTree</div>
          <div className="text-[11px] leading-tight text-slate-500">fair scientific record</div>
        </div>
      </div>

      <nav className="flex-1 space-y-5 overflow-y-auto px-3 py-3">
        <NavSection title={`${ROLE_META[me.role].label} workspace`} items={mine} />
        <NavSection title="Everyone" items={shared} />
        <NavSection title="Other roles" items={others} locked />
      </nav>

      <div className="border-t border-slate-100 px-5 py-3">
        <img src="/logo-dhbw.png" alt="DHBW Stuttgart" className="h-6 opacity-70" />
        <p className="mt-2 text-[11px] leading-snug text-slate-400">
          Proof of concept · DHBW Stuttgart · “Faire Wertverteilung in Gemeinschaften”.
        </p>
      </div>
    </aside>
  )
}

export function AppShell() {
  const resetDemo = useLedger((s) => s.resetDemo)
  return (
    <div className="st-canvas flex min-h-screen">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-slate-200 bg-[#FBFAF6]/85 px-4 py-2.5 backdrop-blur lg:px-8">
          <div className="flex items-center gap-2 text-xs font-medium text-tech">
            <ShieldCheck size={15} />
            <span className="hidden sm:inline">Simulated consortium ledger — no real blockchain</span>
            <span className="sm:hidden">Demo ledger</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                if (confirm('Reset the demo to its seeded state?')) resetDemo()
              }}
              className="inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-sm text-slate-500 hover:bg-slate-100"
              title="Reset demo data"
            >
              <RotateCcw size={15} />
              <span className="hidden sm:inline">Reset</span>
            </button>
            <PersonaSwitcher />
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 lg:px-8 lg:py-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
