import type { Persona, PersonaRole } from '@/types'

/** Per-role presentation + the one workspace each role owns. */
export const ROLE_META: Record<
  PersonaRole,
  { label: string; workspace: string; verb: string; blurb: string }
> = {
  contributor: {
    label: 'Contributor',
    workspace: 'Publishing',
    verb: 'publish research',
    blurb: 'Contributors split papers into ScienceBits and register them on the ledger.',
  },
  reviewer: {
    label: 'Reviewer',
    workspace: 'Review',
    verb: 'review submissions',
    blurb: 'Reviewers run blind peer review and earn REP-R (and PCC) for accepted reviews.',
  },
  admin: {
    label: 'Token-admin',
    workspace: 'Token administration',
    verb: 'administer tokens',
    blurb: 'Token-admins mint and burn strictly under the rules — never above them.',
  },
  funder: {
    label: 'Funder',
    workspace: 'Funding',
    verb: 'fund the commons',
    blurb: 'Funders top up shared pools and route payouts to contributors by input share.',
  },
}

/** The seeded persona that holds a given role (used by the "switch to…" prompt). */
export function personaForRole(personas: Persona[], role: PersonaRole): Persona | undefined {
  return personas.find((p) => p.role === role)
}
