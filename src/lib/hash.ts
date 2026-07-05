/**
 * Deterministic, dependency-free content digest.
 *
 * This is NOT cryptographic — it only needs to (a) be stable for identical input
 * and (b) change completely when the input changes, so the ledger's
 * tamper-evidence demo works ("edit a bit -> its on-chain hash no longer matches").
 * Formatted to look like a sha256 digest for the demo.
 */
export function contentHash(input: string): string {
  // Four independent FNV-1a-style lanes -> 64 hex chars.
  const seeds = [0x811c9dc5, 0x01000193, 0x9e3779b9, 0x85ebca6b]
  const lanes = seeds.map((seed) => {
    let h = seed >>> 0
    for (let i = 0; i < input.length; i++) {
      h ^= input.charCodeAt(i)
      h = Math.imul(h, 0x01000193)
      h ^= h >>> 15
    }
    return (h >>> 0).toString(16).padStart(8, '0')
  })
  // Interleave a second pass for the remaining 32 hex chars.
  const tail = seeds
    .map((seed) => {
      let h = (seed ^ input.length) >>> 0
      for (let i = input.length - 1; i >= 0; i--) {
        h ^= input.charCodeAt(i)
        h = Math.imul(h, 0x85ebca6b)
        h ^= h >>> 13
      }
      return (h >>> 0).toString(16).padStart(8, '0')
    })
    .join('')
  return lanes.join('') + tail
}

/** Short, human-friendly form of a hash, e.g. `a1b2c3…9f8e`. */
export function shortHash(hash: string): string {
  const h = hash.replace(/^sha256:/, '')
  return `${h.slice(0, 6)}…${h.slice(-4)}`
}
