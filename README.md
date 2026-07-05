# ScienceTree — Proof of Concept

An interactive demo of **ScienceTree**: a consortium-governed, decentralised record for
science that splits research into modular **ScienceBits**, registers who claimed what (and on
whose work it builds), and shares credit by *proportional input* — with a small set of
differentiated tokens that keep **merit separate from money**.

Built for the DHBW Stuttgart course *“Faire Wertverteilung in Gemeinschaften (DLT / Token)”*
to show a professor that the idea is worth a research project. It is **not** a real blockchain —
it is a faithful, interactive simulation (a mock consortium ledger in the browser).

> Concept & architecture: see [`from_Claude-Science/`](from_Claude-Science/).

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build
```

## What's inside

- **Overview** — the pitch: fairness problems → requirements → 5-layer architecture → token membrane.
- **Publish** — upload a PDF and watch it split into ScienceBits, then register them on the ledger.
- **Provenance** — the derivation / citation DAG of bits.
- **Ledger** — blocks, content hashes, file-vs-chain, and a live tamper-evidence demo.
- **Review** — blind, pseudonymous-but-accountable review with a structured checklist.
- **Governance** — token-weighted proposals that require a public-reason justification.
- **Tokens** — the merit ↔ money membrane (REP-C, REP-R, GOV, PCC, PAY).
- **Funding** — means-based membership fees, funding pools, proportional payout splits.
- **Synthesis** — compose audience-specific views from the bit graph.
- **My wallet** — a persona's identity, token balances, PCC quota and activity.

Switch **persona** (contributor / reviewer / admin / funder) in the top-right; **Reset** restores the seeded demo.

## PDF → ScienceBits splitting

- The **bundled sample paper** is pre-split offline (`src/data/sampleSplit.ts`) — "Load sample paper" always works, no key or network needed.
- **Arbitrary uploads** call the split endpoint (`/api/split`, handled by a Vite dev-server middleware) which uses **OpenRouter** if an `OPENROUTER_API_KEY` is set, and otherwise falls back to a deterministic heuristic split. Copy `.env.example` → `.env` to enable live AI splitting.

## Tech

Vite · React · TypeScript · Tailwind · Zustand (mock ledger, persisted) · React Router · @xyflow/react · pdf.js · framer-motion.
