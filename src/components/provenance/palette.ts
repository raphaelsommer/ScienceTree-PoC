import type { BitType } from '@/types'

/**
 * Concrete accent hex per bit type, derived from the shared tailwind palette
 * (see tailwind.config.ts). ReactFlow nodes/edges need real colour values for
 * inline SVG/border styling, whereas BIT_TYPE_META exposes tailwind classes.
 * Kept in lock-step with BIT_TYPE_META so the legend and graph agree.
 */
export const BIT_TYPE_HEX: Record<BitType, string> = {
  proposal: '#224e63', // brand-700
  theory: '#6941C6', // gov
  method: '#2E6E8E', // org
  data: '#C9822B', // pcc
  claim: '#B5432F', // problem
  result: '#3E7C4F', // repc
  discussion: '#475569', // slate-600
}
