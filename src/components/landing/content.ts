import {
  Award,
  Boxes,
  Coins,
  Eye,
  Globe,
  Landmark,
  Lock,
  type LucideIcon,
  Scale,
  ScrollText,
  Users,
} from 'lucide-react'

/** The fairness problems P1–P6 argued on the pitch page. */
export interface FairnessProblem {
  id: string
  title: string
  body: string
  icon: LucideIcon
  /** which requirements this problem motivates (P→R derivation). */
  fixes: string[]
}

export const PROBLEMS: FairnessProblem[] = [
  {
    id: 'P1',
    title: 'Reputation ≫ innovation',
    body: 'The gatekeeper captures the value of a contribution. A genuinely novel bit is invisible unless it comes attached to an already-prestigious name.',
    icon: Award,
    fixes: ['R1', 'R2'],
  },
  {
    id: 'P2',
    title: 'Access asymmetry',
    body: 'One intermediary controls both the paywall and the gate — deciding who may read and who may publish, and profiting from both.',
    icon: Lock,
    fixes: ['R1', 'R6'],
  },
  {
    id: 'P3',
    title: 'Granularity loss',
    body: 'The unit of record is the whole paper. A method, a dataset or a single claim cannot be cited, versioned or credited on its own.',
    icon: Boxes,
    fixes: ['R3'],
  },
  {
    id: 'P4',
    title: 'Resource & participation barrier',
    body: 'A researcher without funding or reach — "someone in Kenya" — simply cannot enter, however good the work. Ability to pay decides who takes part.',
    icon: Globe,
    fixes: ['R6', 'R5'],
  },
  {
    id: 'P5',
    title: 'Micro-contribution invisibility',
    body: 'Who-did-what dissolves behind a single author block. The person who ran the interviews and the person who wrote the intro look identical.',
    icon: Eye,
    fixes: ['R2', 'R7'],
  },
  {
    id: 'P6',
    title: 'Epistemic & language gatekeeping',
    body: 'The record privileges some languages and formats over others, quietly excluding valid knowledge that does not fit the dominant mould.',
    icon: Users,
    fixes: ['R7', 'R4'],
  },
]

/** The requirements R1–R8 the design must satisfy. */
export interface Requirement {
  id: string
  title: string
  icon: LucideIcon
}

export const REQUIREMENTS: Requirement[] = [
  { id: 'R1', title: 'No single owner of the record', icon: Landmark },
  { id: 'R2', title: 'Every contribution & review attributable; value shared by input', icon: Scale },
  { id: 'R3', title: 'Any bit is first-class, versioned and citable', icon: Boxes },
  { id: 'R4', title: 'Openness & quality kept in balance', icon: ScrollText },
  { id: 'R5', title: 'Low coordination cost', icon: Boxes },
  { id: 'R6', title: 'Publishing not gated by ability to pay', icon: Coins },
  { id: 'R7', title: 'Role-level & multilingual attribution', icon: Users },
  { id: 'R8', title: 'Governance justified by public reasons', icon: Landmark },
]
