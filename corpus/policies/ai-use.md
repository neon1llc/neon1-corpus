---
id: policy-ai-use
title: How neon1 uses AI
summary: "How AI supports research, review, and building, what stays with a person, and how your information is kept out of it."
type: policy
status: adopted
updated: 2026-12-09
created: 2026-11-09
edition: "2.3"
consumers: [site, chat, knowledge, ai]
pdf: true
published: "https://neon1.tech/knowledge/policies/ai-use/"
related: [standards-ai-quality, standards-development, standards-security-and-data, neo-chat]
---

# How neon1 uses AI

AI is part of how neon1 works: research, polish, review, and building. Pradeep Tathineni makes the decisions: what neon1 says, how its systems are built, and what ships.

## Writing and research

neon1's published code and writing start from Pradeep's own work and notes. AI helps research, revise, and shorten it. Facts, figures, and sources are checked against the original before use.

## Building

AI does much of the writing and checking of code, under direction. The architecture, the structure, the standards, and the release decisions stay with a person. Automated tests and scans run on every change. Before a production release, the changes are checked on desktop and on a phone, the paths clients rely on are tried, and a checklist is logged. Nothing reaches production without Pradeep's approval.

The [AI quality and oversight](../standards/ai-quality.md) standard sets how AI is tested and where a person stays in charge. AI tools change quickly, so this page describes the practice, not the products.

## How it fits together

One loop runs through everything: research and decide, polish and build with AI's help, then check the result. Automated tests run on every change, and each change goes to a private copy of the site and 1NEON first. It's reviewed there, the release is approved, and it goes live. neon1's words are written once, in the same corpus that holds this page, and the site, Neo, and 1NEON read from it, so a fact changes in one place. It's public, so you can read what Neo and the AI tools work from. After release, budgets and caps watch spend and misuse, and a weekly refresh keeps Neo's documents current. When a model changes, Neo's test questions decide whether the new one replaces the old. [How neon1 is built](../company/architecture.md) shows the parts.

## Neo

Neo, the chat on neon1.tech and in 1NEON, is an automated assistant and says so. It answers from neon1's public documents, can't take actions, and doesn't keep your messages. It's run against a fixed set of prospect questions before it changes, and its rules are public in [Neo's directives](../neo/chat.md). When it can't answer, it offers Pradeep by email or a call.

## Trin

Trin, the project assistant inside 1NEON, answers questions about your organization's own projects, items, and pages, with a link to where it found each answer. It's an automated assistant too: it suggests, can't change anything, and keeps neither your questions nor its answers. What it sends to its model, and for how long its search index lasts, is in the [privacy policy](privacy.md).

## AI in what neon1 builds for you

AI features inside a system built for you are a separate matter. They're tested and released under the [AI quality and oversight](../standards/ai-quality.md) standard.

## Your information

- Your confidential information, passwords, and payment details don't go into an AI service unless you've approved that service in writing.
- Health information goes into an AI service only if you've approved it and the service is covered by a business associate agreement.
- Many projects don't need your data in an AI tool at all, and they're set up that way where possible.

## Questions

Ask at [hello@neon1.tech](mailto:hello@neon1.tech) how AI was or wasn't used in your project.
