import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { contentHash } from '@/lib/hash'
import { ECON } from '@/lib/meta'
import type {
  Bit,
  BitType,
  Block,
  ContributorRole,
  FundingPool,
  MembershipTier,
  PayoutRecord,
  Persona,
  Proposal,
  ProposalKind,
  ProposalStatus,
  Review,
  SplitShare,
  TokenBalances,
  TokenEvent,
  TokenType,
  VoteChoice,
} from '@/types'
import {
  applyRegisteredHashes,
  seedBalances,
  seedBits,
  seedBlocks,
  seedPayouts,
  seedPersonas,
  seedPools,
  seedProposals,
  seedReviews,
  seedTiers,
  seedTokenEvents,
} from './seed'

const clone = <T>(x: T): T => JSON.parse(JSON.stringify(x)) as T
const now = () => new Date().toISOString()
const rid = (p: string) => `${p}_${Math.random().toString(36).slice(2, 8)}`

export interface LedgerState {
  personas: Persona[]
  tiers: MembershipTier[]
  currentPersonaId: string
  bits: Bit[]
  blocks: Block[]
  reviews: Review[]
  proposals: Proposal[]
  pools: FundingPool[]
  payouts: PayoutRecord[]
  balances: Record<string, TokenBalances>
  tokenEvents: TokenEvent[]

  // identity
  setPersona: (id: string) => void
  setMembershipTier: (personaId: string, tierId: string) => void

  // bits / chain
  registerBit: (input: RegisterBitInput) => string
  registerBits: (inputs: RegisterBitInput[]) => string[]
  updateBit: (id: string, patch: Partial<Bit>) => void
  tamperWithBit: (id: string, newBody: string) => void

  // review
  setReviewChecklist: (reviewId: string, key: string, passed: boolean) => void
  setReviewComment: (reviewId: string, comment: string) => void
  decideReview: (reviewId: string, decision: 'accepted' | 'rejected') => void

  // tokens
  mintToken: (personaId: string, token: TokenType, amount: number, reason: string) => void
  burnToken: (personaId: string, token: TokenType, amount: number, reason: string) => void
  convertRepToGov: (personaId: string, repSpent: number) => number

  // governance
  createProposal: (input: CreateProposalInput) => string
  castVote: (
    proposalId: string,
    personaId: string,
    choice: VoteChoice,
    publicReason?: string,
  ) => void

  // funding
  fundPool: (poolId: string, personaId: string, amountPay: number) => void
  payout: (poolId: string, bitId: string, amountPay: number) => void

  resetDemo: () => void
}

export interface RegisterBitInput {
  type: BitType
  title: string
  body: string
  registrantId?: string
  parents?: string[]
  roles?: ContributorRole[]
  languages?: string[]
  license?: string
  splits?: SplitShare[]
  sourcePaper?: string
}

export interface CreateProposalInput {
  kind: ProposalKind
  title: string
  description: string
  publicReason: string
  proposerId?: string
  quorum?: number
}

function freshState() {
  const bits = applyRegisteredHashes(clone(seedBits), seedBlocks)
  return {
    personas: clone(seedPersonas),
    tiers: clone(seedTiers),
    currentPersonaId: 'p_amara',
    bits,
    blocks: clone(seedBlocks),
    reviews: clone(seedReviews),
    proposals: clone(seedProposals),
    pools: clone(seedPools),
    payouts: clone(seedPayouts),
    balances: clone(seedBalances),
    tokenEvents: clone(seedTokenEvents),
  }
}

/** Immutably adjust one persona's balance of one token. */
function adjust(
  balances: Record<string, TokenBalances>,
  personaId: string,
  token: TokenType,
  amount: number,
): Record<string, TokenBalances> {
  const current = balances[personaId] ?? { REP_C: 0, REP_R: 0, GOV: 0, PCC: 0, PAY: 0 }
  return {
    ...balances,
    [personaId]: { ...current, [token]: Math.max(0, +(current[token] + amount).toFixed(2)) },
  }
}

const mkEvent = (
  personaId: string,
  token: TokenType,
  amount: number,
  kind: TokenEvent['kind'],
  reason: string,
  refId?: string,
): TokenEvent => ({ id: rid('te'), personaId, token, amount, kind, reason, refId, timestamp: now() })

function lastHash(blocks: Block[]): string {
  return blocks.length ? blocks[blocks.length - 1].hash : '0'.repeat(64)
}

function makeBlock(bit: Bit, blocks: Block[]): Block {
  const prevHash = lastHash(blocks)
  const hash = contentHash(`${bit.id}|${bit.body}|${bit.registrantId}|${bit.createdAt}`)
  return {
    id: rid('blk'),
    index: blocks.length,
    bitId: bit.id,
    registrantId: bit.registrantId,
    timestamp: bit.createdAt,
    hash,
    prevHash,
    parents: bit.parents,
    roles: bit.roles,
    languages: bit.languages,
  }
}

export const useLedger = create<LedgerState>()(
  persist(
    (set, get) => ({
      ...freshState(),

      setPersona: (id) => set({ currentPersonaId: id }),

      setMembershipTier: (personaId, tierId) =>
        set((s) => ({
          personas: s.personas.map((p) =>
            p.id === personaId ? { ...p, membershipTierId: tierId } : p,
          ),
        })),

      registerBit: (input) => {
        const registrantId = input.registrantId ?? get().currentPersonaId
        const id = rid('b')
        set((s) => {
          const bit: Bit = {
            id,
            type: input.type,
            title: input.title,
            body: input.body,
            registrantId,
            createdAt: now(),
            parents: input.parents ?? [],
            roles: input.roles ?? [{ person: registrantId, role: 'contributed' }],
            languages: input.languages ?? ['en'],
            license: input.license ?? 'CC-BY-4.0',
            splits: input.splits ?? [{ personaId: registrantId, share: 1 }],
            status: 'registered',
            reuseCount: 0,
            sourcePaper: input.sourcePaper,
          }
          const block = makeBlock(bit, s.blocks)
          bit.registeredHash = block.hash

          // bump parents' reuse + reward their registrants (compounding REP-C)
          const parentSet = new Set(bit.parents)
          const bits = s.bits.map((b) =>
            parentSet.has(b.id) ? { ...b, reuseCount: b.reuseCount + 1 } : b,
          )
          let balances = adjust(s.balances, registrantId, 'REP_C', ECON.REP_C_ON_ACCEPT)
          const events: TokenEvent[] = [
            mkEvent(registrantId, 'REP_C', ECON.REP_C_ON_ACCEPT, 'mint', `Registered bit “${bit.title.slice(0, 40)}”`, id),
          ]
          for (const pid of parentSet) {
            const parent = s.bits.find((b) => b.id === pid)
            if (parent) {
              balances = adjust(balances, parent.registrantId, 'REP_C', 3)
              events.push(
                mkEvent(parent.registrantId, 'REP_C', 3, 'mint', `Downstream reuse of “${parent.title.slice(0, 32)}”`, parent.id),
              )
            }
          }
          return {
            bits: [...bits, bit],
            blocks: [...s.blocks, block],
            balances,
            tokenEvents: [...events, ...s.tokenEvents],
          }
        })
        return id
      },

      registerBits: (inputs) => inputs.map((i) => get().registerBit(i)),

      updateBit: (id, patch) =>
        set((s) => ({ bits: s.bits.map((b) => (b.id === id ? { ...b, ...patch } : b)) })),

      tamperWithBit: (id, newBody) =>
        set((s) => ({
          bits: s.bits.map((b) => (b.id === id ? { ...b, body: newBody, tampered: true } : b)),
        })),

      setReviewChecklist: (reviewId, key, passed) =>
        set((s) => ({
          reviews: s.reviews.map((r) =>
            r.id === reviewId
              ? {
                  ...r,
                  status: r.status === 'pending' ? 'in_review' : r.status,
                  checklist: r.checklist.map((c) => (c.key === key ? { ...c, passed } : c)),
                }
              : r,
          ),
        })),

      setReviewComment: (reviewId, comment) =>
        set((s) => ({
          reviews: s.reviews.map((r) => (r.id === reviewId ? { ...r, comment } : r)),
        })),

      decideReview: (reviewId, decision) =>
        set((s) => {
          const review = s.reviews.find((r) => r.id === reviewId)
          if (!review || review.status === 'accepted' || review.status === 'rejected') return {}
          const bit = s.bits.find((b) => b.id === review.bitId)
          const accepted = decision === 'accepted'

          const reviews = s.reviews.map((r) =>
            r.id === reviewId
              ? {
                  ...r,
                  status: decision,
                  decidedAt: now(),
                  earnedRepR: accepted ? ECON.REP_R_ON_REVIEW : 0,
                  earnedPcc: accepted ? ECON.PCC_ON_REVIEW : 0,
                }
              : r,
          )
          if (!accepted) return { reviews }

          // credit the reviewer (REP-R + PCC) and the author (REP-C); put bit on chain.
          let balances = adjust(s.balances, review.reviewerId, 'REP_R', ECON.REP_R_ON_REVIEW)
          balances = adjust(balances, review.reviewerId, 'PCC', ECON.PCC_ON_REVIEW)
          const events: TokenEvent[] = [
            mkEvent(review.reviewerId, 'REP_R', ECON.REP_R_ON_REVIEW, 'mint', `Accepted review of a bit`, reviewId),
            mkEvent(review.reviewerId, 'PCC', ECON.PCC_ON_REVIEW, 'mint', `Capacity earned by accepted review`, reviewId),
          ]
          let bits = s.bits
          let blocks = s.blocks
          if (bit) {
            balances = adjust(balances, bit.registrantId, 'REP_C', ECON.REP_C_ON_ACCEPT)
            events.unshift(
              mkEvent(bit.registrantId, 'REP_C', ECON.REP_C_ON_ACCEPT, 'mint', `Bit “${bit.title.slice(0, 32)}” accepted`, bit.id),
            )
            const needsBlock = !s.blocks.some((bl) => bl.bitId === bit.id)
            const updatedBit: Bit = { ...bit, status: 'accepted' }
            if (needsBlock) {
              const block = makeBlock(updatedBit, s.blocks)
              updatedBit.registeredHash = block.hash
              blocks = [...s.blocks, block]
            }
            bits = s.bits.map((b) => (b.id === bit.id ? updatedBit : b))
          }
          return { reviews, bits, blocks, balances, tokenEvents: [...events, ...s.tokenEvents] }
        }),

      mintToken: (personaId, token, amount, reason) =>
        set((s) => ({
          balances: adjust(s.balances, personaId, token, Math.abs(amount)),
          tokenEvents: [
            mkEvent(personaId, token, Math.abs(amount), 'mint', reason),
            ...s.tokenEvents,
          ],
        })),

      burnToken: (personaId, token, amount, reason) =>
        set((s) => ({
          balances: adjust(s.balances, personaId, token, -Math.abs(amount)),
          tokenEvents: [
            mkEvent(personaId, token, -Math.abs(amount), 'burn', reason),
            ...s.tokenEvents,
          ],
        })),

      convertRepToGov: (personaId, repSpent) => {
        // Quadratic, capped: GOV gained = floor(sqrt(REP spent)). Anti-capture.
        const govGained = Math.floor(Math.sqrt(Math.max(0, repSpent)))
        if (govGained <= 0) return 0
        set((s) => {
          let balances = adjust(s.balances, personaId, 'REP_C', -repSpent)
          balances = adjust(balances, personaId, 'GOV', govGained)
          return {
            balances,
            tokenEvents: [
              mkEvent(personaId, 'REP_C', -repSpent, 'convert', `Converted ${repSpent} REP → ${govGained} GOV (quadratic cap)`),
              mkEvent(personaId, 'GOV', govGained, 'convert', `Gained ${govGained} GOV from REP (quadratic cap)`),
              ...s.tokenEvents,
            ],
          }
        })
        return govGained
      },

      createProposal: (input) => {
        const id = rid('prop')
        set((s) => ({
          proposals: [
            {
              id,
              kind: input.kind,
              title: input.title,
              description: input.description,
              publicReason: input.publicReason,
              proposerId: input.proposerId ?? s.currentPersonaId,
              createdAt: now(),
              status: 'open',
              quorum: input.quorum ?? 30,
              votes: [],
            },
            ...s.proposals,
          ],
        }))
        return id
      },

      castVote: (proposalId, personaId, choice, publicReason) =>
        set((s) => {
          const weight = s.balances[personaId]?.GOV ?? 0
          const proposals = s.proposals.map((p) => {
            if (p.id !== proposalId) return p
            const votes = [
              ...p.votes.filter((v) => v.personaId !== personaId),
              { personaId, choice, weight, publicReason },
            ]
            const forW = votes.filter((v) => v.choice === 'for').reduce((a, v) => a + v.weight, 0)
            const status: ProposalStatus =
              forW >= p.quorum ? 'passed' : p.status === 'passed' ? 'open' : p.status
            return { ...p, votes, status }
          })
          return { proposals }
        }),

      fundPool: (poolId, personaId, amountPay) =>
        set((s) => {
          const bal = s.balances[personaId]?.PAY ?? 0
          const amt = Math.min(amountPay, bal)
          if (amt <= 0) return {}
          const pools = s.pools.map((p) =>
            p.id === poolId
              ? {
                  ...p,
                  balancePay: p.balancePay + amt,
                  contributions: {
                    ...p.contributions,
                    [personaId]: (p.contributions[personaId] ?? 0) + amt,
                  },
                }
              : p,
          )
          return {
            pools,
            balances: adjust(s.balances, personaId, 'PAY', -amt),
            tokenEvents: [
              mkEvent(personaId, 'PAY', -amt, 'pay', `Funded pool`, poolId),
              ...s.tokenEvents,
            ],
          }
        }),

      payout: (poolId, bitId, amountPay) =>
        set((s) => {
          const pool = s.pools.find((p) => p.id === poolId)
          const bit = s.bits.find((b) => b.id === bitId)
          if (!pool || !bit) return {}
          const amt = Math.min(amountPay, pool.balancePay)
          if (amt <= 0) return {}
          const net = +(amt * (1 - ECON.OPERATING_FEE)).toFixed(2)

          let balances = s.balances
          const distribution: Record<string, number> = {}
          const events: TokenEvent[] = []
          for (const sh of bit.splits) {
            const share = +(net * sh.share).toFixed(2)
            distribution[sh.personaId] = share
            balances = adjust(balances, sh.personaId, 'PAY', share)
            events.push(
              mkEvent(sh.personaId, 'PAY', share, 'pay', `Payout by ${Math.round(sh.share * 100)}% input share of “${bit.title.slice(0, 24)}”`, bitId),
            )
          }
          const pools = s.pools.map((p) =>
            p.id === poolId ? { ...p, balancePay: p.balancePay - amt } : p,
          )
          const record: PayoutRecord = {
            id: rid('payout'),
            poolId,
            bitId,
            amountPay: net,
            distribution,
            timestamp: now(),
          }
          return {
            pools,
            balances,
            payouts: [record, ...s.payouts],
            tokenEvents: [...events, ...s.tokenEvents],
          }
        }),

      resetDemo: () => set(freshState()),
    }),
    {
      name: 'sciencetree-ledger-v1',
      storage: createJSONStorage(() => localStorage),
      version: 1,
    },
  ),
)

// ---------------------------------------------------------------------------
// Plain selector helpers (safe to import anywhere; do not modify).
// ---------------------------------------------------------------------------
export const personaById = (s: LedgerState, id: string) => s.personas.find((p) => p.id === id)
export const bitById = (s: LedgerState, id: string) => s.bits.find((b) => b.id === id)
export const currentPersona = (s: LedgerState) =>
  s.personas.find((p) => p.id === s.currentPersonaId) ?? s.personas[0]
export const balancesOf = (s: LedgerState, id: string): TokenBalances =>
  s.balances[id] ?? { REP_C: 0, REP_R: 0, GOV: 0, PCC: 0, PAY: 0 }
export const tierById = (s: LedgerState, id: string) => s.tiers.find((t) => t.id === id)
