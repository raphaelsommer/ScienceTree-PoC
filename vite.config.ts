import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'
import type { IncomingMessage, ServerResponse } from 'node:http'

/**
 * Server-side "PDF -> ScienceBits" split endpoint.
 *
 * Live path: POST /api/split { text } -> calls OpenRouter and returns typed bits.
 * If no OPENROUTER_API_KEY is configured (or the call fails), it returns a
 * deterministic heuristic section-split with `fallback: true`, so the demo never
 * dies in front of an audience. NOTE: the bundled sample paper never uses this
 * endpoint — its split is pre-baked in src/data/sampleSplit.ts.
 */
const BIT_TYPES = [
  'proposal',
  'theory',
  'method',
  'data',
  'claim',
  'result',
  'discussion',
] as const

function readBody(req: IncomingMessage): Promise<string> {
  return new Promise((resolve, reject) => {
    let data = ''
    req.on('data', (c) => (data += c))
    req.on('end', () => resolve(data))
    req.on('error', reject)
  })
}

function sendJson(res: ServerResponse, status: number, body: unknown) {
  res.statusCode = status
  res.setHeader('Content-Type', 'application/json')
  res.end(JSON.stringify(body))
}

/** Split text into ~fixed-size chunks on sentence boundaries (last resort). */
function chunk(text: string, size = 600, max = 10): string[] {
  const sentences = text.replace(/\s+/g, ' ').trim().split(/(?<=[.?!])\s/)
  const out: string[] = []
  let cur = ''
  for (const s of sentences) {
    if ((cur + ' ' + s).length > size && cur) {
      out.push(cur.trim())
      cur = s
    } else {
      cur = cur ? `${cur} ${s}` : s
    }
    if (out.length >= max) break
  }
  if (cur && out.length < max) out.push(cur.trim())
  return out
}

/** Deterministic, offline fallback: paragraph boundaries, else sentence chunks. */
function heuristicSplit(text: string) {
  let blocks = text
    .split(/\n\s*\n/)
    .map((b) => b.replace(/\s+/g, ' ').trim())
    .filter((b) => b.length > 120)
    .slice(0, 12)
  // Arbitrary uploads must never yield zero bits — fall back to chunking.
  if (blocks.length < 2) blocks = chunk(text)
  return blocks.map((body, i) => {
    const title = body.split(/(?<=[.?!])\s/)[0].slice(0, 80)
    return {
      type: BIT_TYPES[Math.min(i, BIT_TYPES.length - 1)],
      title: title || `ScienceBit ${i + 1}`,
      body: body.slice(0, 900),
      roles: [{ person: 'Unassigned', role: 'contributed' }],
      languages: ['en'],
    }
  })
}

const SYSTEM_PROMPT = `You break a scientific article into "ScienceBits": small, independently reusable, citable units of a paper.
Return STRICT JSON only: {"bits":[{"type","title","body","roles":[{"person","role"}],"languages":[".."]}]}.
type is one of: proposal, theory, method, data, claim, result, discussion.
- title: <= 80 chars, specific.
- body: a self-contained 1-3 sentence statement of that single contribution.
- roles: typed contributor roles (e.g. conceived, ran-interviews, analysed, wrote); use "Unassigned" if unknown.
- languages: ISO codes of the working language(s), usually ["en"].
Produce 6-12 bits. Output ONLY the JSON object, no prose.`

function splitEndpoint(apiKey: string, model: string): Plugin {
  return {
    name: 'sciencetree-split-endpoint',
    configureServer(server) {
      server.middlewares.use('/api/split', async (req, res) => {
        if (req.method !== 'POST') return sendJson(res, 405, { error: 'POST only' })
        // Read the request body exactly once; reuse it on the fallback path.
        let text = ''
        try {
          text = (JSON.parse((await readBody(req)) || '{}') as { text?: string }).text ?? ''
        } catch {
          return sendJson(res, 400, { error: 'invalid JSON body' })
        }
        if (!text || text.trim().length < 50)
          return sendJson(res, 400, { error: 'no text supplied' })

        try {
          if (!apiKey) {
            return sendJson(res, 200, { bits: heuristicSplit(text), fallback: true })
          }

          const r = await fetch('https://openrouter.ai/api/v1/chat/completions', {
            method: 'POST',
            headers: {
              Authorization: `Bearer ${apiKey}`,
              'Content-Type': 'application/json',
              'HTTP-Referer': 'http://localhost',
              'X-Title': 'ScienceTree PoC',
            },
            body: JSON.stringify({
              model,
              response_format: { type: 'json_object' },
              messages: [
                { role: 'system', content: SYSTEM_PROMPT },
                { role: 'user', content: text.slice(0, 24000) },
              ],
            }),
          })
          if (!r.ok) throw new Error(`OpenRouter ${r.status}`)
          const json = (await r.json()) as {
            choices?: { message?: { content?: string } }[]
          }
          const content = json.choices?.[0]?.message?.content ?? '{}'
          const parsed = JSON.parse(content) as { bits?: unknown[] }
          if (!Array.isArray(parsed.bits)) throw new Error('bad shape')
          return sendJson(res, 200, { bits: parsed.bits, fallback: false })
        } catch (err) {
          // Never fail hard: fall back so a live demo keeps working.
          return sendJson(res, 200, {
            bits: heuristicSplit(text),
            fallback: true,
            error: String(err),
          })
        }
      })
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const model = env.OPENROUTER_MODEL || 'anthropic/claude-3.5-sonnet'
  return {
    plugins: [react(), splitEndpoint(env.OPENROUTER_API_KEY || '', model)],
    resolve: {
      alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
    },
  }
})
