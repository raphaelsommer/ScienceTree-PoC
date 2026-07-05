import type { LedgerState } from '@/store/ledger'
import type { Bit } from '@/types'

/** Format a PAY amount with thousands separators, no decimals unless needed. */
export function fmtPay(n: number): string {
  const rounded = Math.round(n * 100) / 100
  return Number.isInteger(rounded)
    ? rounded.toLocaleString('en-US')
    : rounded.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

/** Short display label for a bit ("b5 · title…"). */
export function bitLabel(b: Bit, max = 44): string {
  const t = b.title.length > max ? `${b.title.slice(0, max - 1)}…` : b.title
  return `${b.id} · ${t}`
}

/** Total PAY currently pooled across all funding pools (drives the summary stat). */
export function totalPayInPools(s: LedgerState): number {
  return s.pools.reduce((sum, p) => sum + p.balancePay, 0)
}
