import * as pdfjs from 'pdfjs-dist'
import type { BitType, ContributorRole } from '@/types'

// pdf.js worker (Vite resolves this URL at build time).
pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url,
).href

const VALID_TYPES: BitType[] = [
  'proposal',
  'theory',
  'method',
  'data',
  'claim',
  'result',
  'discussion',
]

/** A ScienceBit as returned by the split endpoint (pre-registration). */
export interface SplitBit {
  type: BitType
  title: string
  body: string
  roles: ContributorRole[]
  languages: string[]
}

export interface SplitResult {
  bits: SplitBit[]
  /** true when the heuristic fallback produced these (no API key / error). */
  fallback: boolean
  error?: string
}

/** Extract concatenated text from a PDF File (client-side, via pdf.js). */
export async function extractPdfText(file: File): Promise<string> {
  const buf = await file.arrayBuffer()
  const doc = await pdfjs.getDocument({ data: buf }).promise
  const pages: string[] = []
  for (let i = 1; i <= doc.numPages; i++) {
    const page = await doc.getPage(i)
    const content = await page.getTextContent()
    pages.push(
      content.items
        .map((it) => ('str' in it ? (it as { str: string }).str : ''))
        .join(' '),
    )
  }
  return pages.join('\n\n')
}

function coerce(raw: unknown): SplitBit[] {
  if (!Array.isArray(raw)) return []
  return raw
    .map((b): SplitBit | null => {
      if (typeof b !== 'object' || b === null) return null
      const o = b as Record<string, unknown>
      const type = VALID_TYPES.includes(o.type as BitType) ? (o.type as BitType) : 'claim'
      const title = String(o.title ?? '').slice(0, 120)
      const body = String(o.body ?? '').slice(0, 1200)
      if (!title && !body) return null
      const roles: ContributorRole[] = Array.isArray(o.roles)
        ? (o.roles as unknown[])
            .map((r) => {
              const ro = (r ?? {}) as Record<string, unknown>
              return { person: String(ro.person ?? 'Unassigned'), role: String(ro.role ?? 'contributed') }
            })
            .slice(0, 6)
        : [{ person: 'Unassigned', role: 'contributed' }]
      const languages = Array.isArray(o.languages)
        ? (o.languages as unknown[]).map(String).slice(0, 4)
        : ['en']
      return { type, title: title || 'Untitled ScienceBit', body, roles, languages }
    })
    .filter((b): b is SplitBit => b !== null)
}

/** Send extracted article text to the split endpoint and normalise the result. */
export async function splitText(text: string): Promise<SplitResult> {
  const res = await fetch('/api/split', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text }),
  })
  const data = (await res.json()) as { bits?: unknown; fallback?: boolean; error?: string }
  return { bits: coerce(data.bits), fallback: Boolean(data.fallback), error: data.error }
}

/** Full pipeline: PDF File -> extracted text -> ScienceBits. */
export async function splitPdf(file: File): Promise<SplitResult> {
  const text = await extractPdfText(file)
  return splitText(text)
}
