import type { Proposal, ProposalKind, ProposalStatus, Vote, VoteChoice } from '@/types'

/** Presentation metadata for the four proposal kinds. */
export const KIND_META: Record<ProposalKind, { label: string; hint: string }> = {
  admit_validator: {
    label: 'Admit validator',
    hint: 'Add a node that helps validate and secure the shared record.',
  },
  protocol: {
    label: 'Protocol',
    hint: 'Change a rule of the platform itself (economics, thresholds, process).',
  },
  funding: {
    label: 'Funding',
    hint: 'Allocate PAY from a common pool to a shared purpose.',
  },
  membership_tier: {
    label: 'Membership tier',
    hint: 'Adjust the means-based fee tiers members belong to.',
  },
}

export const KIND_ORDER: ProposalKind[] = [
  'admit_validator',
  'protocol',
  'funding',
  'membership_tier',
]

export const STATUS_META: Record<
  ProposalStatus,
  { label: string; color: 'green' | 'red' | 'violet' }
> = {
  open: { label: 'Open', color: 'violet' },
  passed: { label: 'Passed', color: 'green' },
  rejected: { label: 'Rejected', color: 'red' },
}

export const CHOICE_META: Record<
  VoteChoice,
  { label: string; color: 'green' | 'red' | 'slate' }
> = {
  for: { label: 'For', color: 'green' },
  against: { label: 'Against', color: 'red' },
  abstain: { label: 'Abstain', color: 'slate' },
}

/** R8: a FOR / AGAINST vote must carry a public reason; abstain need not. */
export const requiresPublicReason = (choice: VoteChoice): boolean =>
  choice === 'for' || choice === 'against'

/** Sum of GOV weight over FOR votes — the tally that moves toward quorum. */
export const forWeight = (p: Proposal): number =>
  p.votes.filter((v) => v.choice === 'for').reduce((a, v) => a + v.weight, 0)

export const againstWeight = (p: Proposal): number =>
  p.votes.filter((v) => v.choice === 'against').reduce((a, v) => a + v.weight, 0)

export const abstainWeight = (p: Proposal): number =>
  p.votes.filter((v) => v.choice === 'abstain').reduce((a, v) => a + v.weight, 0)

export const voteOf = (p: Proposal, personaId: string): Vote | undefined =>
  p.votes.find((v) => v.personaId === personaId)
