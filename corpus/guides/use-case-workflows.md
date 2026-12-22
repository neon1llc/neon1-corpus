---
id: guides-use-case-workflows
title: "Business systems integration"
summary: "Evaluate cross-system synchronization, reconciliation, and exception handling without replacing capable existing systems."
type: guide
status: adopted
updated: 2026-11-19
created: 2026-11-09
edition: "1.3"
consumers: [knowledge, ai]
pdf: true
audience: "Business owners, operations leaders, and technical teams"
related: [services, standards-discovery-and-delivery, examples-proposal]
---

# Business systems integration

> [!example] Illustrative engagement, not a client result
> This scenario shows how to evaluate and deliver an integration. Scope and feasibility depend on the actual systems.

## The situation

An established retailer uses a POS, an online store, inventory software, and accounting. The systems work individually. Different identifiers, API limits, returns, and delayed updates make reconciliation across channels difficult.

## Compare approaches

Check native integrations and the existing providers first. Compare an integration platform, a targeted adapter, and a scheduled reconciliation report. Evaluate vendor permissions, rate limits, total cost, operating responsibility, and the effort of recovering a failed update.

## Define the result

Agree the source of truth for each field, an identifier map, update deadlines, and the exceptions that require a person. Success might mean every synthetic event is either reconciled once or appears in an actionable exception queue. Set actual thresholds from business requirements.

## Implement and test

- Replay duplicate events and verify they do not create duplicate records.
- Isolate unknown identifiers and inconsistent refunds for review rather than guessing.
- Make delayed vendor updates visible and recover without losing the original event.
- Reconcile totals against each system before enabling writes.

A vendor may not expose the API the project needs. In that case, a read-only report or a narrower scope can be more useful than a fragile integration.

## Handover

Provide the integration map, configuration and code, test evidence, exception procedure, vendor dependencies, and named maintenance responsibilities. Keep existing systems operating during rollout and document how to disable the integration.

[Inspect a fictional integration project](https://neon1.tech/1NEON/example), or [discuss your environment](../engagement/contact.md).
