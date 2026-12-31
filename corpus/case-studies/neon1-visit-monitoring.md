---
id: case-neon1-visit-monitoring
title: "Visit monitoring with a choice"
summary: "Monitoring neon1 wrote itself, with a choice for each kind of record."
type: case-study
status: adopted
client: neon1
area: privacy
kind: own
role: "Design, build, and operation"
when: "2026"
updated: 2027-01-01
created: 2026-12-29
edition: "1.1"
consumers: [site, chat, knowledge, ai]
pdf: true
key: neon1-monitoring
order: 12
stat_key: "4 choices"
stat: "each on or off by itself"
short_problem: "Understand how public pages are used, with a way to turn it off."
short_work: "neon1's own collector, checked in the page and again on the server."
short_results: "Live on the public website."
short_after: "Records expire on their own."
---

# Visit monitoring with a choice

A project in [how neon1 runs itself](neon1-runs-itself.md). neon1 is the client.

## Needs

- See how public pages are used and find problems.
- A separate choice for visits, activity, sources, and returns.
- No outside analytics.
- Typed and pasted words left out.
- Session recordings kept 30 days, and other records 90.

## Execute

neon1 wrote [its own monitoring](../company/architecture.md#recording-a-visit) on AWS.

- The page checks the visitor's choice, and the server checks it again before keeping anything.
- It starts on, and anyone can turn it off. Where the law calls for it, it starts off and asks first.
- Once someone types, pastes, or chooses a file, the recording keeps no words.
- Records expire on their own.

## Observe

Monitoring is live on the public website. Anyone can change their choices in [privacy settings](https://neon1.tech/#privacy-settings).

## Normalize

[How neon1 monitors and records activity](../company/monitoring.md) says what is recorded, for how long, and how to turn it off.
