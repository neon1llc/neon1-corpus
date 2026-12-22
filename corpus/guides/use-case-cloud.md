---
id: guides-use-case-cloud
title: "Focused cloud modernization"
summary: "A scoped assessment or migration within an existing engineering team, with explicit acceptance, cost, cutover, rollback, and ownership."
type: guide
status: adopted
updated: 2026-11-19
created: 2026-11-09
edition: "1.3"
consumers: [knowledge, ai]
pdf: true
audience: "Engineering leads, CTOs, and technical teams"
related: [services, standards-technology-decisions, standards-reliability-and-recovery, standards-development]
---

# Focused cloud modernization

> [!example] Illustrative engagement, not a client result
> This scenario assumes a capable engineering team with established infrastructure and release practices.

## The situation

A software team wants to move one workload while continuing its product commitments. It already uses infrastructure as code, monitoring, and reviewed releases. An independent engineer owns the migration assessment and implementation within the team's conventions.

## Establish the decision

Review dependencies, service objectives, access boundaries, utilization, recurring cost, and the team's proposed architecture. Compare retaining the current workload, targeted configuration changes, a managed service, and migration. Include engineering effort and operational responsibility in the comparison.

## Agree the scope

Define the workload and excluded dependencies, the client's technical owner, review points, data reconciliation, cutover conditions, and rollback triggers. Schedule follows these constraints and current capacity rather than a generic project duration.

## Implement and evaluate

Use a representative non-production environment to check compatibility, performance, access, deployment, failure recovery, and operating cost. Preserve existing delivery controls. Record failures and their resolutions when encountered; postpone cutover if an acceptance condition is unmet.

## Transfer ownership

The team reviews the infrastructure changes, operational instructions, test evidence, and rollback procedure. Remove temporary access and establish the maintenance owner. The review may conclude that keeping the current architecture is the better investment.

For AI applications, establish a separate evaluation of existing products, data permissions, source quality, failure behavior, and cost. A successful prototype does not establish reliable production behavior.

[Discuss an architecture review or scoped implementation](../engagement/contact.md).
