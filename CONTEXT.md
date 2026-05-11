# Therepy Context

This file is the high-signal handoff for anyone new to the repo.

It answers:

- why this project exists
- what has already been decided
- what is built vs not built
- what the current risks are
- what the next person should do

## Why This Exists

The original idea came from a therapy workflow:

- therapist and patient talk on Google Meet
- transcripts can be captured
- instead of leaving each conversation as isolated text, an LLM-backed wiki can
  accumulate memory across sessions
- before the next session, the therapist gets a much better briefing package

The important insight was that the value is not in transcript storage.

The value is in **continuity**.

## Product Framing

This project is currently framed as:

> a therapist second brain for longitudinal pre-session briefing

That means:

- session transcripts are the raw input
- the system builds patient memory in the background
- memory improves across multiple sessions
- the therapist sees the benefit first as a pre-session brief

The project is explicitly **not** trying to be:

- an AI therapist
- a clinical authority
- a generic note-taking app
- a documentation-only tool

## Current Artifacts

### `index.html`

The static mockup site. Its job is communication.

It should help a therapist understand:

- what the product is
- how it works
- what the benefits are
- what the trust model is
- what feedback is being asked from them

### `DESIGN.md`

The design/spec document.

This is the most detailed artifact in the repo. It includes:

- product thesis
- v0 architecture direction
- scope and constraints
- merge rules
- trust model
- success criteria
- unresolved reviewer concerns

### `README.md`

The repo onboarding layer for a new person.

## What Has Already Been Decided

These decisions are intentional and should not be re-litigated casually:

1. **Brief-first, not graph-first**
   The graph/wiki is the engine. The therapist should feel value through the
   brief first.

2. **Transcript-only v0**
   The first version should prove the compounding loop with transcripts before
   expanding to therapist-note input or other ingestion modes.

3. **Local-first and privacy-aware**
   The idea lives in a sensitive domain. Local/private defaults matter.

4. **Separate facts from interpretation**
   The design assumes at least three distinct categories:
   - Observed
   - Inferred
   - Open

5. **Prove compounding value before expanding**
   If session three is not clearly better than session one, the product thesis
   has not yet been proven.

## What Is Built Today

Built:

- therapist-facing mockup page
- repo docs
- design spec

Not built:

- transcript ingestion pipeline
- memory engine
- extraction prompts
- merge engine
- brief generation system
- review flow
- any real app backend or database layer

This is still a communication-and-design repo.

## Core Product Loop

The intended product loop is:

1. paste transcript
2. extract memory candidates
3. update patient memory
4. generate better brief next time

The important claim is that this loop should compound over multiple sessions.

## Current Risks

The design work surfaced a few real risks:

### 1. False certainty

If the system blends facts and interpretations, it becomes dangerous and noisy.

### 2. Overbuilding

It is easy to accidentally build:

- graphs
- dashboards
- integrations
- “smart” features

before proving the core compounding-value loop.

### 3. Ambiguous trust model

There is still an open question around whether inferred/open memory should
require therapist review in true v0 or only in v0.5.

### 4. Thin evaluation

A single synthetic patient is not enough. The project needs a more disciplined
benchmark than “this seems better.”

## Best Current Build Direction

If someone starts implementation, the cleanest path is:

### Gate A: offline proof

Build an eval harness first:

- 3 synthetic patients
- 3 sessions each
- baseline “latest-session summarizer”
- typed-memory brief generator
- scored comparison rubric

Only move on if the typed-memory brief actually beats the baseline.

### Gate B: thin product shell

After the offline proof works:

- add minimal UI
- patient list
- session input
- brief output
- citation drill-down

Do not start with a big app.

## What A New Contributor Should Do First

If you are picking this up fresh:

1. Read `README.md`
2. Read `DESIGN.md`
3. Keep the repo in concept/prototype mode unless the benchmark is defined
4. Decide whether v0 includes therapist review for inferred/open memory
5. Write the eval protocol before building any larger software surface

## Short Version

Therepy is not trying to summarize a session better.

It is trying to help a therapist carry forward the right memory across many
sessions, then turn that memory into a better pre-session brief.
