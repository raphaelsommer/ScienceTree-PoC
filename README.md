<div align="center">

<img src="public/logo-scienctree.png" alt="ScienceTree" width="120" />

# ScienceTree

**A fair, decentralised record for science — credit by contribution, not by gatekeeper.**

[![Status: Proof of Concept](https://img.shields.io/badge/status-proof--of--concept-C9822B)](#-status)
[![License: Apache 2.0](https://img.shields.io/badge/license-Apache--2.0-2E6E8E)](LICENSE)
[![Built with](https://img.shields.io/badge/built%20with-React%20%C2%B7%20TypeScript%20%C2%B7%20Vite-3E7C4F)](#-tech)

</div>

ScienceTree breaks research into modular, citable **ScienceBits** (a proposal, a model, a
methodology, a single claim…), registers *who* claimed *what* — and *on whose work it builds* — on a
consortium-governed ledger, and shares credit by **proportional input**. A small set of
differentiated tokens keeps **merit separate from money**: reputation and the right to publish are
*earned*, never bought.

It's designed to remove the structural unfairness of today's record — where a central intermediary
owns the version of record and captures its value — by maintaining that record **without an owner**.

> Concept & derivation (problem → requirements → organisational patterns → technical patterns):
> see [`from_Claude-Science/ScienceTree_technical_architecture.md`](from_Claude-Science/ScienceTree_technical_architecture.md).

## 🧪 Status

This repository is an **interactive proof of concept** built for the DHBW Stuttgart course
*"Faire Wertverteilung in Gemeinschaften (DLT / Token)"* (Prof. Dr. Sebastian Richter), to show that
the idea is worth a full research project.

It is **not** a real blockchain and **not** production software — it is a faithful, interactive
**simulation**: the "consortium ledger" is an in-browser store, and content hashes are deterministic
(not cryptographic). The point is to make the *design* tangible, not to ship the protocol. See the
[roadmap](#-roadmap) for where a real implementation would go.

## 🚀 Quick start

```bash
npm install
npm run dev      # → http://localhost:5173
npm run build    # type-check + production build
```

No accounts, no keys, no backend required — everything runs in the browser.

## 🖥️ What's inside

Switch **persona** (top-right) to change *what you can do*: each role owns a workspace, shared views
stay open to everyone, and **Reset** restores the seeded demo.

| View | Role access | What it shows |
|------|-------------|---------------|
| **Overview** | everyone | The pitch: fairness problems → requirements → 5-layer architecture → token membrane |
| **Publish** | contributor | Upload a PDF → split into ScienceBits → register them (mints REP-C) |
| **ScienceBit** | everyone | One bit: content, hash, provenance, typed roles, credit split |
| **Provenance** | everyone | The interactive derivation / citation DAG |
| **Ledger** | everyone | Blocks & hashes, file-vs-chain, and a live **tamper-evidence** demo |
| **Review** | reviewer | Blind, pseudonymous-but-accountable review with a structured checklist |
| **Governance** | everyone | Token-weighted proposals that require a **public-reason** justification |
| **Tokens** | token-admin | The merit ↔ money **membrane** (REP-C, REP-R, GOV, PCC, PAY) |
| **Funding** | funder | Means-based membership fees, funding pools, proportional payout splits |
| **Synthesis** | everyone | Compose audience-specific views from the bit graph |
| **My wallet** | everyone | A persona's identity, token balances, PCC quota and activity |

Four demo personas cover the roles: a contributor (Kenya), a reviewer (Germany), a token-admin, and
a funder — chosen to also demonstrate means-based fairness.

## 📄 PDF → ScienceBits

- The **bundled sample** is pre-split offline into [`src/data/sampleSplit.ts`](src/data/sampleSplit.ts),
  so *"Load sample paper"* works with **no key and no network**. It is derived from and cites
  Bisswang, Petrik, Richter & Zimmermann (2025), *A Business Capability Map for Data-Value Creation*,
  Information Systems Management ([doi:10.1080/10580530.2025.2506368](https://doi.org/10.1080/10580530.2025.2506368)).
  The article PDF itself is **not** redistributed here (copyright).
- **Arbitrary uploads** call a split endpoint (`/api/split`, a Vite dev-server middleware) that uses
  **OpenRouter** when an `OPENROUTER_API_KEY` is set, and otherwise falls back to a deterministic
  heuristic split. Copy [`.env.example`](.env.example) → `.env` to enable live AI splitting.

## 🗺️ Roadmap

The PoC deliberately simulates the trust layers. A real implementation would replace them
component-by-component, without changing the design:

- **Ledger** → a permissioned / consortium DLT (BFT / Proof-of-Authority among known validators).
- **Smart contracts** → bit registry & version DAG, contribution-share/payout split, review escrow, storage-quota & membership.
- **Storage** → a consortium-funded, federated content store (heavy blobs off-chain; only hash + metadata on-chain).
- **Identity** → verified contributor identity (e.g. ORCID) + pseudonymous-but-accountable reviewers.
- **Tokens** → the same five-token membrane, on-chain.

## 🧱 Repository status & structure

This is a **single repository on purpose**: at PoC stage it keeps the whole demo clone-and-run in one
place. As the real components diverge (a chain node, a contracts toolchain, multiple frontends), the
plan is to grow into workspaces (`apps/`, `packages/`, `contracts/`) or a multi-repo GitHub
organisation — not before they actually need it.

## 🛠️ Tech

React · TypeScript · Vite · Tailwind CSS · Zustand (persisted mock ledger) · React Router ·
[@xyflow/react](https://reactflow.dev) · pdf.js · framer-motion.

## 📜 License

Licensed under the **Apache License 2.0** — see [`LICENSE`](LICENSE) and [`NOTICE`](NOTICE).

> Academic note: this originated as a DHBW Stuttgart course project. If your institution has an IP
> policy for coursework, confirm the licensing with your supervisor before building on it commercially.
