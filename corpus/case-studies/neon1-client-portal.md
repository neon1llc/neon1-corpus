---
id: case-neon1-client-portal
title: "A portal for client work"
summary: "One place for a client project, from the first call to handover."
type: case-study
status: retired
client: neon1
area: client portal
kind: own
role: "Design, build, and operation"
when: "2026"
updated: 2026-12-29
created: 2026-12-29
edition: "1.0"
consumers: [site, chat, knowledge, ai]
pdf: true
key: neon1-portal
order: 10
stat_key: "7 years"
stat: "· signed records kept unchanged"
short_problem: "Proposals, decisions, files, and invoices in one place."
short_work: "1NEON, a portal with its own API, no passwords, and payments through Stripe."
short_results: "Live, with a demo anyone can try."
short_after: "Released from tested code, backed up daily."
---

# A portal for client work

A project in [how neon1 runs itself](neon1-runs-itself.md). neon1 is the client.

## Needs

- One place for a project's proposals, signed decisions, files, invoices, and results.
- Signed decisions, invoices, and payments kept unchanged for 7 years.
- No passwords to keep or lose.
- Card and bank details that never reach neon1.
- A copy of everything, whenever the client's admin wants it.

## Execute

neon1 built [1NEON](../products/1neon.md), a web app with [its own API on AWS](../company/architecture.md#inside-1neon), defined in Terraform.

- Sign-in is an [emailed code or a passkey](../company/architecture.md#signing-in-to-1neon).
- Files go to private storage and are scanned for malware.
- [Invoices are paid](../company/architecture.md#paying-an-invoice) on Stripe's checkout page.
- Signatures, invoices, and payments are also copied to write-protected storage.

## Observe

1NEON is live at [neon1.tech/1NEON](https://neon1.tech/1NEON/). You can [try the demo](https://neon1.tech/1NEON/demo/) with made-up data, or read the [code](https://github.com/neon1llc/neon1-1NEON).

## Normalize

A change is [tried on dev](../company/architecture.md#trying-a-change-on-dev-first) before it [ships](../company/architecture.md#how-a-change-ships). Records and files are backed up every day, with a copy in a separate account.
