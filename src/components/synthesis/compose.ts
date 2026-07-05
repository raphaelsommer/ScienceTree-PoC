import type { Bit, BitType, Persona } from '@/types'
import { BIT_TYPE_META } from '@/lib/meta'
import type { AudienceKey } from './audiences'

/**
 * Deterministic template engine.
 *
 * Given a set of selected bits (+ a persona lookup for credit) and an audience,
 * `compose()` produces an audience-specific rendering: which fields are
 * surfaced and the tone differ per audience, but the text is generated purely
 * from the bits' own titles / bodies / metadata — no external API, no
 * randomness. It reads the bit graph and writes nothing to the ledger.
 */

export interface ComposedSection {
  /** short heading for the section. */
  heading: string
  /** paragraph body; may be empty when `items`/`credits` carry the content. */
  body?: string
  /** bullet list (takeaways, key terms, provenance chain…). */
  items?: string[]
  /** bit ids referenced by this section, for cross-linking. */
  refs?: string[]
  /** credit-split rows (funder view). */
  credits?: { name: string; share: number; bitTitle: string }[]
  /** optional stat pills (funder view). */
  stats?: { label: string; value: string }[]
}

export interface Composed {
  title: string
  /** one-line standfirst under the title. */
  standfirst: string
  sections: ComposedSection[]
}

// ---------------------------------------------------------------------------
// Small text helpers (deterministic)
// ---------------------------------------------------------------------------

/** First sentence of a body (falls back to the whole trimmed body). */
function firstSentence(text: string): string {
  const m = text.match(/[^.!?]+[.!?]/)
  return (m ? m[0] : text).trim()
}

/** Lower-case the leading character (for mid-sentence splicing). */
function lowerFirst(s: string): string {
  return s ? s.charAt(0).toLowerCase() + s.slice(1) : s
}

/** Ensure a string ends with sentence punctuation. */
function period(s: string): string {
  const t = s.trim()
  return /[.!?]$/.test(t) ? t : `${t}.`
}

const bitsOfType = (bits: Bit[], type: BitType) => bits.filter((b) => b.type === type)

/** Order bits by their intrinsic pipeline stage, then by given order. */
const STAGE_ORDER: BitType[] = [
  'proposal',
  'theory',
  'method',
  'data',
  'result',
  'claim',
  'discussion',
]
function byStage(bits: Bit[]): Bit[] {
  return [...bits].sort(
    (a, b) => STAGE_ORDER.indexOf(a.type) - STAGE_ORDER.indexOf(b.type),
  )
}

function labelOf(type: BitType): string {
  return BIT_TYPE_META[type].label
}

// ---------------------------------------------------------------------------
// Audience renderers
// ---------------------------------------------------------------------------

function headline(bits: Bit[]): string {
  const ordered = byStage(bits)
  const result = ordered.find((b) => b.type === 'result')
  const claim = ordered.find((b) => b.type === 'claim')
  const proposal = ordered.find((b) => b.type === 'proposal')
  return (result ?? claim ?? proposal ?? ordered[0]).title
}

function composeResearcher(bits: Bit[], personaName: (id: string) => string): Composed {
  const ordered = byStage(bits)
  const claims = [...bitsOfType(bits, 'claim'), ...bitsOfType(bits, 'result')]
  const methods = [...bitsOfType(bits, 'method'), ...bitsOfType(bits, 'data')]
  const theory = bitsOfType(bits, 'theory')

  const sections: ComposedSection[] = []

  const claimText = claims.length
    ? claims.map((b) => period(firstSentence(b.body))).join(' ')
    : ordered.map((b) => period(firstSentence(b.body))).join(' ')
  sections.push({
    heading: 'Claims & results',
    body: claimText,
    refs: (claims.length ? claims : ordered).map((b) => b.id),
  })

  if (theory.length) {
    sections.push({
      heading: 'Theoretical grounding',
      body: theory.map((b) => period(b.body)).join(' '),
      refs: theory.map((b) => b.id),
    })
  }

  if (methods.length) {
    sections.push({
      heading: 'Method & data',
      items: methods.map((b) => `${labelOf(b.type)}: ${b.title} — ${period(firstSentence(b.body))}`),
      refs: methods.map((b) => b.id),
    })
  }

  sections.push({
    heading: 'Provenance & attribution',
    items: ordered.map((b) => {
      const who = b.roles.map((r) => `${personaName(r.person)} (${r.role})`).join(', ')
      const chain = b.parents.length ? ` · builds on ${b.parents.join(', ')}` : ' · root bit'
      return `${b.id} · ${labelOf(b.type)}${chain} — ${who}`
    }),
    refs: ordered.map((b) => b.id),
  })

  return {
    title: headline(bits),
    standfirst: `Full technical record composed from ${bits.length} first-class ScienceBit${
      bits.length === 1 ? '' : 's'
    } — claims, method and provenance preserved.`,
    sections,
  }
}

/** Extract candidate "key terms" deterministically from titles. */
function keyTerms(bits: Bit[]): string[] {
  const STOP = new Set([
    'the', 'a', 'an', 'of', 'to', 'and', 'for', 'in', 'on', 'is', 'are', 'be',
    'that', 'this', 'with', 'from', 'as', 'by', 'into', 'across', 'their', 'its',
    'we', 'they', 'them', 'needed', 'used', 'via', 'per', 'each', 'more', 'than',
  ])
  const seen = new Set<string>()
  const terms: string[] = []
  for (const b of byStage(bits)) {
    // pick the longest word in the title as an anchor term, plus notable phrases.
    const words = b.title.toLowerCase().replace(/[^a-z\s-]/g, '').split(/\s+/)
    const anchor = words
      .filter((w) => w.length > 4 && !STOP.has(w))
      .sort((a, b2) => b2.length - a.length)[0]
    if (anchor && !seen.has(anchor)) {
      seen.add(anchor)
      terms.push(anchor)
    }
  }
  return terms.slice(0, 6)
}

function composeStudent(bits: Bit[]): Composed {
  const ordered = byStage(bits)
  const proposal = ordered.find((b) => b.type === 'proposal')
  const result = ordered.find((b) => b.type === 'result' || b.type === 'claim')

  const summaryParts: string[] = []
  if (proposal) {
    summaryParts.push(`The starting question: ${lowerFirst(firstSentence(proposal.body))}`)
  }
  if (result) {
    summaryParts.push(`What was found: ${lowerFirst(firstSentence(result.body))}`)
  }
  if (!summaryParts.length) {
    summaryParts.push(ordered.map((b) => period(firstSentence(b.body))).join(' '))
  }

  const sections: ComposedSection[] = [
    {
      heading: 'In plain language',
      body: summaryParts.map(period).join(' '),
      refs: [proposal?.id, result?.id].filter(Boolean) as string[],
    },
    {
      heading: 'Step by step',
      items: ordered.map((b) => `${labelOf(b.type)} — ${b.title}`),
      refs: ordered.map((b) => b.id),
    },
  ]

  const terms = keyTerms(bits)
  if (terms.length) {
    sections.push({
      heading: 'Key terms',
      items: terms.map((t) => t.charAt(0).toUpperCase() + t.slice(1)),
    })
  }

  return {
    title: `Study notes — ${headline(bits)}`,
    standfirst: 'A plain-language walk-through of the same work, with the key terms called out.',
    sections,
  }
}

function composePublic(bits: Bit[]): Composed {
  const ordered = byStage(bits)
  const proposal = ordered.find((b) => b.type === 'proposal')
  const result = ordered.find((b) => b.type === 'result' || b.type === 'claim')
  const discussion = ordered.find((b) => b.type === 'discussion')

  const beats: string[] = []
  if (proposal) beats.push(`Researchers set out because ${lowerFirst(firstSentence(proposal.body))}`)
  if (result) beats.push(`Working through the evidence, they found that ${lowerFirst(firstSentence(result.body))}`)
  if (discussion) beats.push(`Why it matters: ${lowerFirst(firstSentence(discussion.body))}`)
  if (!beats.length) beats.push(ordered.map((b) => firstSentence(b.body)).join(' '))

  return {
    title: headline(bits),
    standfirst: 'A short, jargon-free story of what the researchers did and why it matters.',
    sections: [
      {
        heading: 'The story',
        body: beats.map(period).join(' '),
        refs: [proposal?.id, result?.id, discussion?.id].filter(Boolean) as string[],
      },
    ],
  }
}

function composeFunder(bits: Bit[], personaName: (id: string) => string): Composed {
  const ordered = byStage(bits)
  const results = [...bitsOfType(bits, 'result'), ...bitsOfType(bits, 'claim')]
  const totalReuse = bits.reduce((sum, b) => sum + b.reuseCount, 0)
  const accepted = bits.filter((b) => b.status === 'accepted').length

  const outcomes = (results.length ? results : ordered).map(
    (b) => `${b.title} — ${period(firstSentence(b.body))}`,
  )

  // credit split rows: every (persona, share) pair across the selected bits.
  const credits: NonNullable<ComposedSection['credits']> = []
  for (const b of ordered) {
    for (const sh of b.splits) {
      credits.push({ name: personaName(sh.personaId), share: sh.share, bitTitle: b.title })
    }
  }

  return {
    title: `Impact report — ${headline(bits)}`,
    standfirst: 'Outcomes delivered, how widely the work is reused, and exactly who earned the credit.',
    sections: [
      {
        heading: 'At a glance',
        stats: [
          { label: 'Bits in scope', value: String(bits.length) },
          { label: 'Accepted on-chain', value: `${accepted}/${bits.length}` },
          { label: 'Downstream reuses', value: String(totalReuse) },
        ],
      },
      {
        heading: 'Outcomes delivered',
        items: outcomes,
        refs: (results.length ? results : ordered).map((b) => b.id),
      },
      {
        heading: 'Credit split (by input share)',
        credits,
      },
    ],
  }
}

function composePractice(bits: Bit[]): Composed {
  const ordered = byStage(bits)
  const actionable = [
    ...bitsOfType(bits, 'claim'),
    ...bitsOfType(bits, 'result'),
    ...bitsOfType(bits, 'method'),
  ]
  const source = actionable.length ? actionable : ordered

  const takeaways = source.map((b) => period(firstSentence(b.body)))
  const tools = [...bitsOfType(bits, 'method'), ...bitsOfType(bits, 'data')]

  const sections: ComposedSection[] = [
    {
      heading: 'What to do',
      items: takeaways,
      refs: source.map((b) => b.id),
    },
  ]
  if (tools.length) {
    sections.push({
      heading: 'Reusable tools & instruments',
      items: tools.map((b) => `${b.title} (${labelOf(b.type)})`),
      refs: tools.map((b) => b.id),
    })
  }

  return {
    title: `Practice brief — ${headline(bits)}`,
    standfirst: 'The actionable core, stripped to what a practitioner can apply next week.',
    sections,
  }
}

// ---------------------------------------------------------------------------
// Entry point
// ---------------------------------------------------------------------------

export function compose(
  audience: AudienceKey,
  bits: Bit[],
  personas: Persona[],
): Composed | null {
  if (bits.length === 0) return null
  const nameOf = (id: string) => personas.find((p) => p.id === id)?.name ?? id

  switch (audience) {
    case 'researcher':
      return composeResearcher(bits, nameOf)
    case 'student':
      return composeStudent(bits)
    case 'public':
      return composePublic(bits)
    case 'funder':
      return composeFunder(bits, nameOf)
    case 'practice':
      return composePractice(bits)
    default:
      return composeResearcher(bits, nameOf)
  }
}
