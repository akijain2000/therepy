# Therepy

Therepy is a private concept project for a therapist-facing product:

> a second brain for therapy continuity that turns session transcripts into a
> living patient memory and generates sharper pre-session briefs over time.

This repository currently contains a **communication prototype**, not a full
production app. The main thing that exists today is a polished static mockup
site plus a detailed product design spec.

## What This Repo Is

This repo exists to make the idea legible to another person quickly:

- what the product is
- what problem it is trying to solve
- what has already been decided
- what is still unresolved
- what the next contributor should do

If someone opens this repo cold, they should not need the original chat thread
to understand the project.

## Read This First

Suggested reading order:

1. `README.md` — fast orientation
2. `CONTEXT.md` — the full project context, decisions, status, and next steps
3. `DESIGN.md` — the product/design spec
4. `index.html` — the therapist-facing mockup page

## Current Thesis

The core idea is **not** “AI therapy notes.”

The thesis is:

- each session transcript updates a patient-specific memory layer
- the memory keeps facts, inferences, and open questions separate
- over time, the system gets better at helping the therapist prepare for the
  next session
- the first felt value should be the **pre-session brief**

This makes the product more like a therapist second brain than a summary tool.

## What Exists Today

### 1. Therapist-facing mockup site

Files:

- `index.html`
- `styles.css`
- `app.js`

What it does:

- explains the product in calm, trust-first language
- shows Mermaid diagrams for:
  - system flow
  - compounding quality across sessions
  - the trust model
- explains benefits, boundaries, and the specific ask to the therapist

### 2. Product spec

File:

- `DESIGN.md`

What it contains:

- product thesis
- design constraints
- recommended architecture direction
- v0 scope
- trust model
- merge rules
- success criteria
- reviewer concerns

### 3. Context handoff

File:

- `CONTEXT.md`

What it contains:

- why this project exists
- what decisions were already made
- what is intentionally unresolved
- what a new contributor should do next

## Current Status

Status right now:

- the **concept page exists**
- the **design spec exists**
- the repo is set up for simple static hosting
- the codebase is still **pre-product**
- no real ingestion, memory engine, or brief generation exists yet

This is still a concept/prototype repo, not a working software system.

## Key Decisions Already Made

- The product is **brief-first**, not graph-first.
- The background wiki/memory is the engine, not the primary UI.
- The first version should be **transcript-only**.
- The first version should stay **local-first and private**.
- Facts, hypotheses, and unresolved questions must remain distinct.
- The project should prove that session 3 is meaningfully better than session 1
  before chasing integrations or polish.

## What Is Still Open

Important unresolved decisions:

- whether therapist review of inferred/open memory is true v0 or v0.5
- the exact transcript input contract
- the exact evaluation protocol and benchmark
- the final memory record shape
- whether implementation should begin as an offline eval harness before any UI

These are described in more detail in `DESIGN.md` and `CONTEXT.md`.

## Local Preview

From this directory:

```bash
python3 -m http.server 4173
```

Then open:

```text
http://localhost:4173
```

## Deployment

This repo is set up as a simple static site and is suitable for Vercel or
similar static hosting.

## Repo Layout

```text
Therepy/
├── README.md      # quick orientation for new people
├── CONTEXT.md     # project context, decisions, and next-step handoff
├── DESIGN.md      # product/design spec
├── index.html     # therapist-facing mockup page
├── styles.css     # site styling
└── app.js         # Mermaid initialization
```

## One-Sentence Summary

If you only remember one thing:

**Therepy is a concept for a therapist second brain that gets better across
sessions and expresses that value through a much stronger pre-session brief.**
