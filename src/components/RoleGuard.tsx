import type { ReactNode } from 'react'
import { ArrowRight, Lock } from 'lucide-react'
import { Button, Card } from '@/components/ui'
import { cn } from '@/lib/cn'
import { ROLE_META, personaForRole } from '@/lib/roles'
import { currentPersona, useLedger } from '@/store/ledger'
import type { PersonaRole } from '@/types'

/**
 * Gates a role-owned workspace. If the active persona doesn't hold `role`, the
 * view is blocked with a one-click "switch persona" prompt — so the persona
 * switcher actually changes what you can *do*, not just who you are.
 */
export function RoleGuard({ role, children }: { role: PersonaRole; children: ReactNode }) {
  const me = useLedger(currentPersona)
  const personas = useLedger((s) => s.personas)
  const setPersona = useLedger((s) => s.setPersona)

  if (me.role === role) return <>{children}</>

  const target = personaForRole(personas, role)
  const meta = ROLE_META[role]

  return (
    <div className="animate-fade-up mx-auto max-w-xl py-10">
      <Card className="text-center">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-slate-100 text-slate-400">
          <Lock size={24} />
        </div>
        <h2 className="mt-4 text-xl font-bold text-slate-900">{meta.workspace}</h2>
        <p className="mx-auto mt-2 max-w-sm text-sm text-slate-500">
          This workspace is reserved for the <span className="font-semibold text-slate-700">{meta.label}</span> role.
          You're acting as <span className="font-semibold text-slate-700">{me.name}</span> ({ROLE_META[me.role].label}),
          who can't {meta.verb} here.
        </p>

        {target && (
          <div className="mt-6">
            <Button onClick={() => setPersona(target.id)}>
              <span
                className={cn(
                  'grid h-6 w-6 place-items-center rounded-md text-[10px] font-bold text-white',
                  target.accent,
                )}
              >
                {target.initials}
              </span>
              Switch to {target.name}
              <ArrowRight size={16} />
            </Button>
            <p className="mt-3 text-xs text-slate-400">{meta.blurb}</p>
          </div>
        )}
      </Card>
    </div>
  )
}
