import type { Bit } from '@/types'

export interface LaidOutBit {
  bit: Bit
  x: number
  y: number
  depth: number
}

const COL_GAP = 300
const ROW_GAP = 130

/**
 * Deterministic layered layout for the provenance DAG. Each bit's depth is the
 * longest path from any root (a bit with no known parents), so a child always
 * sits to the right of every parent. Within a depth column bits are spread
 * vertically. No external layout dependency — plain graph math.
 */
export function layoutBits(bits: Bit[]): LaidOutBit[] {
  const byId = new Map(bits.map((b) => [b.id, b]))
  const depthCache = new Map<string, number>()
  const visiting = new Set<string>()

  const depthOf = (id: string): number => {
    const cached = depthCache.get(id)
    if (cached !== undefined) return cached
    // guard against accidental cycles in seed/demo data
    if (visiting.has(id)) return 0
    visiting.add(id)
    const bit = byId.get(id)
    const parents = (bit?.parents ?? []).filter((p) => byId.has(p))
    const depth = parents.length === 0 ? 0 : 1 + Math.max(...parents.map(depthOf))
    visiting.delete(id)
    depthCache.set(id, depth)
    return depth
  }

  // Stable order: keep the seed order so the layout is reproducible.
  const ordered = [...bits]
  const columns = new Map<number, Bit[]>()
  for (const bit of ordered) {
    const depth = depthOf(bit.id)
    const col = columns.get(depth) ?? []
    col.push(bit)
    columns.set(depth, col)
  }

  const laidOut: LaidOutBit[] = []
  for (const [depth, col] of columns) {
    const offset = ((col.length - 1) * ROW_GAP) / 2
    col.forEach((bit, i) => {
      laidOut.push({
        bit,
        depth,
        x: depth * COL_GAP,
        y: i * ROW_GAP - offset,
      })
    })
  }
  return laidOut
}
