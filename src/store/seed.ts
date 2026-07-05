import { contentHash } from '@/lib/hash'
import type {
  Bit,
  Block,
  FundingPool,
  MembershipTier,
  PayoutRecord,
  Persona,
  Proposal,
  Review,
  TokenBalances,
  TokenEvent,
} from '@/types'

/** Deterministic ISO timestamp builder (days offset from a fixed epoch in 2026). */
const day = (d: number, h = 9) =>
  new Date(Date.UTC(2026, 0, 12 + d, h, 0, 0)).toISOString()

// ---------------------------------------------------------------------------
// Membership tiers (means-based; R6 / Rawls difference principle)
// ---------------------------------------------------------------------------
export const seedTiers: MembershipTier[] = [
  {
    id: 'tier_high',
    label: 'High-income institution',
    feePayPerYear: 12000,
    description: 'Well-funded universities / labs. Highest means, highest fee.',
  },
  {
    id: 'tier_mid',
    label: 'Middle-income institution',
    feePayPerYear: 5000,
    description: 'Mid-tier means; a proportionally reduced fee.',
  },
  {
    id: 'tier_low',
    label: 'Low-income institution',
    feePayPerYear: 1200,
    description: 'Least-advantaged members pay least — but get the same base capacity.',
  },
]

// ---------------------------------------------------------------------------
// Personas (the switcher)
// ---------------------------------------------------------------------------
export const seedPersonas: Persona[] = [
  {
    id: 'p_amara',
    name: 'Dr. Amara Okonkwo',
    orcid: '0000-0002-1825-0097',
    institution: 'University of Nairobi',
    country: 'Kenya',
    role: 'contributor',
    accent: 'bg-repc',
    initials: 'AO',
    membershipTierId: 'tier_low',
    bio: 'Information systems researcher; runs excellent field interviews. The "someone in Kenya" case for fair access (P4).',
  },
  {
    id: 'p_lukas',
    name: 'Dr. Lukas Berger',
    orcid: '0000-0001-6789-2345',
    institution: 'University of Stuttgart',
    country: 'Germany',
    role: 'reviewer',
    accent: 'bg-repr',
    initials: 'LB',
    membershipTierId: 'tier_high',
    bio: 'Methodologist and prolific reviewer; keeps the quality gate honest.',
  },
  {
    id: 'p_carla',
    name: 'Carla Reyes',
    orcid: '0000-0003-4412-8890',
    institution: 'ScienceTree Consortium Office',
    country: 'EU',
    role: 'admin',
    accent: 'bg-gov',
    initials: 'CR',
    membershipTierId: 'tier_mid',
    bio: 'Token-admin & governance steward. Mints/burns under the rules; never above them.',
  },
  {
    id: 'p_nadia',
    name: 'Dr. Nadia Haddad',
    orcid: '0000-0002-9981-3345',
    institution: 'Open Science Foundation',
    country: 'International',
    role: 'funder',
    accent: 'bg-pay',
    initials: 'NH',
    membershipTierId: 'tier_high',
    bio: 'Research funder. Converts € → PAY into pools; watches value flow by input share.',
  },
]

// ---------------------------------------------------------------------------
// Token balances & ledger
// ---------------------------------------------------------------------------
export const seedBalances: Record<string, TokenBalances> = {
  p_amara: { REP_C: 46, REP_R: 8, GOV: 6, PCC: 108, PAY: 300 },
  p_lukas: { REP_C: 22, REP_R: 61, GOV: 13, PCC: 118, PAY: 540 },
  p_carla: { REP_C: 5, REP_R: 12, GOV: 22, PCC: 100, PAY: 260 },
  p_nadia: { REP_C: 0, REP_R: 0, GOV: 9, PCC: 100, PAY: 20000 },
}

export const seedTokenEvents: TokenEvent[] = [
  { id: 'te1', personaId: 'p_amara', token: 'REP_C', amount: 10, kind: 'mint', reason: 'Bit b5 “34-capability map” accepted', refId: 'b5', timestamp: day(6) },
  { id: 'te2', personaId: 'p_lukas', token: 'REP_R', amount: 6, kind: 'mint', reason: 'Accepted review of b5', refId: 'rev1', timestamp: day(6, 11) },
  { id: 'te3', personaId: 'p_lukas', token: 'PCC', amount: 4, kind: 'mint', reason: 'Capacity earned by accepted review of b5', refId: 'rev1', timestamp: day(6, 11) },
  { id: 'te4', personaId: 'p_amara', token: 'REP_C', amount: 6, kind: 'mint', reason: 'Downstream reuse of b5 (compounding)', refId: 'b5', timestamp: day(9) },
  { id: 'te5', personaId: 'p_nadia', token: 'PAY', amount: 8000, kind: 'pay', reason: 'Funded “Replication & validation” pool', refId: 'pool2', timestamp: day(10) },
  { id: 'te6', personaId: 'p_carla', token: 'GOV', amount: 4, kind: 'convert', reason: 'REP → GOV conversion (capped)', timestamp: day(11) },
  { id: 'te7', personaId: 'p_amara', token: 'PAY', amount: 120, kind: 'pay', reason: 'Payout share from b5 reuse', refId: 'payout1', timestamp: day(12) },
]

// ---------------------------------------------------------------------------
// ScienceBits — a coherent thread in the sample paper's own domain,
// forming a small provenance DAG.
// ---------------------------------------------------------------------------
const rawBits: Omit<Bit, 'reuseCount'>[] = [
  {
    id: 'b1',
    type: 'proposal',
    title: 'Gap: the capabilities needed to create value from data are under-specified',
    body: 'Data-driven transformation projects repeatedly stall because organisations lack a shared account of which business capabilities are required to turn data into value. We propose mapping them explicitly.',
    registrantId: 'p_amara',
    createdAt: day(0),
    parents: [],
    roles: [{ person: 'p_amara', role: 'conceived' }],
    languages: ['en'],
    license: 'CC-BY-4.0',
    splits: [{ personaId: 'p_amara', share: 1 }],
    status: 'accepted',
    sourcePaper: 'Bisswang et al. (2025), Information Systems Management',
  },
  {
    id: 'b2',
    type: 'theory',
    title: 'Data-value creation rests on a distinct set of organisational capabilities',
    body: 'A business capability bundles processes, roles and resources. Value from data emerges only when specific data-oriented capabilities co-exist and reinforce one another (supermodularity).',
    registrantId: 'p_lukas',
    createdAt: day(1),
    parents: ['b1'],
    roles: [{ person: 'p_lukas', role: 'theorised' }],
    languages: ['en'],
    license: 'CC-BY-4.0',
    splits: [{ personaId: 'p_lukas', share: 1 }],
    status: 'accepted',
  },
  {
    id: 'b3',
    type: 'method',
    title: 'Design-science method: expert interviews + structured literature synthesis',
    body: 'We combine 12 semi-structured expert interviews with a structured literature review to elicit and triangulate candidate capabilities.',
    registrantId: 'p_amara',
    createdAt: day(1, 14),
    parents: ['b1'],
    roles: [{ person: 'p_amara', role: 'designed-study' }],
    languages: ['en'],
    license: 'CC-BY-4.0',
    splits: [{ personaId: 'p_amara', share: 1 }],
    status: 'accepted',
  },
  {
    id: 'b4',
    type: 'data',
    title: 'Interview guide for capability elicitation (12 experts)',
    body: 'A reusable, first-class interview instrument for eliciting data-value capabilities — the kind of micro-contribution normally invisible behind an author block (P5).',
    registrantId: 'p_amara',
    createdAt: day(2),
    parents: ['b3'],
    roles: [{ person: 'p_amara', role: 'ran-interviews' }],
    languages: ['en', 'sw'],
    license: 'CC-BY-4.0',
    splits: [{ personaId: 'p_amara', share: 1 }],
    status: 'accepted',
  },
  {
    id: 'b5',
    type: 'result',
    title: '34 business capabilities organised into a business capability map',
    body: 'The synthesis yields 34 business capabilities for data-value creation, organised into a coherent map across strategy, governance, data, and delivery layers.',
    registrantId: 'p_amara',
    createdAt: day(3),
    parents: ['b2', 'b4'],
    roles: [
      { person: 'p_amara', role: 'analysed' },
      { person: 'p_lukas', role: 'validated' },
      { person: 'p_carla', role: 'curated' },
    ],
    languages: ['en'],
    license: 'CC-BY-4.0',
    splits: [
      { personaId: 'p_amara', share: 0.6 },
      { personaId: 'p_lukas', share: 0.25 },
      { personaId: 'p_carla', share: 0.15 },
    ],
    status: 'accepted',
  },
  {
    id: 'b6',
    type: 'claim',
    title: 'A shared capability map lowers coordination cost across data initiatives',
    body: 'When teams reference the same capability map, hand-offs and duplicated effort fall — the map acts as a boundary resource between otherwise siloed data initiatives.',
    registrantId: 'p_lukas',
    createdAt: day(4),
    parents: ['b5'],
    roles: [{ person: 'p_lukas', role: 'argued' }],
    languages: ['en'],
    license: 'CC-BY-4.0',
    splits: [{ personaId: 'p_lukas', share: 1 }],
    status: 'accepted',
  },
  {
    id: 'b7',
    type: 'method',
    title: 'SLR screening sheet for capability evidence',
    body: 'A transparent screening sheet documenting inclusion/exclusion of literature evidence for each capability — reusable by later meta-analysts.',
    registrantId: 'p_carla',
    createdAt: day(4, 15),
    parents: ['b3'],
    roles: [{ person: 'p_carla', role: 'screened-literature' }],
    languages: ['en'],
    license: 'CC-BY-4.0',
    splits: [{ personaId: 'p_carla', share: 1 }],
    status: 'accepted',
  },
  {
    id: 'b8',
    type: 'discussion',
    title: 'The capability map as a boundary resource between data teams',
    body: 'We position the map in boundary-resources terms: a small, interoperable interface that coordinates complementary work without central control.',
    registrantId: 'p_lukas',
    createdAt: day(5),
    parents: ['b6'],
    roles: [{ person: 'p_lukas', role: 'wrote' }],
    languages: ['en'],
    license: 'CC-BY-4.0',
    splits: [{ personaId: 'p_lukas', share: 1 }],
    status: 'accepted',
  },
  {
    id: 'b9',
    type: 'result',
    title: 'Validation workshop confirms 30 of 34 capabilities',
    body: 'A practitioner workshop (n=9) confirms 30 of the 34 capabilities and flags 4 for refinement — currently in blind review.',
    registrantId: 'p_amara',
    createdAt: day(7),
    parents: ['b5'],
    roles: [{ person: 'p_amara', role: 'ran-workshop' }],
    languages: ['en'],
    license: 'CC-BY-4.0',
    splits: [{ personaId: 'p_amara', share: 1 }],
    status: 'under_review',
  },
]

/** reuseCount = number of registered bits that list this bit as a parent. */
function withReuse(bits: Omit<Bit, 'reuseCount'>[]): Bit[] {
  return bits.map((b) => ({
    ...b,
    reuseCount: bits.filter((o) => o.parents.includes(b.id)).length,
  }))
}
export const seedBits: Bit[] = withReuse(rawBits)

// ---------------------------------------------------------------------------
// Blocks — one per on-chain registered bit (b9 is still under review).
// ---------------------------------------------------------------------------
function buildBlocks(bits: Bit[]): Block[] {
  const onChain = bits.filter((b) => b.status !== 'under_review' && b.status !== 'draft')
  let prev = '0'.repeat(64)
  return onChain.map((b, i) => {
    const hash = contentHash(`${b.id}|${b.body}|${b.registrantId}|${b.createdAt}`)
    const block: Block = {
      id: `blk_${i + 1}`,
      index: i,
      bitId: b.id,
      registrantId: b.registrantId,
      timestamp: b.createdAt,
      hash,
      prevHash: prev,
      parents: b.parents,
      roles: b.roles,
      languages: b.languages,
    }
    prev = hash
    return block
  })
}
export const seedBlocks: Block[] = buildBlocks(seedBits)

/** registeredHash on each on-chain bit = the block hash written at registration. */
export function applyRegisteredHashes(bits: Bit[], blocks: Block[]): Bit[] {
  const byBit = new Map(blocks.map((bl) => [bl.bitId, bl.hash]))
  return bits.map((b) => (byBit.has(b.id) ? { ...b, registeredHash: byBit.get(b.id) } : b))
}

// ---------------------------------------------------------------------------
// Reviews (blind, pseudonymous-but-accountable)
// ---------------------------------------------------------------------------
const checklist = (pass: boolean) => [
  { key: 'novelty', label: 'Contribution is novel and clearly stated', passed: pass },
  { key: 'method', label: 'Method is sound and reproducible', passed: pass },
  { key: 'provenance', label: 'Antecedent bits are correctly linked', passed: pass },
  { key: 'ethics', label: 'No ethical / IPR concerns', passed: pass },
  { key: 'clarity', label: 'Claim is scoped and falsifiable', passed: pass },
]

export const seedReviews: Review[] = [
  {
    id: 'rev1',
    bitId: 'b5',
    reviewerCommitment: contentHash('reviewer:p_lukas|bit:b5').slice(0, 24),
    reviewerId: 'p_lukas',
    status: 'accepted',
    checklist: checklist(true),
    comment: 'Map is coherent; capability boundaries are defensible. Accept.',
    stakeRepR: 3,
    earnedRepR: 6,
    earnedPcc: 4,
    createdAt: day(5, 10),
    decidedAt: day(6, 11),
  },
  {
    id: 'rev2',
    bitId: 'b9',
    reviewerCommitment: contentHash('reviewer:p_lukas|bit:b9').slice(0, 24),
    reviewerId: 'p_lukas',
    status: 'pending',
    checklist: checklist(false),
    comment: '',
    stakeRepR: 3,
    earnedRepR: 0,
    earnedPcc: 0,
    createdAt: day(8),
  },
]

// ---------------------------------------------------------------------------
// Governance proposals
// ---------------------------------------------------------------------------
export const seedProposals: Proposal[] = [
  {
    id: 'prop1',
    kind: 'admit_validator',
    title: 'Admit University of Nairobi as a validator node',
    description:
      'Add the University of Nairobi as a consortium validator, giving a low-income member a node and a voice.',
    publicReason:
      'Broadening validator geography reduces single-region control and directly serves the least-advantaged member (a reason acceptable regardless of doctrine).',
    proposerId: 'p_carla',
    createdAt: day(9),
    status: 'open',
    quorum: 30,
    votes: [
      { personaId: 'p_amara', choice: 'for', weight: 6, publicReason: 'Access parity for smaller institutions.' },
      { personaId: 'p_lukas', choice: 'for', weight: 13 },
    ],
  },
  {
    id: 'prop2',
    kind: 'funding',
    title: 'Allocate 8,000 PAY to replication of the capability-map study',
    description: 'Fund an independent replication of b5/b9 from the Replication & validation pool.',
    publicReason:
      'Replication increases trust in the record for everyone; funding it from the common pool spreads risk rather than privatising it.',
    proposerId: 'p_nadia',
    createdAt: day(10, 12),
    status: 'open',
    quorum: 30,
    votes: [
      { personaId: 'p_nadia', choice: 'for', weight: 9 },
      { personaId: 'p_carla', choice: 'abstain', weight: 22, publicReason: 'Admin stays neutral on allocation.' },
    ],
  },
  {
    id: 'prop3',
    kind: 'protocol',
    title: 'Keep REP → GOV conversion quadratic (anti-capture)',
    description: 'Ratify the capped, quadratic-style REP→GOV rule so influence tracks merit, not euros.',
    publicReason:
      'A quadratic cap keeps voting closer to one-person-one-vote, a fairness rule every member can accept.',
    proposerId: 'p_carla',
    createdAt: day(3),
    status: 'passed',
    quorum: 25,
    votes: [
      { personaId: 'p_lukas', choice: 'for', weight: 13 },
      { personaId: 'p_carla', choice: 'for', weight: 22 },
      { personaId: 'p_amara', choice: 'for', weight: 6 },
    ],
  },
]

// ---------------------------------------------------------------------------
// Funding pools & payouts
// ---------------------------------------------------------------------------
export const seedPools: FundingPool[] = [
  {
    id: 'pool1',
    name: 'Core infrastructure pool',
    purpose: 'Servers, replication, backups, API, long-term archiving (the funded commons).',
    balancePay: 45200,
    contributions: { p_lukas: 12000, p_carla: 5000, p_amara: 1200, p_nadia: 27000 },
  },
  {
    id: 'pool2',
    name: 'Replication & validation fund',
    purpose: 'Pays for independent replication and validation of high-reuse bits.',
    balancePay: 12000,
    contributions: { p_nadia: 12000 },
  },
]

export const seedPayouts: PayoutRecord[] = [
  {
    id: 'payout1',
    poolId: 'pool2',
    bitId: 'b5',
    amountPay: 200,
    // distributed by b5's input shares (0.6 / 0.25 / 0.15)
    distribution: { p_amara: 120, p_lukas: 50, p_carla: 30 },
    timestamp: day(12),
  },
]
