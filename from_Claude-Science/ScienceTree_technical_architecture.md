# ScienceTree — Technical Basis & Decentralised Architecture

**Course:** Faire Wertverteilung in Gemeinschaften (DLT / Token), Prof. Dr. Sebastian Richter, DHBW Stuttgart
**Assignment section covered:** 3.2 — *How is decentralised coordination ensured, and why is decentralisation worth pursuing here?*
**Stance:** problem-oriented — the architecture is *derived* from the fairness problem, not assumed.
**Version:** 3 (incorporates group feedback on ownership, file-vs-chain, token differentiation, and blind review; **v3 adds** the funded storage economics, Publishing-Capacity-Credits, means-based membership, overlapping-consensus governance, the stakeholder-synthesis engine, and multilingual / micro-contribution metadata — see §5b, §5c, §5d and the changelog in §8).

> **Reading note for the group.** This is the "thinking-phase" argumentation, not a slide deck. It follows the *design-theory method* of our own Script 1 (Richter, Schmidt & Heumüller 2020, "Fair is Fair"): **problem → requirements → organisational design patterns → technical design patterns**. Mirroring the professor's published method is deliberate — it is the strongest available form of "scientific substantiation."

---

## 0. How this part is framed (and why)

The task sheet grades three substantive blocks — 3.1 business model, **3.2 decentralised coordination + why decentrality**, 3.3 a fairness problem solved — each "scientifically substantiated," plus a moderated discussion. This document is **3.2**.

The pivotal instruction in 3.2 is *"why decentralisation is worth pursuing."* The professor is asking us to **justify** decentralisation, not to assume it. Therefore we deliberately do **not** lead with a technology stack. We lead with the *coordination problem*, show that a **centralised** solution re-creates the very unfairness ScienceTree exists to remove, and let the architecture fall out as the consequence.

![From fairness problem to decentralised design]({{artifact:art_55f6fe4c-b34a-4211-a897-08b5df7c1fa7}})

*Figure 1 — The derivation. Each fairness problem (P1–P3) yields a requirement (R1–R3), which selects an organisational design pattern (DP-1–DP-3), which selects a technical design pattern (DP-4–DP-6). Method after Richter, Schmidt & Heumüller (2020).*

---

## 1. Problem-oriented start: what is actually being coordinated?

Following **Hein et al. (2020)**, a digital platform ecosystem is *"a platform owner that implements governance mechanisms to facilitate value-creating mechanisms … between the platform owner and an ecosystem of autonomous complementors and consumers."* Mapping ScienceTree onto this:

1. **Complementors** = researchers who publish *bits* — a proposal, a theoretical model, a methodology, an interview guide, an SLR screening sheet, a single analytical claim or argument.
2. **Consumers** = readers, reviewers, meta-analysts, funders, and other researchers who build on those bits.
3. **The platform** = the *record* plus the *coordination rules*. **Who owns this is the entire question.**

The decisive theoretical move is **Jacobides et al. (2018)**: an ecosystem (as opposed to a plain market) exists precisely when there are **non-generic complementarities** requiring coordination *"without the need for vertical integration"* and *"without requiring hierarchical governance."* Research bits are strongly complementary and often **supermodular**: a methodology gains value once the theoretical model it operationalises exists; an SLR screening sheet gains value when the analysis claims citing it appear; reuse compounds value. This is textbook Jacobides — coordination is needed, but a central hierarch is **not**. That is our theoretical licence to decentralise, stated in the course's own vocabulary.

**Why the incumbent (centralised) design fails.** Today's "platform owner" is the journal / publisher acting as the **Cloud Operator** of Script 1: it dominates the customer interface (the version of record), runs the matchmaking (editor → reviewers), and sets pricing. Script 1 states the consequence directly: *"a central approach for the platform owner often leads to unfair and non-proportional value distributions"* (Mattila & Seppälä 2018; Moazed & Johnson 2016), because *"platform owners regulate to maximise their own profit, which is not the same as maximising the value of the ecosystem"* (Boudreau & Hagiu 2008). Concretely, this yields three fairness failures:

- **P1 — reputation ≫ innovation.** The gatekeeper (journal brand, editor) captures reputational value; the contributor of a genuinely novel *bit* is invisible because only whole, accepted papers "count."
- **P2 — access asymmetry.** One intermediary controls both the paywall (readers) and the gate (authors) — the "winner-take-all" of two-sided markets (Script 4; Rochet & Tirole 2003).
- **P3 — granularity loss.** The unit of record is the paper, so a reusable methodology or a negative result — high-complementarity bits — have no first-class, citable existence and earn no credit.
- **P4 — resource / participation barrier.** A researcher with a valuable idea but without reach or funding (the group's "someone in Kenya" case) cannot enter the record at all. Fairness here is **distributive**: the least-advantaged participant must be able to contribute and be seen. (Rawls's *difference principle*: inequalities are acceptable only if they benefit the least advantaged — so a small institution must not be priced or gated out.)
- **P5 — micro-contribution invisibility.** A paper lists authors, not *who did what*. Specialised input (e.g. someone who runs excellent interviews) disappears behind the author block and cannot be discovered or credited. This is the same granularity failure as P3, but on the **person/role** axis rather than the object axis.
- **P6 — epistemic / language gatekeeping.** The paper-and-outlet system privileges particular languages, formats and disciplinary conventions, systematically excluding other cultural and linguistic ways of framing a problem — the "self-limiting academic discourse." The UNESCO *Recommendation on Open Science* (2021) names exactly this: open science must make **multilingual** scientific knowledge accessible and open the process "to societal actors beyond the traditional scientific community."

**Evidence that these are structural, not anecdotal.** P1/P3 are the well-documented *cumulative-advantage / Matthew effect* in science (rich-get-richer citation and reputation dynamics; e.g. the *Dynamics of cumulative advantage* line of work) — reputation compounds on reputation independently of the quality of any single new contribution, which is precisely why credit must be re-based onto the *bit* and its downstream reuse.

These are **governance** failures, not technology failures. Naming them this way is what earns the 3.2 marks.

*(One more candidate — **P7, publish-pace pressure**: the "paper-paper-paper" drive to publish immature results. ScienceTree makes work-in-progress transparent so unripe research is visible as such rather than dressed up as a finished paper. We flag it as a discussion item in §7 rather than a load-bearing requirement, because whether it yields a clean **fairness** problem is still open.)*

---

## 2. Requirements (derived, not asserted)

Using Script 1's Tiwana (2014) governance triad — **pricing / value distribution, decision rights, control** — we derive:

| # | Requirement | Answers | Course anchor |
|---|---|---|---|
| **R1** | No single actor may own the record or control the gateway | P1, P2 | Cutolo & Kennedy 2020; Script 1 DR-1 |
| **R2** | Every contribution **and every review** is attributable, and value is shared **in proportion to input** | P1 | Equity Theory (Adams 1963; Script 1 PP-3); Wu et al. 2013 |
| **R3** | Any research *bit* is a first-class, versioned, citable object | P3 | Modularity (Jacobides 2018); stable core / variable periphery (Script 4) |
| **R4** | Openness and quality are **balanced**, not maximised for either | P1, P2 | Gatekeeping CM-2 (Script 1); Ghazawneh & Henfridsson 2013 |
| **R5** | Coordination cost stays low (no heavy central clearing) | P2 | Transaction costs (Williamson 1985; Script 2); CM-1 |
| **R6** | Access to *publish* must not be gated by ability to *pay*; the least-advantaged member can still contribute | P4 | Rawls difference principle; UNESCO Open Science (2021) |
| **R7** | Contribution is attributable at the level of **person + role**, and knowledge is representable **multilingually** | P5, P6 | UNESCO Open Science (2021); Modularity (Jacobides 2018) |
| **R8** | Governance decisions must be justifiable by **public reasons** every member can reasonably accept | (legitimacy of DP-2) | Rawls, *overlapping consensus* / public reason |

**R6 is the requirement that reshapes the resource layer.** It says storage and publishing capacity may be *earned or granted*, but never simply *bought* — otherwise rich institutions out-publish poor ones and we rebuild P1/P2 at the infrastructure level. This is what forces the **Publishing-Capacity-Credit** design (§5b) instead of pay-to-upload. **R8** is a constraint on DP-2: a token-weighted vote is legitimate only if the *reasoning* behind each core decision is recorded and defensible on grounds a Buddhist, a Muslim and a secularist could each accept — not on grounds internal to one doctrine.

**R3 is the group's actual innovation and it is theoretically load-bearing.** Making the *bit* the modular unit is what lets the ecosystem *"contain and coordinate complementarities without vertical integration"* (Jacobides). It also turns monolithic papers into **boundary resources** in the Ghazawneh & Henfridsson sense — small, interoperable, independently reusable interfaces between contributors.

---

## 3. Why decentrality — the core of 3.2

Use Script 2's **trust argument** as the spine. Script 2's thesis: economic transactions rest on **trust**, classically produced by **institutions** that centralise settlement — with the explicit downsides of *high transaction costs, abuse of power by intermediaries,* and *poor fit to new value-creation topologies.* Its pivotal question — *"Geht Vertrauen auch verteilt?"* (can trust also be distributed?) — is answered: yes, via *autonomous units following identical rules and mutually checking each other.* **Consensus replaces the institution.**

Applied to ScienceTree, the object that needs trust is **the scientific record itself** — priority ("who claimed this first"), provenance ("what did this build on"), and credit ("whose input, what share"). If any single actor *owns* that record, we have re-created the intermediary whose power asymmetry (Script 1) **is the problem**. Decentralisation is therefore not a feature; it is **the only design consistent with R1**. As a slide-ready syllogism:

> The fairness problems are caused by a value-capturing central intermediary → any architecture that retains a central owner of the record retains the cause → therefore the record must be maintained **without an owner** → a replicated, consensus-validated ledger is the minimal technology that achieves this (Script 3).

**Positive reasons decentralisation actively helps here** (not merely "avoids the bad actor"):

- **Priority & tamper-evidence.** Script 3's DLT definition (Heumüller & Richter 2018): the ledger is replicated across nodes, validity is confirmed by a *decentralised process*, ordering is *immutable*, entries are *cryptographically protected against later manipulation.* That is precisely a trustworthy timestamp for "I contributed this bit, at this time, building on those."
- **Censorship-resistance / access.** The ledger *"exists as long as at least one node is active"* (Script 3) → attacks P2 structurally.
- **Fit to the value topology.** Script 2 explicitly lists *poor fit to new value-creation topologies* as a defect of institutions. Science is already a distributed, inter-organisational activity; a distributed ledger fits its native topology.

**The honest cost side (include this — it raises the grade).** Script 2 is candid that distributed trust is *not free*: it carries **coordination cost** (communication + time) and **high redundancy** (many nodes doing the same work). We accept this trade **only for the record layer**, and we contain it with a design choice: a **permissioned / consortium** ledger among *known* institutions rather than a global public proof-of-work chain. Validator identity is known (universities, funders, societies), so we do **not** need Sybil-resistance against anonymous miners — we get tamper-evidence and no-owner **without** Bitcoin's energy cost and latency. Naming this trade-off is the difference between reading the slides and understanding them.

### 3a. "Why not just put the ScienceBits on university servers?" (Anna's-Archive-style federation vs. a chain)

This is the right question to pre-empt, and the answer is: **a federated file store and a blockchain solve different problems, and ScienceTree needs both.**

![Two stores, one link — the file vs. its on-chain registration]({{artifact:art_53b3cc30-c901-4f1c-9229-ec6ab5a963c8}})

*Figure 3 — The ScienceBit `.md` file (plus heavy blobs) lives in a federated, replicated content store; only its hash + metadata + provenance links + registrant + timestamp are written on-chain. The block does not contain the research — it registers **who** claimed **what**, **when**, and on **whose** work it builds.*

| Concern | Federated `.md` files on university servers (Anna's-Archive-like) | On-chain registration block |
|---|---|---|
| **Availability / censorship-resistance** | ✔ strong — replicate widely, survives takedowns | ✔ (metadata only) |
| **Storage of heavy blobs** (PDFs, datasets, transcripts) | ✔ the natural home — cheap, decentralised | ✘ deliberately **not** on-chain (too large / costly) |
| **Integrity of a specific file** | ✘ files can be silently edited or swapped | ✔ hash on-chain detects any change (Script 2 hashing) |
| **Priority / timestamp** ("who first") | ✘ file mtimes are forgeable / back-datable | ✔ immutable ordering is the ledger's core property |
| **Provenance** ("built on what") | ✘ no enforced link structure | ✔ DAG of `parent` links between bits |
| **Attributable authorship / credit** | ✘ nothing binds a file to a verified person | ✔ `registrant` = verified ID on the block |
| **Adjudicating duplicates / forks** | ✘ no ordering to decide precedence | ✔ consensus gives one agreed history |

So the two layers are **complementary, not alternatives.** The `.md` file *is* the ScienceBit and can live anywhere federated (the group's instinct is correct — heavy blobs stay in a decentralised content store, linked by hash). The chain is the **notarised birth certificate** of that file: a small, tamper-evident, ordered claim about it. Put differently — **a plain file store gives you *availability*; only the ledger gives you *provenance, priority, and credit*,** which are exactly the properties P1 and P3 are about. Anna's Archive replicates *access*; ScienceTree must also decentralise *trust in the record*, and that is what the ledger adds.

---

## 4. Organisational design pattern — decentralised *how*, exactly

"Decentralised" is not binary. Script 4 (p.38) and Script 1 give the precise vocabulary: platform ownership is **centralised vs. consortium vs. peer-to-peer**, and decision rights are **centralised vs. decentral vs. distributed** (Mattila & Seppälä 2018). We do the elimination explicitly, exactly as Script 1 does:

- **Central ownership** → eliminated by R1 (it *is* the problem).
- **Pure peer-to-peer / fully permissionless** → eliminated by R4. Science needs **restrictive gatekeeping for quality** (CM-2); an anonymous free-for-all cannot guarantee reviewer competence or prevent spam/fraud, and raises IPR issues. Script 1 rejects P2P for the same reasons.
- **Consortium** → the fit. This is Script 1's **DP-1**: the platform owner is *"a consortium of the actors in the core of the ecosystem."* For ScienceTree the consortium is **universities, research funders, and learned societies** — bodies with an intrinsic interest in a fair, open record and no incentive to paywall it.

Organisational design patterns (numbered to echo Script 1):

- **DP-1 Consortium ownership** — universities / funders / societies jointly govern; no member can unilaterally change the rules or delist content.
- **DP-2 Decentralised decision system** — core decisions (protocol changes, admitting validators, dispute resolution, funding allocation) are made by **on-chain vote**, weighted by governance tokens, so *"core contributors co-decide"* (Script 1 DR-1). This keeps decision rights *decentral* while supporting the consortium — Mattila & Seppälä's decentral-not-distributed cell. **Public-reason constraint (R8, new in v3):** each core proposal must carry a recorded justification framed in *public reasons* — grounds every member could reasonably accept regardless of their comprehensive doctrine (Rawls's *overlapping consensus*). Members need not *agree*, but must be able to *see the reason*; "we do X because one doctrine commands it" is not admissible. This makes token-weighted voting *legitimate*, not merely powerful, and is a governance-metadata rule rather than a change to the consensus mechanism.
- **DP-3 Value = input share of the whole** — credit and any monetary flows are split by each contributor's **proportional input** to a composite output (Script 1 DP-3; Equity Theory PP-3), replacing all-or-nothing paper authorship.

On the **autonomy** axis (Script 4 p.40): reviewers / curators who touch the core record are **tightly coupled** strategic partners (low autonomy, contract-bound — DR-2), while ordinary bit-contributors are **loosely coupled** complementors (high autonomy, permissionless to *submit*, free to build on anything). A platform can hold both couplings at once — Script 4's Android example (App developers vs. Open Handset Alliance).

### On ownership — a clarification the group asked for

"No owner-node" and "your bit is registered under your name" are **not** in tension:

- **No owner-node** is a property of the **ledger as a whole**: no single node is privileged to rewrite history, censor, or act as a mandatory gateway. That is the R1 property.
- **Registering a bit under your name is the whole point.** Every block records **you** as the `registrant` via a verified identity (e.g., ORCID). **You own the authorship claim and the priority timestamp.** What you do *not* get is a private node everyone else must route through.

So: **you own the *bit*; the consortium collectively maintains the *ledger*.** These are different objects. (Figure 3 shows your identity sitting on the block as `registrant`.)

---

## 5. Technical design pattern — the stack

Only now does technology appear, and every layer traces to a requirement. The layering follows Script 3's Token architecture (Ledger → Smart Contract → Token → Application, p.10) plus Euler's (2018) DLT system architecture with its explicit **Governance layer** (p.19).

![ScienceTree layered decentralised architecture]({{artifact:art_22c09682-37ca-4ef3-bd9c-a04208aecc78}})

*Figure 2 — The five-layer stack. Trust moves downward: from institutions (top) to protocol (bottom). The four v3 additions (PCC token, synthesis/template engine, storage-quota contract, funded-pool subtitle) are highlighted in red.*

1. **Node / physical layer.** Each consortium member runs a node on **its own university / company / funder servers** — this is the "distribute data across institutional servers" idea from the brief, and it is **not** an alternative to the chain but its *substrate*: federation + ledger are the same answer (see §3a).
2. **Ledger / consensus layer.** Permissioned DLT, replicated append-only, **no owner of the ledger**. Consensus by **BFT / Proof-of-Authority** among known validators — Script 3's consensus role (*"mining replaces the central institution"*) but without anonymous PoW, since validator identity is known (Script 2 cost critique). **Content-addressing:** heavy blobs live off-chain in institutional stores / IPFS; only their **hash + metadata** go on-chain, keeping the ledger light (R5) while the hash guarantees integrity (Script 2 hash/Merkle argument — any later change breaks the hash).
3. **Smart-contract layer — the boundary resources (Ghazawneh & Henfridsson).** The contracts *are* the platform's APIs and rules:
   - **Bit registry & version DAG** — registers each bit, links it to antecedents (a citation / derivation graph). Realises R3; makes provenance a first-class query.
   - **Contribution-share & payout split** — encodes DP-3; when a composite output (or a funder reward, or an APC-replacement fee) is paid, the contract *"distributes output w.r.t. input shares"* exactly like Script 1's example (p.26). Value is distributed only once the consumer pays, spreading entrepreneurial risk across the network (Script 1 PP-4).
   - **Peer-review & curation escrow (blind-preserving — see §5a)** — reviewers stake / earn against honest, timely review; realises R4 quality gatekeeping in code at low transaction cost (CM-1, DP-4).
   - **Licensing / access** — open-by-default; access token only where embargo / sensitivity genuinely requires it.
   - **Storage-quota & membership (new in v3)** — accounts each member's base capacity, mints/burns **PCC** for earned quality work under the caps, and applies the **means-based membership fee** (R6). This is the on-chain accounting layer for the funded storage pool described in §5b.
4. **Token layer.** Justify each token with Script 3's **Oliveira et al. (2018) decision tree** rather than inventing coins — this is high-value "scientific substantiation." The result is a **small, deliberately separated** token set, shown as a *membrane* between merit and money:

![The token membrane — separating merit from money]({{artifact:art_5087af86-4581-4fed-836f-8cbb42cc4f22}})

*Figure 4 — Merit tokens (left) are non-transferable and cannot be bought; the value token (right) is the only fungible, fiat-connected token. A contributor can be paid **and** credited for the same bit, but no amount of PAY ever mints REP **or PCC**.*

   - **REP-C — contribution reputation.** *Non-transferable ("soulbound"), non-spendable.* Minted when a bit is accepted / reused; weighted by downstream reuse in the DAG. Oliveira archetype: **Work token** (non-tradable). This is the crux of fixing P1 — reputation must track *contribution* and must **not** be buyable, or we rebuild the reputation market we set out to kill.
   - **REP-R — review / curation reputation.** *Separate, also soulbound.* Minted per completed, quality review. **Kept on a distinct ledger from REP-C** so that reviewing is visibly creditable work and so no one can look prestigious purely by publishing while never reviewing. (This is the group's requested differentiation between *contributing* and *reviewing* research.)
   - **GOV — governance / voting token.** Implements DP-2 decision rights (Oliveira "Voting Token"). **Convertible from REP under a capped rule** (quadratic-style) so influence tracks earned merit, roughly one-person-one-vote, not one-euro-one-vote — an explicit anti-capture safeguard.
   - **PCC — Publishing-Capacity Credit (new in v3).** A **non-transferable, non-purchasable** quota token that grants the right to *publish / store* more or larger ScienceBits. This is the group's answer to "how is shared storage rationed fairly?" (§5b). Oliveira archetype: a **usage/work token**, *not* a payment token — crucially it is minted by **earned quality work** (accepted reviews, curation, replication contribution, useful reuse of others' bits), **never** by paying money. Hard caps prevent it from re-creating pay-to-win: review-earned capacity may exceed the flat base by **at most ~10 %**, and successful onboarding of a new institution grants the inviter **at most ~5 %** over base. PCC is what operationalises **R6**.
   - **PAY / FUND — value token.** The **only** fungible, transferable token, and the **only one with a fiat on-ramp**: funders, institutional memberships, and optional reader-access / premium-template fees convert € → PAY, which the split-contract distributes by input share. Oliveira archetype: **Payment token**. *This is the interface to the business-model workstream.* **Note the deliberate firewall: PAY buys neither REP nor PCC** — money can fund the commons, but cannot buy either reputation or the right to publish more.

   **Interchangeability rules (the group's question, answered):** merit-and-quota tokens (REP-C, REP-R, GOV, **PCC**) are **mutually non-interchangeable** and **non-purchasable**; only PAY is fungible and fiat-financeable; the one permitted crossing is REP → GOV (earned influence), never money → REP and never money → PCC. Note also that these are, in Euler/Oliveira terms, **utility / work / governance tokens**, *not* speculative currencies — Script 3 opens with exactly this caution (*"BC ist kein Spekulationsgegenstand"*), so state it to pre-empt the "isn't crypto just speculation?" discussion.
5. **Application layer.** The bit editor, the provenance / citation-graph explorer, search & recommendation, reviewer UI, wallets — the complementary third-party apps built *on* the boundary resources, where **generativity** (Zittrain, via Script 4) lives. **New in v3:** a **stakeholder-synthesis / template engine** that composes ScienceBits into audience-specific views (researcher / student / public-explainer / funder-impact-report / practice-brief). A free base template guarantees open access to results; premium/branded templates are an optional PAY revenue stream (§5c). This is a pure application-layer module — it reads the bit graph, writes nothing to the ledger — so it adds a business-model surface without touching the trust layers.

### 5a. Blind peer review is preserved — and is easier here, not harder

An earlier draft conflated two different identities and read as if it questioned blind review. To be explicit: **ScienceTree keeps blind (single- or double-blind) peer review.** Two identities must be kept apart:

- **Contributor / author identity** is *verified and on-chain*, because reputation (REP-C) must attach to a real person and priority must be provable. This is the identity shown as `registrant` in Figure 3.
- **Reviewer identity** is held **behind a cryptographic commitment** in the review-escrow contract. A reviewer can *prove eligibility* (holds enough REP-R, no conflict of interest) and *stake* on a review **without revealing who they are** to the author. When the review process closes, the contract releases the earned REP-R to the reviewer — crediting the work — while the author still never learns the reviewer's identity.

So blindness is not weakened; it is enforced in code. **Pseudonymous-but-accountable review is actually easier on this architecture than on paper**, because the contract can guarantee both properties (anonymity to the author *and* verifiable credit to the reviewer) simultaneously.

### 5b. Storage economics — a funded commons, rationed by earned quality (not money)

This is the group's storage-and-membership model, and it slots cleanly onto the existing stack: it is the **economic policy of the physical/node layer plus one new smart contract**, not a new trust mechanism.

- **Funded shared pool, not per-university silos.** Every member institution pays a consortium membership; the pool funds servers, off-chain storage, replication, backups, API, security, long-term archiving and maintenance. This produces the network effect the business-model workstream needs — *more members → more infrastructure → more capacity → more ScienceBits → more value → more members* — and is strictly better than "each university buys its own servers." It is **not** a new layer; it is *how the physical/node layer is financed and governed collectively* (each member gets proportional access, voice and control — consistent with DP-1 consortium ownership).
- **Base capacity for everyone.** Each member receives a flat **base** allotment (storage, publication rights, a node, replication). A small university can publish without buying its own servers — this is the concrete realisation of **R6/P4**.
- **No pay-to-upload.** Buying capacity with money is explicitly rejected: it would let rich institutions dominate the record and rebuild P1/P2 at the infrastructure level. Hence capacity above base is **earned**, via **PCC** (§5.4), by review, curation, quality-checking, replication contribution and useful reuse — with the **≤10 % (review) / ≤5 % (onboarding)** caps so earned advantage stays bounded and roughly egalitarian.
- **Anti-gaming.** Because PCC turns effort into capacity, it invites review-spam and mutual back-scratching. Mitigation: PCC is minted only for **accepted / validated** reviews (a structured **review checklist** is the acceptance gate), quality-weighted rather than count-weighted, and the caps limit the payoff of gaming. This ties directly into the peer-review escrow contract (§5.3) — the same acceptance signal that releases REP-R also mints PCC.
- **Emergent quality benefit.** A bounded capacity turns "upload everything" into "is this bit actually worth a slot?" — so ScienceTree behaves as a *curated* research network rather than a dumping ground. Scarcity is a feature here, deliberately calibrated so it never becomes an access barrier (that is what the base allotment protects).

### 5c. Revenue surfaces (interface to the business-model workstream)

Three PAY-denominated inflows, all routed through the split contract so no actor privately captures them:

1. **Means-based membership fees** — the base funding line. Fees scale with institutional means (a Kenyan institution pays less than a German one), the direct implementation of Rawls's difference principle and **R6**. ScienceTree itself takes only a fixed percentage operating fee; members collectively own the infrastructure rather than paying a rent-extracting owner.
2. **Stakeholder synthesis templates (§5, application layer)** — free base template for open results; optional premium/branded templates (funder impact reports, practice briefs, public explainers) as paid outputs.
3. **Optional reader-access / embargo fees** — only where sensitivity genuinely requires, open-by-default otherwise.

All three convert € → PAY and are distributed **by contribution share**, so revenue never becomes a private reputation or capacity advantage (the §5.4 firewall holds).

### 5d. Metadata for micro-contributions and multilingual knowledge (R7)

P5 and P6 are met not with new layers but with **first-class fields on every bit in the registry contract**:

- **Contributor-role metadata** — each bit records not just `registrant` but *typed roles* (e.g. conceived / ran-interviews / analysed / reviewed), so specialised skill is discoverable and creditable at the person level. REP-C can then be attributed per role, and a researcher who "runs excellent interviews" becomes findable by other groups — directly answering P5.
- **Language / provenance-of-framing metadata** — bits carry their working language(s) and can be linked as translations or alternative framings of the same underlying claim in the version-DAG. This is the technical hook for UNESCO's "multilingual scientific knowledge" and attacks the epistemic-gatekeeping problem P6 without privileging one language as canonical.

Neither field changes consensus, tokens, or storage — they are schema additions to the bit object, which is exactly why the *bit-as-modular-unit* choice (R3) keeps paying off.

---

## 6. Suggested reading order for the slides

1. The coordination problem (Hein / Jacobides framing) — 1 slide.
2. Why the central design reproduces the unfairness (Script 1 Cloud-Operator critique) — 1 slide (the hook).
3. Requirements table R1–R8 — 1 slide (R6–R8 are the v3 additions).
4. Why decentral — the trust argument + the honest cost trade-off (Script 2) — 1–2 slides (the graded core).
5. Files-on-servers vs. chain (Figure 3, now with role + language metadata) — 1 slide (pre-empts the obvious objection).
6. Organisational pattern: consortium + decentral decision rights + the public-reason constraint, with the two rejected archetypes — 1 slide.
7. Architecture stack (Figure 2), each layer → requirement; point out the four v3 additions — 1–2 slides.
8. Token membrane (Figure 4) with PCC + Oliveira decision-tree justification — 1 slide.
9. Storage economics: funded commons, earned-not-bought capacity (§5b, optional Figure 5) — 1 slide (ties to the business model).
10. Limitations / open questions — 1 slide (seeds the discussion).

---

## 7. Limitations to name proactively (and likely discussion questions)

Naming these *first* is what a problem-oriented analysis does, and each seeds the moderated discussion:

- **Consensus cost & redundancy** (Script 2, explicit) — mitigated by permissioned BFT, but acknowledge it.
- **Garbage-in provenance / the oracle problem** — the ledger guarantees a bit is *unchanged*, not that it is *true or good*. Quality still relies on the review contracts and human reviewers; DLT verifies *records of* science, not science.
- **Identity vs. pseudonymity** — contributors are verified (reputation needs a real person); reviewers are pseudonymous-but-accountable (§5a). Universities act as identity anchors, which trades against the full anonymity a public chain would give.
- **Gaming the share mechanism** — how are input shares negotiated and agreed? Script 1 uses an auction; ScienceTree needs a fair, low-cost equivalent (open question — good discussion fodder).
- **Governance capture** — token-weighted voting can concentrate power in large institutions; the REP→GOV cap and quorum rules are the safeguard, but their calibration is open.
- **Legal / tax status of tokens** — Script 3's Euler legal framing: keeping REP non-transferable also helps keep it clear of securities questions; PAY as a payment token is the regulated-interface point.
- **Gaming PCC / storage credits (new in v3)** — turning quality work into publishing capacity invites review-spam and mutual up-voting; mitigated by minting only on *accepted/validated* reviews (checklist gate), quality-weighting, and the ≤10 %/≤5 % caps — but the calibration is open.
- **Means-based fee design (new in v3)** — who sets the "means" tiers, and how, without creating a new gatekeeper? Rawls motivates *that* fees should differ; *how much* is a governance-calibration question.
- **Publish-pace / P7 (new in v3)** — does transparency of work-in-progress actually reduce the "paper-paper-paper" drive, and is the result a genuine *fairness* gain or just a culture change? Deliberately left open.

---

### The one-sentence version for the group
> Science's fairness problems come from a **central intermediary that owns the record and captures its value**; therefore the record must be maintained **without an owner**, which we do with a **consortium-governed permissioned DLT** whose **smart contracts** make each research *bit* a first-class, attributable object and split credit by **proportional input**, coordinated through **non-transferable, differentiated merit tokens (contribution vs. review), an earned — never bought — publishing-capacity credit that rations a jointly-funded storage commons, and a single fiat-connected value token** — with access priced by *means* and governance bound to *public reasons*, decentralisation chosen because it is the only design consistent with removing the intermediary, and scoped as *permissioned* to pay only the coordination cost the record layer actually needs.

---

## 8. Changelog v2 → v3 and figure-revision specification

### 8.0 What changed, in one table

| Area | v2 | v3 change | Layer touched |
|---|---|---|---|
| Problems | P1–P3 | + **P4** resource barrier, **P5** micro-contribution invisibility, **P6** epistemic/language gatekeeping (+ P7 publish-pace, flagged only) | §1 |
| Requirements | R1–R5 | + **R6** publish-not-gated-by-pay, **R7** role + multilingual metadata, **R8** public-reason governance | §2 |
| Tokens | REP-C, REP-R, GOV, PAY | + **PCC** (Publishing-Capacity Credit): earned, capped, non-purchasable | Token layer |
| Smart contracts | registry, split, review escrow, licensing | + **storage-quota & membership** contract (PCC accounting, means-based fee) | Contract layer |
| Application | editor, explorer, search, reviewer UI | + **stakeholder-synthesis / template engine** | App layer |
| Physical layer | "each member runs a node" | now an explicitly **consortium-funded shared storage pool** with base capacity | Node layer |
| Governance | token-weighted vote | + **public-reason / overlapping-consensus** constraint on proposals | Org pattern DP-2 |
| Bit metadata | registrant, hash, parents, license, split | + **contributor-role** and **language/framing** fields | Contract layer (schema) |

**Nothing in the trust core changed** — consensus, no-owner ledger, file-vs-chain split, the merit/money membrane are all as in v2. Every v3 addition is a new *policy*, *token*, *contract* or *metadata field* on top of the existing five layers, which is the point worth making to the group: the v2 architecture absorbed all the new requirements without redesign.

### 8.1 Figure-revision record (what changed in each figure)

All four figures (Fig. 1–4) have been redrawn to v3 and are embedded above; the v3 additions are highlighted in red in each. The list below records exactly what changed per figure — keep it as a reference if the figures are ever rebuilt from scratch. Bracketed colour hints match the existing palette.

**Fig. 1 — Derivation (`st_derivation.png`).** Currently a 4-column P→R→DP-org→DP-tech flow with three rows.
- Add **three problem boxes**: P4 "Resource / participation barrier (can't afford to enter)", P5 "Micro-contribution invisibility (who did what is lost)", P6 "Epistemic / language gatekeeping". [problem colour `#B5432F` / fill `#F4E1DC`]
- Add the matching **requirement boxes**: R6 "Publishing not gated by ability to pay", R7 "Role-level + multilingual attribution", R8 "Governance justified by public reasons". [req colour `#C9822B` / fill `#F6E9D5`]
- Draw arrows P4→R6, P5→R7, P6→R7, and let R6→(DP-org) point at a new/So-labelled **"DP-3b Funded commons, earned capacity (PCC)"** org box; R7→ points at **"DP schema: role + language metadata"**; R8→ points at the existing **DP-2 decision system** (add a small "public-reason" tag on DP-2). [org `#2E6E8E`; tech `#3E7C4F`]
- The grid gets tall — either shrink row height or split into two stacked panels (P1–P3 top, P4–P6 bottom). Keep the same Richter-Schmidt-Heumüller method footnote.

**Fig. 2 — Architecture stack (`st_architecture.png`).** Five bands unchanged. Four edits, and **highlight each addition** (e.g. a red `#C0392B` edge / `#FDECEA` fill or a small "NEW" tag) so the group instantly sees the delta:
- **Token layer:** insert a fifth chip **PCC · publishing-capacity credits (soulbound, capped)** between GOV and PAY. Order left→right: REP-C, REP-R, GOV, **PCC (new)**, PAY/FUND.
- **Smart-contract layer:** add a fifth chip **Storage-quota & membership (means-based fee, PCC accounting)** after "Licensing / access".
- **Application layer:** add a chip **Synthesis / template engine (stakeholder views)** after the reviewer/curator UI.
- **Physical/node layer:** change the band subtitle from "each consortium member runs a node" to **"Consortium-funded shared storage pool; each member runs a node"** and, if space, add a small chip "Base capacity for every member".
- Keep the "trust moves down" arrow and the Script 3 / Euler source note. Optionally add a one-line legend: red = added in v3.

**Fig. 3 — File vs. chain (`st_file_vs_chain.png`).** Left "off-chain content store" panel unchanged. On the **right on-chain block**, add two rows to the key/value list (keep monospace styling):
- `roles` → `conceived: A · interviews: B · analysis: C` (shows person+role attribution, P5/R7)
- `languages` → `en · sw  (+ translation links)` (shows multilingual framing, P6/R7)
- Optionally tag these two rows "new in v3". The bottom takeaway line stays; you may append "… and now *who did which part*, in *which language(s)*."

**Fig. 4 — Token membrane (`st_token_membrane.png`).** Currently merit side (REP-C, REP-R, GOV) vs. money side (PAY). Change:
- Add a **third merit-side token box PCC · Publishing-Capacity Credit** under GOV: subtitle "earned publishing/storage quota — never bought", props "• minted by accepted reviews / curation / reuse • capped ≤10 % (review), ≤5 % (onboarding) • Oliveira archetype: usage/work token". [keep it inside the green merit panel — it is soulbound]
- Update the membrane caption to: "no amount of PAY ever mints REP **or PCC** — reputation *and* the right to publish more are earned, never purchased."
- On the money side, you may add "premium templates" to the list of what PAY buys (alongside access fees / funder rewards).

**Optional new Fig. 5 — Storage-economics loop** (only if the slides have room). A simple cycle diagram: *membership fees (means-based) → funded pool → base capacity for all → quality work (review/curation/reuse) → PCC → extra capacity (capped)*, with a crossed-out "€ → capacity" arrow to make the no-pay-to-upload rule visual. This would carry §5b on one slide.

---

## References

Citations are grouped into (i) **course-script sources** — material presented directly in the four lecture decks, which you can attribute to the course — and (ii) the **underlying primary literature** those decks cite, listed here in full for a proper academic reference section. Entries are transcribed from the bibliographies of Scripts 1–4.

### (i) Course-script sources (Prof. Dr. Sebastian Richter, DHBW Stuttgart)

- Richter, S. (Script 1): *Faire Wertverteilung in Gemeinschaften – Eine erste Designtheorie für Cloud Manufacturing.* Lecture deck. [primary source for the requirements → design-pattern method]
- Richter, S. (Script 2): *Faire Wertverteilung in Gemeinschaften – Blockchain.* Lecture deck. [trust transformation, transactions, consensus, hashing]
- Richter, S. (Script 3): *Faire Wertverteilung in Gemeinschaften – Token und Gemeinschaften.* Lecture deck. [token layer architecture, token classification, decision tree]
- Richter, S. (Script 4): *Faire Wertverteilung in Gemeinschaften – Plattformen und Plattform-Ökosysteme.* Lecture deck. [boundary resources, ecosystem theory, building blocks]

### (ii) Underlying primary literature

- Adams, J. S. (1963): Towards an Understanding of Inequity. *The Journal of Abnormal and Social Psychology*, 67(5), 422–436.
- Adamson, G., L. Wang, M. Holm & P. Moore (2017): Cloud Manufacturing – a Critical Review of Recent Development and Future Trends. *International Journal of Computer Integrated Manufacturing*, 30(4–5), 347–380.
- Adner, R. (2017): Ecosystem as Structure: An Actionable Construct for Strategy. *Journal of Management*, 43(1), 39–58.
- Antonopoulos, A. M. (2014): *Mastering Bitcoin. Unlocking Digital Crypto-Currencies.* O'Reilly, Beijing et al.
- *Dynamics of cumulative advantage and threats to equity in open science.* *Royal Society Open Science*, 9(1), article 211032. Available at royalsocietypublishing.org/rsos/article/9/1/211032. [source supplied by the group; cumulative advantage / reputation compounding — evidence for P1/P3. Complete the author list before final submission.]
- Baldwin, C. Y. & C. J. Woodard (2009): The Architecture of Platforms: A Unified View. In A. Gawer (Ed.): *Platforms, Markets and Innovation*, 19–44, Cheltenham: Edward Elgar.
- Blaschke, M., K. Haki, S. Aier & R. Winter (2019): Taxonomy of Digital Platforms: A Platform Architecture Perspective. *Proceedings of the 14th International Conference on Wirtschaftsinformatik*, Siegen.
- Boudreau, K. J. & A. Hagiu (2008): Platform Rules: Multi-Sided Platforms as Regulators. *SSRN Electronic Journal*, 18(September), 1–29.
- Boudreau, K. J. & K. R. Lakhani (2009): How to Manage Outside Innovation. *Sloan Management Review*, 50, 69–76.
- Cannon, H. M. & F. W. Morgan (1991): A Strategic Pricing Framework. *The Journal of Business & Industrial Marketing*, 6(3), 59–70.
- Cong, L. W. & Z. He (2019): Blockchain Disruption and Smart Contracts. *The Review of Financial Studies*, 32(5), 1754–1797.
- Constantinides, P., O. Henfridsson & G. G. Parker (2018): Introduction – Platforms and Infrastructures in the Digital Age. *Information Systems Research*, 29(2), 381–400.
- Cutolo, D. & M. Kenney (2020): Platform-Dependent Entrepreneurs: Power Asymmetries, Risks, and Strategies in the Platform Economy. *Academy of Management Perspectives* (In Press).
- De Reuver, M. & H. Bouwman (2012): Governance Mechanisms for Mobile Service Innovation in Value Networks. *Journal of Business Research*, 65(3), 347–354.
- De Reuver, M., C. Sørensen & R. C. Basole (2018): The Digital Platform: A Research Agenda. *Journal of Information Technology*, 33(2), 124–135.
- Euler, T. (2018): The Token Classification Framework: A Multi-Dimensional Tool for Understanding and Classifying Crypto Tokens. untitled-inc.com.
- Federal Ministry of Finance (ed.) (2019): Krypto-Token und die Distributed-Ledger-Technologie – Ein finanzmarktbezogener Überblick. *Monatsbericht des BMF*, 8–13.
- Gawer, A. (2014): Bridging Differing Perspectives on Technological Platforms: Toward an Integrative Framework. *Research Policy*, 43(7), 1239–1249.
- Ghazawneh, A. & O. Henfridsson (2013): Balancing Platform Control and External Contribution in Third-Party Development: The Boundary Resources Model. *Information Systems Journal*, 23(2), 173–192.
- Hein, A., M. Schreieck, T. Riasanow, D. S. Setzke, M. Wiesche, M. Böhm & H. Krcmar (2020): Digital Platform Ecosystems. *Electronic Markets*, 30(1), 87–98.
- Heumüller, E. & S. Richter (2018): Das Blockchain-Ökosystem als Analyse-Ansatz. *Wirtschaftsinformatik & Management*, 10(3), 60–65.
- Huseman, R. C., J. D. Hatfield & E. W. Miles (1987): A New Perspective on Equity Theory: The Equity Sensitivity Construct. *Academy of Management Review*, 12(2), 222–234.
- Iansiti, M. & R. Levien (2004): Strategy as Ecology. *Harvard Business Review*, 82(3), 1–10.
- Isckia, T., M. de Reuver & D. Lescop (2020): Orchestrating Platform Ecosystems: The Interplay of Innovation and Business Development Subsystems. *Journal of Innovation Economics & Management*, 32(2), 197–223.
- Jacobides, M. G., C. Cennamo & A. Gawer (2018): Towards a Theory of Ecosystems. *Strategic Management Journal*, 39(8), 2255–2276.
- Kapoor, R. (2018): Ecosystems: Broadening the Locus of Value Creation. *Journal of Organization Design*, 7(1), 12.
- Lackes, R. (n.d.): Transaktion. *Gabler Wirtschaftslexikon.*
- Li, B. H., L. Zhang, S.-L. Wang, F. Tao, J. Cao, X.-D. Jiang, X. Song & X.-D. Chai (2010): Cloud Manufacturing: A New Service-Oriented Networked Manufacturing Model. *Computer Integrated Manufacturing Systems (CIMS)*, 16(1), 1–7.
- Liozu, S. M. & A. Hinterhuber (2013): Pricing Orientation, Pricing Capabilities, and Firm Performance. *Management Decision*, 51(3), 594–614.
- Lipusch, N., D. Dellermann, P. Ebel, A. Ghazawneh & J. M. Leimeister (2019): Token-Exchanges as a Mechanism to Create and Scale Blockchain Platform Ecosystems. *SSRN Electronic Journal*.
- Liu, Y., L. Wang, X. V. Wang, X. Xu & P. Jiang (2019): Cloud Manufacturing: Key Issues and Future Perspectives. *International Journal of Computer Integrated Manufacturing*, 32(9), 858–874.
- Lusch, R. F., S.-L. Vargo & G. Wessels (2008): Toward a Conceptual Foundation for Service Science: Contributions from Service-Dominant Logic. *IBM Systems Journal*, 47(1), 5–14.
- Marshall, A. & U. Ojiako (2015): A Realist Philosophical Understanding of Entrepreneurial Risk-Taking. *Society and Business Review*, 10(2), 178–193.
- Mattila, J. & T. Seppälä (2018): Distributed Governance in Multi-Sided Platforms: A Conceptual Framework from Case: Bitcoin. In A. Smedlund et al. (eds.): *Collaborative Value Co-Creation in the Platform Economy*, Singapore: Springer, 183–205.
- McIntyre, D. P. & A. Srinivasan (2017): Networks, Platforms, and Strategy: Emerging Views and Next Steps. *Strategic Management Journal*, 38(1), 141–160.
- Moazed, A. & N. L. Johnson (2016): *Modern Monopolies. What It Takes to Dominate the 21st Century Economy.* New York: St. Martin's Press.
- Oliveira, L., I. Bauer, L. Zavolokina & G. Schwabe (2018): To Token or not to Token: Tools for Understanding Blockchain Tokens. *Proceedings of the 39th International Conference on Information Systems (ICIS)*, San Francisco.
- Parker, G. & M. Van Alstyne (2018): Innovation, Openness, and Platform Control. *Management Science*, 64(7), 3015–3032.
- Parker, G., M. Van Alstyne & X. Jiang (2017): Platform Ecosystems: How Developers Invert the Firm. *MIS Quarterly*, 41(1), 255–266.
- Raja, J. Z., T. Frandsen, C. Kowalkowski & M. Jarmatz (2020): Learning to Discover Value-Based Pricing and Selling Capabilities for Services and Solutions. *Journal of Business Research*, 114, 142–159.
- Rawls, J. (1971): *A Theory of Justice.* Cambridge, MA: Harvard University Press. [justice as fairness; difference principle → R6]
- Rawls, J. (1993): *Political Liberalism.* New York: Columbia University Press. [overlapping consensus / public reason → R8]
- Reichwald, R. & F. T. Piller (2009): *Interaktive Wertschöpfung. Open Innovation, Individualisierung und neue Formen der Arbeitsteilung.* Wiesbaden: Gabler.
- Richter, S., L. Schmidt & E. Heumüller (2020): Fair is Fair: A Fair Value Distribution Mechanism for Cloud Manufacturing Ecosystems. *Proceedings of the Australasian Conference on Information Systems (ACIS 2020)*, Virtual Conference.
- Richter, W. (2018): Vortrag beim IHK Blockchain-Camp. Stuttgart.
- Rochet, J.-C. & J. Tirole (2003): Platform Competition in Two-Sided Markets. *Journal of the European Economic Association*, 1(4), 990–1029.
- Rong, K., G. Hu, Y. Lin, Y. Shi & L. Guo (2015): Understanding Business Ecosystem Using a 6C Framework in Internet-of-Things-Based Sectors. *International Journal of Production Economics*, 159(1), 41–55.
- Schreieck, M. (2020): *Governing Value Creation in Digital Platform Ecosystems.* Dissertation, Technical University Munich.
- Schreieck, M., A. Hein, M. Wiesche & H. Krcmar (2018): Governance der Akteure einer digitalen Plattform. In M. Wiesche et al. (eds.): *Management Digitaler Plattformen*, Wiesbaden: Springer Gabler, 53–66.
- Szabo, N. (1997): Formalizing and Securing Relationships on Public Networks. *First Monday*, 2(9), 9–13.
- Talmar, M., B. Walrave, K. S. Podoynitsyna, J. Holmström & A. G. Romme (2018): Mapping, Analyzing and Designing Innovation Ecosystems: The Ecosystem Pie Model. *Long Range Planning* (In Press).
- Tao, F., L. Zhang, V. C. Venkatesh, Y. Luo & Y. Cheng (2011): Cloud Manufacturing: A Computing and Service-Oriented Manufacturing Model. *Proceedings of the Institution of Mechanical Engineers, Part B*, 225(10), 1969–1976.
- Tilson, D., K. Lyytinen & C. Sørensen (2010): Research Commentary – Digital Infrastructures: The Missing IS Research Agenda. *Information Systems Research*, 21(4), 748–759.
- Tiwana, A. (2014): *Platform Ecosystems. Aligning Architecture, Governance, and Strategy.* Amsterdam et al.: Morgan Kaufmann.
- Tiwana, A., B. Konsynski & A. Bush (2010): Platform Evolution: Coevolution of Platform Architecture, Governance, and Environmental Dynamics. *Information Systems Research*, 21, 685–687.
- Vargo, S. L. & R. F. Lusch (2004): Evolving to a New Dominant Logic for Marketing. *Journal of Marketing*, 68(1), 1–17.
- Vargo, S. L. & R. F. Lusch (2008): Service-Dominant Logic: Continuing the Evolution. *Journal of the Academy of Marketing Science*, 36(1), 1–10.
- UNESCO (2021): *Recommendation on Open Science.* Paris: UNESCO. Available at unesdoc.unesco.org/ark:/48223/pf0000379949. [source supplied by the group; multilingual open scientific knowledge; open engagement of societal actors → P6, R6, R7]
- von Hippel, E. & R. Katz (2002): Shifting Innovation to Users via Toolkits. *Management Science*, 48, 821–834.
- West, J. & M. Mace (2010): Browsing as the Killer App: Explaining the Rapid Success of Apple's iPhone. *Telecommunications Policy*, 34, 270–286.
- Williamson, O. E. (1985): *The Economic Institutions of Capitalism. Firms, Markets, Relational Contracting.* New York: Free Press.
- Wu, D., M. J. Greer, D. W. Rosen & D. Schaefer (2013): Cloud Manufacturing: Strategic Vision and State-of-the-Art. *Journal of Manufacturing Systems*, 32(4), 564–579.
- Yoo, Y., O. Henfridsson & K. Lyytinen (2010): The New Organizing Logic of Digital Innovation: An Agenda for Information Systems Research. *Information Systems Research*, 21, 724–735.
- Zhang, L., Y. Luo, F. Tao, B. H. Li, L. Ren, X. Zhang, H. Guo, Y. Cheng, A. Hu & Y. Liu (2014): Cloud Manufacturing: A New Manufacturing Paradigm. *Enterprise Information Systems*, 8(2), 167–187.
- Zittrain, J. L. (2005): The Generative Internet. *Harvard Law Review*, 119, 1975–2039.

