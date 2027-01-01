---
id: company-glossary
title: Glossary
summary: "The names and technical terms used across neon1's documents, each in a sentence or two."
type: page
status: adopted
updated: 2027-01-01
created: 2025-08-05
edition: "1.20"
consumers: [ai]
pdf: true
origin: "neon1's internal glossary, extended with the terms the standards use"
related: [company-names, standards-reliability-and-recovery, standards-security-and-data]
---

# Glossary

## neon1's own names

| Term | Meaning |
|---|---|
| **neon1** | The name neon1 LLC does business under. See [the names](names.md) |
| **N1 Supply LLC** | A company owned by neon1 LLC, for product experiments |
| **1NEON** | neon1's client portal at neon1.tech/1NEON, where projects, decisions, files, and invoices live |
| **bright** | neon1's place to learn and be tutored, at neon1.tech/bright. Always written lowercase, like neon1. See [the names](names.md) |
| **Neo** | The automated assistant on neon1.tech, answering about neon1 from its public documents, and general technology questions |
| **neon1 account** | One sign-in for 1NEON and bright. A 1NEON account or a bright account is what that person has in each place |
| **AI credit** | What Neo's Project tab in 1NEON is paid from: $0.75 free each month, then credit added at cost |

## Working together

| Term | Meaning |
|---|---|
| **Discovery** | Learning one real task before proposing anything |
| **Scope** | What's included, what isn't, and how we'll know it's done |
| **Change request** | A written, priced change to agreed scope, approved before work |
| **Acceptance** | Your recorded decision that the work passed its agreed checks |
| **Handover** | The point where you can run it without neon1, with instructions, ownership, and exports |
| **Care** | Optional scheduled attention to a named workflow, within an agreed allowance |

## Reliability

| Term | Meaning |
|---|---|
| **SLI** | Service level indicator: what's measured, such as the share of requests handled correctly |
| **SLO** | Service level objective: the target for an SLI over a set window |
| **SLA** | Service level agreement: a contractual promise with consequences |
| **RTO** | Recovery time objective: the longest acceptable time to restore a service |
| **RPO** | Recovery point objective: how much recent data you can afford to lose |
| **3-2-1 backup** | Three copies, two kinds of storage, one away from the building |

## Security and privacy

| Term | Meaning |
|---|---|
| **MFA** | Multi-factor authentication: a second proof of identity beyond a password |
| **Kerckhoffs's principle** | A system should stay secure even if everything about it except the key is public. Also called open design. See [secure in the open](../policies/security.md#secure-in-the-open) |
| **Least privilege** | Giving each person or system only the access the job needs |
| **PHI** | Protected health information under HIPAA, the U.S. health privacy law |
| **BAA** | Business associate agreement: required before a vendor handles PHI for a health practice |
| **SOC 2** | An independent audit report on a company's security controls |
| **NIST CSF** | The NIST Cybersecurity Framework, a map of security responsibilities |
| **WCAG** | Web Content Accessibility Guidelines. neon1.tech aims for version 2.2, level AA |

## Cloud and AI

| Term | Meaning |
|---|---|
| **IaC** | Infrastructure as code: cloud resources described in reviewed files instead of clicked into a console |
| **CI/CD** | Automated checks and deploys that run on every change |
| **RAG** | Retrieval-augmented generation: an AI assistant that answers from your own documents |
| **Evaluation set** | Real examples with expected answers, used to test an AI system before anyone relies on it |
| **Prompt injection** | Text hidden in a document or web page that tries to make an AI system misbehave |
