---
id: guides-use-case-workflows
title: "Workflow automation"
summary: "Integrating business systems, automating processes, and building the software in between: when it's worth doing, what neon1 delivers, and how neon1 chooses the right tool."
type: guide
status: adopted
updated: 2026-12-09
created: 2025-09-10
edition: "2.5"
consumers: [chat, knowledge, ai]
pdf: true
audience: "Businesses and organizations whose systems need to work together, and the people who run them"
related: [services, standards-discovery-and-delivery, standards-technology-decisions, examples-proposal]
---

# Workflow automation

## When it's worth doing

- Two or more systems of record disagree, such as inventory, orders, customers, or invoices, and exceptions are reconciled by hand.
- A vendor sync or script breaks quietly, and nobody owns it.
- Reporting needs data from several systems that don't export cleanly.
- Approvals, reconciliation, or handoffs span teams or tools.
- Documents arrive in volume and need structured extraction with human review.
- A customer-facing or internal application is needed beside the existing stack.

## What neon1 does

- **Integration.** APIs, webhooks, and event-driven sync between CRM, ERP, point-of-sale, accounting, scheduling, and document systems, with identifiers mapped and a clear source of truth for each record.
- **Exception handling.** Retries, idempotency, reconciliation reports, and a queue for anything that needs a person, so failures are visible rather than silent.
- **Custom pieces.** Small services and screens where configuration can't meet the requirement. Larger applications are [custom software](use-case-custom-software.md).
- **Reporting and visibility.** Data consolidated into dashboards and reports that people use.
- **AI where it earns its place.** Document classification and extraction with review, measured against real samples.

## What you get

- An integration map and data ownership rules.
- A working implementation in your accounts.
- Tests against agreed acceptance criteria, including failure cases.
- Monitoring, and a runbook for each integration.

## What it needs from you

- Admin access to the systems involved.
- Vendor API terms and limits.
- A person who knows the process.
- Sample data that shows the exceptions as well as the normal case.

## The lightest tool that works

neon1 starts with what you already own, then chooses the lightest tool that covers the need:

- **Native integration or marketplace app.**
- **Integration platform,** such as n8n, Zapier, or Make, which neon1 recommends and sets up.
- **A documented manual step,** where volume is low and it costs less than software.
- **Custom code** for the rest.

Your working systems of record stay in place, and your accounts and data stay yours. Vendor API limits and data quality shape the design, so discovery checks both before the estimate is set.

[Book a call](../engagement/contact.md) with the systems involved and where the process breaks.
