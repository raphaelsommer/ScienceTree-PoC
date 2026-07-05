/**
 * Shared domain model for the ScienceTree PoC.
 * WORKERS: import these types — do not modify this file.
 */

// ---------------------------------------------------------------------------
// People & institutions
// ---------------------------------------------------------------------------
export type PersonaRole = 'contributor' | 'reviewer' | 'admin' | 'funder'

export interface Persona {
  id: string
  name: string
  orcid: string
  institution: string
  country: string
  /** Primary role — drives the persona switcher, but every view is reachable. */
  role: PersonaRole
  /** tailwind bg-* accent for avatars, e.g. 'bg-brand-500'. */
  accent: string
  initials: string
  /** id of the persona's MembershipTier (means-based fee). */
  membershipTierId: string
  bio?: string
}

export interface MembershipTier {
  id: string
  label: string
  /** Annual consortium fee in PAY (means-based; lower for low-income members). */
  feePayPerYear: number
  description: string
}

// ---------------------------------------------------------------------------
// ScienceBits & provenance
// ---------------------------------------------------------------------------
export type BitType =
  | 'proposal'
  | 'theory'
  | 'method'
  | 'data'
  | 'claim'
  | 'result'
  | 'discussion'

export type BitStatus = 'draft' | 'registered' | 'under_review' | 'accepted'

/** Typed person+role attribution (answers "who did which part", P5/R7). */
export interface ContributorRole {
  /** personaId if known, else a free-text name. */
  person: string
  /** e.g. conceived, ran-interviews, analysed, wrote, reviewed. */
  role: string
}

/** Proportional input share of a composite output (DP-3). */
export interface SplitShare {
  personaId: string
  /** 0..1 — shares of a bit's credit / payout sum to 1. */
  share: number
}

export interface Bit {
  id: string
  type: BitType
  title: string
  body: string
  registrantId: string
  createdAt: string
  /** ids of antecedent bits this one builds on (the version/derivation DAG). */
  parents: string[]
  roles: ContributorRole[]
  languages: string[]
  license: string
  splits: SplitShare[]
  status: BitStatus
  /** how many later bits cite this one (drives compounding REP-C). */
  reuseCount: number
  /** provenance of where the bit came from, e.g. an uploaded paper title. */
  sourcePaper?: string
  /** content hash written on-chain at registration time. */
  registeredHash?: string
  /** true once the demo "tampers" with the body so hash != registeredHash. */
  tampered?: boolean
}

// ---------------------------------------------------------------------------
// The (mock) chain
// ---------------------------------------------------------------------------
export interface Block {
  id: string
  index: number
  bitId: string
  registrantId: string
  timestamp: string
  hash: string
  prevHash: string
  parents: string[]
  roles: ContributorRole[]
  languages: string[]
}

// ---------------------------------------------------------------------------
// Peer review (blind, pseudonymous-but-accountable)
// ---------------------------------------------------------------------------
export type ReviewStatus = 'pending' | 'in_review' | 'accepted' | 'rejected'

export interface ChecklistItem {
  key: string
  label: string
  passed: boolean
}

export interface Review {
  id: string
  bitId: string
  /** cryptographic commitment shown to the author instead of the reviewer's name. */
  reviewerCommitment: string
  /** the real reviewer persona — hidden from the author, used to credit REP-R. */
  reviewerId: string
  status: ReviewStatus
  checklist: ChecklistItem[]
  comment: string
  /** REP-R staked while reviewing and earned on an accepted/validated review. */
  stakeRepR: number
  earnedRepR: number
  /** PCC minted by the same acceptance signal (capacity, earned not bought). */
  earnedPcc: number
  createdAt: string
  decidedAt?: string
}

// ---------------------------------------------------------------------------
// Governance
// ---------------------------------------------------------------------------
export type ProposalKind = 'admit_validator' | 'protocol' | 'funding' | 'membership_tier'
export type ProposalStatus = 'open' | 'passed' | 'rejected'
export type VoteChoice = 'for' | 'against' | 'abstain'

export interface Vote {
  personaId: string
  choice: VoteChoice
  /** GOV weight applied (token-weighted, but REP->GOV is capped/quadratic). */
  weight: number
  publicReason?: string
}

export interface Proposal {
  id: string
  kind: ProposalKind
  title: string
  description: string
  /** R8: mandatory public-reason justification every member could accept. */
  publicReason: string
  proposerId: string
  createdAt: string
  status: ProposalStatus
  votes: Vote[]
  /** GOV weight needed to pass. */
  quorum: number
}

// ---------------------------------------------------------------------------
// Tokens & money
// ---------------------------------------------------------------------------
export type TokenType = 'REP_C' | 'REP_R' | 'GOV' | 'PCC' | 'PAY'

export type TokenBalances = Record<TokenType, number>

export type TokenEventKind = 'mint' | 'burn' | 'convert' | 'pay' | 'transfer'

export interface TokenEvent {
  id: string
  personaId: string
  token: TokenType
  /** signed amount (+mint / -burn). */
  amount: number
  kind: TokenEventKind
  reason: string
  refId?: string
  timestamp: string
}

// ---------------------------------------------------------------------------
// Funding & payouts
// ---------------------------------------------------------------------------
export interface FundingPool {
  id: string
  name: string
  purpose: string
  balancePay: number
  /** personaId -> total PAY contributed. */
  contributions: Record<string, number>
}

export interface PayoutRecord {
  id: string
  poolId: string
  bitId: string
  amountPay: number
  /** personaId -> PAY received, distributed by input share. */
  distribution: Record<string, number>
  timestamp: string
}
