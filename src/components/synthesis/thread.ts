import type { Bit } from '@/types'

/**
 * Thread = a root bit + everything downstream of it in the provenance DAG
 * (i.e. all bits reachable by following the `parents` edges backwards).
 *
 * `parents` points from a bit to its antecedents, so a descendant is any bit
 * whose ancestor-set contains the root. We walk that closure deterministically.
 */
export function descendantsOf(rootId: string, bits: Bit[]): Set<string> {
  const included = new Set<string>([rootId])
  // Iterate to a fixed point: a bit joins the thread once any parent is in it.
  let changed = true
  while (changed) {
    changed = false
    for (const b of bits) {
      if (included.has(b.id)) continue
      if (b.parents.some((p) => included.has(p))) {
        included.add(b.id)
        changed = true
      }
    }
  }
  return included
}

/** Return the thread (root + descendants) as bits, preserving `bits` order. */
export function threadBits(rootId: string, bits: Bit[]): Bit[] {
  const ids = descendantsOf(rootId, bits)
  return bits.filter((b) => ids.has(b.id))
}

/** Candidate roots: bits with no parents *within the current set* of bits. */
export function rootBits(bits: Bit[]): Bit[] {
  const ids = new Set(bits.map((b) => b.id))
  return bits.filter((b) => b.parents.every((p) => !ids.has(p)))
}
