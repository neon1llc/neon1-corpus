---
id: company-architecture-decisions
title: "Architecture decisions"
summary: "Architecture decision records for neon1's systems: what was chosen, why, and what would change it."
type: page
consumers: [ai]
pdf: false
origin: "neon1-chat, neon1-aws-infrastructure, neon1-1NEON, neon1-corpus, git history, and AWS Cost Explorer for neon1's account"
status: adopted
updated: 2026-12-09
created: 2026-11-24
edition: "1.2"
related: [company-architecture, standards-technology-decisions]
---

# Architecture decisions

Each record is one choice that shapes how neon1's systems work, numbered in the order made. [How neon1 is built](architecture.md) shows the parts.

## ADR-001: Neo reads the whole corpus

*Accepted 2026-11-08.*

Every question carries the public text Neo answers from, about 157,000 characters. There's no search index to run, and an answer can't be lost to a bad search. A question costs about 0.6 cent at most, computed from the prompt size and November's token prices.

Search gets added when the text nears the 170,000-character limit.

## ADR-002: Spending has more than one stop

*Accepted 2026-11-08.*

Neo takes 6 questions a minute and 15 an hour from one visitor, and 60 a day in total, a cap set from the measured cost of a question. Separate limits cover internal use: a daily Bedrock alert, and a monthly block on the admin access and the evaluation role. A bug, a stranger, and internal testing fail in different ways, so one limit isn't enough.

## ADR-003: Neo counts networks, not people

*Accepted 2026-11-08.*

Neo keeps a salted hash of the visitor's network, never the address, and each record expires. That's enough to limit abuse without building a list of visitors. If a counter can't be written, Neo refuses the question. People who share a network share a limit, so every refusal offers neon1's email and a free call. A firewall with bot checks comes once there's traffic worth protecting.

## ADR-004: A question set picks Neo's model

*Accepted 2026-11-09.*

Neo runs Qwen3 Next 80B on Amazon Bedrock. Seven models answered the same questions about neon1, with traps such as a price neon1 doesn't publish, because a leaderboard can't show how a model handles neon1's facts. Qwen passed every case across repeated runs, at about the price of the model that once repeated a planted price.

A model that passes the same questions for less would replace it. One run varies by about two questions, so a result is read as a range.

## ADR-005: Every public fact is written once

*Accepted 2026-11-09.*

The website, Neo, the Knowledge Center, and the PDFs read from this repository, so a fact is fixed in one place. The cost is that each of them picks up a change on its own schedule, so each is checked after a release. This gets revisited if keeping them in step took more work than keeping copies.

## ADR-006: A release skips only what already passed

*Accepted 2026-11-23.*

The portal's browser tests are skipped when the files and live site styles they depend on match a run that passed. Any difference, or any error in the check, runs them all. Replaying identical inputs cost time without showing anything new. With the tests split into parts too, the portal deploy went from about 26 minutes to about 2.5.

The skip goes if a release passed this way and failed live. GitHub also skips the steps that follow a skipped one, so the release job checks each result itself.

## Sources

- [neon1-chat](https://github.com/neon1llc/neon1-chat#readme): Neo's model, limits, and checks.
- [neon1-aws-infrastructure](https://github.com/neon1llc/neon1-aws-infrastructure#readme): budgets, blocks, and releases.
- [neon1-1NEON deploy workflow](https://github.com/neon1llc/neon1-1NEON/blob/main/.github/workflows/deploy.yml): the skip and the release condition.
- Git history in these repositories: the dates.
- AWS Cost Explorer for neon1's account, November 2026: token prices.
