---
id: company-architecture-decisions
title: "Architecture decisions"
summary: "Architecture decision records for neon1's systems: what was chosen and why."
type: page
consumers: [ai]
pdf: false
origin: "neon1-chat, neon1-aws-core, neon1-1NEON, neon1-corpus, git history, and AWS Cost Explorer for neon1's account"
status: adopted
updated: 2026-12-28
created: 2026-11-24
edition: "1.4"
related: [company-architecture, standards-technology-decisions]
---

# Architecture decisions

Each record is one choice that shapes how neon1's systems work, numbered in the order made. [How neon1 is built](architecture.md) shows the parts.

## ADR-001: Neo reads the whole corpus

*Accepted 2026-11-08.*

Every question carries the public text Neo answers from. There's no search index to run, and an answer can't be lost to a bad search.

## ADR-002: Spending has more than one stop

*Accepted 2026-11-08.*

Neo has its own usage limits, and separate alerts and blocks cover the rest of the account. A bug, a stranger, and testing fail in different ways, so one limit isn't enough.

## ADR-003: Neo counts networks, not people

*Accepted 2026-11-08.*

Neo keeps a salted hash of the visitor's network, never the address, and each record expires. That limits abuse without building a list of visitors.

## ADR-004: A question set picks Neo's model

*Accepted 2026-11-09.*

Several models got the same questions about neon1, with traps, because a leaderboard can't show how a model handles neon1's facts. Neo runs the one that passed every case across repeated runs.

## ADR-005: Every public fact is written once

*Accepted 2026-11-09.*

The website, Neo, the Knowledge Center, and the PDFs read from this repository, so a fact is fixed in one place.

## ADR-006: A release skips only what already passed

*Accepted 2026-11-23.*

The portal's browser tests are skipped when the files and live site styles they depend on match a run that passed. Any difference, or any error in the check, runs them all.

## Sources

- [neon1-chat](https://github.com/neon1llc/neon1-chat#readme): Neo's model and checks.
- [neon1-aws-core](https://github.com/neon1llc/neon1-aws-core#readme): infrastructure and releases.
- [neon1-1NEON](https://github.com/neon1llc/neon1-1NEON#readme): the portal and its tests.
