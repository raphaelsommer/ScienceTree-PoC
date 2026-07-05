import {
  Banknote,
  Boxes,
  ClipboardCheck,
  Coins,
  GitFork,
  Home,
  Landmark,
  Layers,
  Upload,
  Wallet,
} from 'lucide-react'
import type { ReactNode } from 'react'

export interface NavItem {
  path: string
  label: string
  icon: ReactNode
  group: string
  /** short hint shown in tooltips / landing cards. */
  hint: string
}

const s = 18

/** Single source of truth for the sidebar. Workers own the page bodies, not this. */
export const NAV: NavItem[] = [
  { path: '/', label: 'Overview', icon: <Home size={s} />, group: 'Start', hint: 'The pitch: why ScienceTree.' },
  { path: '/wallet', label: 'My wallet', icon: <Wallet size={s} />, group: 'Start', hint: 'Your identity, tokens and history.' },

  { path: '/publisher', label: 'Publish', icon: <Upload size={s} />, group: 'Contribute', hint: 'Upload a PDF → ScienceBits → register.' },
  { path: '/provenance', label: 'Provenance', icon: <GitFork size={s} />, group: 'Contribute', hint: 'The derivation / citation DAG.' },
  { path: '/ledger', label: 'Ledger', icon: <Boxes size={s} />, group: 'Contribute', hint: 'Blocks, hashes, tamper-evidence.' },

  { path: '/review', label: 'Review', icon: <ClipboardCheck size={s} />, group: 'Assure', hint: 'Blind review queue & checklist.' },
  { path: '/governance', label: 'Governance', icon: <Landmark size={s} />, group: 'Assure', hint: 'Proposals & public-reason votes.' },

  { path: '/tokens', label: 'Tokens', icon: <Coins size={s} />, group: 'Economy', hint: 'The merit ↔ money membrane.' },
  { path: '/funding', label: 'Funding', icon: <Banknote size={s} />, group: 'Economy', hint: 'Means-based fees & payout splits.' },
  { path: '/synthesis', label: 'Synthesis', icon: <Layers size={s} />, group: 'Economy', hint: 'Audience views from the bit graph.' },
]

export const NAV_GROUPS = ['Start', 'Contribute', 'Assure', 'Economy']
