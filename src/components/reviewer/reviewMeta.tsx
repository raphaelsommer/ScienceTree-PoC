import type { ReactNode } from 'react'
import { CheckCircle2, Clock, Loader2, XCircle } from 'lucide-react'
import type { ReviewStatus } from '@/types'

/** Presentation metadata for a review's status. */
export const REVIEW_STATUS_META: Record<
  ReviewStatus,
  { label: string; color: 'slate' | 'brand' | 'green' | 'amber' | 'red'; icon: ReactNode }
> = {
  pending: { label: 'Pending', color: 'amber', icon: <Clock size={13} /> },
  in_review: { label: 'In review', color: 'brand', icon: <Loader2 size={13} /> },
  accepted: { label: 'Accepted', color: 'green', icon: <CheckCircle2 size={13} /> },
  rejected: { label: 'Rejected', color: 'red', icon: <XCircle size={13} /> },
}

/** How many checklist items have passed, as {passed,total}. */
export function checklistProgress(checklist: { passed: boolean }[]) {
  const passed = checklist.filter((c) => c.passed).length
  return { passed, total: checklist.length }
}
