import type { LucideIcon } from 'lucide-react'
import {
  Building2,
  FlaskConical,
  GraduationCap,
  Megaphone,
  Wrench,
} from 'lucide-react'

/**
 * Audience templates for the synthesis / template engine.
 *
 * Each audience defines the *tone* and *which fields are surfaced* when the
 * selected ScienceBits are composed into a stakeholder-specific rendering.
 * The base (open-access) templates are marked `free`; branded / premium
 * templates carry a "premium (PAY)" surface — the optional revenue layer that
 * never gates the free view.
 */
export type AudienceKey =
  | 'researcher'
  | 'student'
  | 'public'
  | 'funder'
  | 'practice'

export type AudienceTier = 'free' | 'premium'

export interface Audience {
  key: AudienceKey
  label: string
  /** one-line description of what this rendering surfaces. */
  blurb: string
  /** short tone descriptor shown as a chip on the composed view. */
  tone: string
  icon: LucideIcon
  tier: AudienceTier
  /** copy explaining the access model for this template. */
  accessNote: string
}

export const AUDIENCES: Audience[] = [
  {
    key: 'researcher',
    label: 'Researcher',
    blurb: 'Full claims, method and provenance — the reproducible record.',
    tone: 'Precise · technical',
    icon: FlaskConical,
    tier: 'free',
    accessNote: 'Free — guarantees open access to the results for every peer.',
  },
  {
    key: 'student',
    label: 'Student',
    blurb: 'Plain-language summary with key terms defined.',
    tone: 'Explanatory · plain',
    icon: GraduationCap,
    tier: 'free',
    accessNote: 'Free — the teaching layer stays openly available.',
  },
  {
    key: 'public',
    label: 'Public explainer',
    blurb: 'A short, jargon-free narrative of what was found and why it matters.',
    tone: 'Warm · narrative',
    icon: Megaphone,
    tier: 'free',
    accessNote: 'Free — public understanding is part of the open commons.',
  },
  {
    key: 'funder',
    label: 'Funder impact report',
    blurb: 'Outcomes, reuse counts and the credit split behind each result.',
    tone: 'Outcome-focused · formal',
    icon: Building2,
    tier: 'premium',
    accessNote:
      'Premium (PAY) — a branded impact pack. Optional revenue surface; the underlying bits stay open.',
  },
  {
    key: 'practice',
    label: 'Practice brief',
    blurb: 'Actionable takeaways a practitioner can apply next week.',
    tone: 'Actionable · concise',
    icon: Wrench,
    tier: 'premium',
    accessNote:
      'Premium (PAY) — a branded practitioner deliverable. Optional revenue surface; the underlying bits stay open.',
  },
]

export const audienceByKey = (key: AudienceKey): Audience =>
  AUDIENCES.find((a) => a.key === key) ?? AUDIENCES[0]
