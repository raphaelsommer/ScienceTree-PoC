import type { BitType, TokenType } from '@/types'

/** Which side of the "merit / money membrane" a token sits on. */
export type TokenSide = 'merit' | 'money'

export interface TokenMeta {
  key: TokenType
  label: string
  short: string
  side: TokenSide
  soulbound: boolean
  purchasable: boolean
  /** tailwind text/bg colour tokens defined in tailwind.config.ts */
  color: string
  bg: string
  ring: string
  description: string
}

export const TOKEN_META: Record<TokenType, TokenMeta> = {
  REP_C: {
    key: 'REP_C',
    label: 'Contribution reputation',
    short: 'REP-C',
    side: 'merit',
    soulbound: true,
    purchasable: false,
    color: 'text-repc',
    bg: 'bg-repc/10',
    ring: 'ring-repc/30',
    description:
      'Soulbound, non-spendable. Minted when a bit is accepted or reused; weighted by downstream reuse.',
  },
  REP_R: {
    key: 'REP_R',
    label: 'Review reputation',
    short: 'REP-R',
    side: 'merit',
    soulbound: true,
    purchasable: false,
    color: 'text-repr',
    bg: 'bg-repr/10',
    ring: 'ring-repr/30',
    description:
      'Separate soulbound ledger for reviewing work, so reviewing is visibly creditable — you cannot look prestigious by only publishing.',
  },
  GOV: {
    key: 'GOV',
    label: 'Governance token',
    short: 'GOV',
    side: 'merit',
    soulbound: false,
    purchasable: false,
    color: 'text-gov',
    bg: 'bg-gov/10',
    ring: 'ring-gov/30',
    description:
      'Voting power. Convertible from REP under a capped, quadratic-style rule so influence tracks earned merit — not euros.',
  },
  PCC: {
    key: 'PCC',
    label: 'Publishing-capacity credit',
    short: 'PCC',
    side: 'merit',
    soulbound: true,
    purchasable: false,
    color: 'text-pcc',
    bg: 'bg-pcc/10',
    ring: 'ring-pcc/30',
    description:
      'Earned — never bought — quota to publish/store more. Minted by accepted reviews, curation and useful reuse. Caps: ≤10% (review), ≤5% (onboarding) over base.',
  },
  PAY: {
    key: 'PAY',
    label: 'Value token',
    short: 'PAY',
    side: 'money',
    soulbound: false,
    purchasable: true,
    color: 'text-pay',
    bg: 'bg-pay/10',
    ring: 'ring-pay/30',
    description:
      'The only fungible, fiat-connected token. Funds the commons and is split by input share. PAY buys neither REP nor PCC.',
  },
}

export const TOKEN_ORDER: TokenType[] = ['REP_C', 'REP_R', 'GOV', 'PCC', 'PAY']

export interface BitTypeMeta {
  key: BitType
  label: string
  color: string
  bg: string
}

export const BIT_TYPE_META: Record<BitType, BitTypeMeta> = {
  proposal: { key: 'proposal', label: 'Proposal', color: 'text-brand-700', bg: 'bg-brand-100' },
  theory: { key: 'theory', label: 'Theory / Model', color: 'text-gov', bg: 'bg-gov/10' },
  method: { key: 'method', label: 'Method', color: 'text-org', bg: 'bg-org/10' },
  data: { key: 'data', label: 'Data / Instrument', color: 'text-pcc', bg: 'bg-pcc/10' },
  claim: { key: 'claim', label: 'Claim', color: 'text-problem', bg: 'bg-problem/10' },
  result: { key: 'result', label: 'Result', color: 'text-repc', bg: 'bg-repc/10' },
  discussion: {
    key: 'discussion',
    label: 'Discussion',
    color: 'text-slate-600',
    bg: 'bg-slate-100',
  },
}

/** Economic constants from §5b of the architecture doc. */
export const ECON = {
  /** flat base publishing capacity (PCC) every member gets. */
  BASE_CAPACITY: 100,
  /** review-earned capacity may exceed base by at most this fraction. */
  REVIEW_CAP: 0.1,
  /** onboarding a new institution grants the inviter at most this over base. */
  ONBOARDING_CAP: 0.05,
  /** REP-C minted when a bit is accepted. */
  REP_C_ON_ACCEPT: 10,
  /** REP-R minted for an accepted/validated review. */
  REP_R_ON_REVIEW: 6,
  /** PCC minted by the same acceptance signal that releases REP-R. */
  PCC_ON_REVIEW: 4,
  /** operating fee ScienceTree itself takes from PAY inflows. */
  OPERATING_FEE: 0.05,
}
