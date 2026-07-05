import type { SplitBit } from '@/services/splitter'

/**
 * Pre-baked "AI split" of the bundled sample paper:
 *   Bisswang, Petrik, Richter & Zimmermann (2025),
 *   "A Business Capability Map for Data-Value Creation", Information Systems Management.
 *
 * These ScienceBits were produced offline from the real article text so that
 * "Load sample paper" always works — no API key and no network needed. Roles are
 * attributed to the real authors to showcase person+role metadata (P5/R7).
 */
export const SAMPLE_PAPER = {
  title: 'A Business Capability Map for Data-Value Creation',
  authors: 'Bisswang, Petrik, Richter & Zimmermann',
  venue: 'Information Systems Management (2025)',
  doi: '10.1080/10580530.2025.2506368',
  fileName: 'bisswang_2025_BusinessCapabilityMap.pdf',
}

export const SAMPLE_SPLIT: SplitBit[] = [
  {
    type: 'proposal',
    title: 'Gap: the capabilities needed to create value from data are under-specified',
    body: 'Current research and consulting focus mainly on data strategy or technology adoption, while translating data strategy into actionable, operational capabilities is under-studied. No comprehensive set of business capabilities for data-value creation yet exists.',
    roles: [{ person: 'N. Bisswang', role: 'conceived' }],
    languages: ['en'],
  },
  {
    type: 'theory',
    title: 'Business capabilities bridge data strategy and operational implementation',
    body: 'Following TOGAF, a business capability bundles resources, processes, roles and information. BCs act as a unified language between business and IT, translating corporate strategy into operational implementation.',
    roles: [
      { person: 'S. Richter', role: 'theorised' },
      { person: 'A. Zimmermann', role: 'framed' },
    ],
    languages: ['en'],
  },
  {
    type: 'method',
    title: 'Design-science method: structured literature review + expert interviews',
    body: 'A two-stage design-science approach: a systematic literature review derives theory-based business capabilities, which are then evaluated and extended through ten semi-structured expert interviews grounded in real-world practice.',
    roles: [{ person: 'N. Bisswang', role: 'designed-study' }],
    languages: ['en'],
  },
  {
    type: 'data',
    title: 'Requirements catalogue for well-formed business capabilities',
    body: 'A verifiable requirements set used to assess candidate BCs — e.g. name and definition match precisely, BCs are unique and non-redundant, and BCs can be structured hierarchically — each verified via expert interviews.',
    roles: [{ person: 'D. Petrik', role: 'compiled-instrument' }],
    languages: ['en'],
  },
  {
    type: 'result',
    title: 'Systematic literature review yields 24 theory-based capabilities',
    body: 'Stage 1, the systematic literature review, synthesises 24 candidate business capabilities for data-value creation from prior work.',
    roles: [
      { person: 'N. Bisswang', role: 'analysed' },
      { person: 'D. Petrik', role: 'screened-literature' },
    ],
    languages: ['en'],
  },
  {
    type: 'result',
    title: 'Expert interviews refine the set to 34 capabilities',
    body: 'Ten expert interviews confirm 15 of the 24 theory-based BCs, reject some as not yet necessary, modify others, and add expert-suggested BCs — yielding a final set of 34.',
    roles: [
      { person: 'N. Bisswang', role: 'ran-interviews' },
      { person: 'S. Richter', role: 'coded-analysis' },
    ],
    languages: ['en'],
  },
  {
    type: 'result',
    title: 'A business capability map organising 34 BCs for data-value creation',
    body: 'The 34 business capabilities are organised into a hierarchical business capability map — the study’s core artifact — spanning strategic, governance, data and delivery concerns.',
    roles: [
      { person: 'N. Bisswang', role: 'analysed' },
      { person: 'A. Zimmermann', role: 'structured-artifact' },
    ],
    languages: ['en'],
  },
  {
    type: 'result',
    title: 'Illustrative demonstration at a German vacuum-handling manufacturer',
    body: 'The BCM was applied to two data-value projects at a leading component and system manufacturer. Project managers rated 29 of 34 BCs useful (85.3%) in the first project and 33 of 34 in the second.',
    roles: [{ person: 'S. Richter', role: 'evaluated' }],
    languages: ['en'],
  },
  {
    type: 'discussion',
    title: 'The capability map as a boundary tool between business and IT',
    body: 'The study contributes to the literature on business capabilities and equips practitioners to develop BCs for data-value projects. Limitations: it is exploratory, demonstrated on two projects in a single (non-regulated) domain.',
    roles: [
      { person: 'A. Zimmermann', role: 'wrote' },
      { person: 'N. Bisswang', role: 'wrote' },
    ],
    languages: ['en'],
  },
]
