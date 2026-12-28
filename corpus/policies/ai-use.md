---
id: policy-ai-use
title: How neon1 uses AI
summary: "Where the line sits between the tools and the person responsible."
short:
  - "A person decides what neon1 says, builds, and ships. AI helps do it faster."
  - "Your confidential information, passwords, and payment details stay out of AI services unless you approve one in writing."
  - "[AI credit](#ai-credit) costs what the use costs neon1, with no markup."
type: policy
status: adopted
updated: 2026-12-28
created: 2026-11-09
edition: "2.9"
consumers: [site, chat, knowledge, ai]
pdf: true
published: "https://neon1.tech/knowledge/policies/ai-use/"
related: [standards-ai-quality, standards-development, standards-security-and-data, neo-chat, guides-ai-at-work]
---

# How neon1 uses AI

I write and publish under my own name, and I make the decisions: what neon1 says, how its systems are built, and what ships. AI is part of how I work. It helps me research, polish, review, and build faster.

## Where the work comes from

Everything neon1 publishes, code and writing, builds on years of my own work: what I've learned and checked, the curricula I wrote, the guides and documentation I built, and constant study.

### Research

AI is my main tool for broad research, current and historical. I check facts, figures, and sources against the original before I use them.

### Writing

AI also reviews and polishes what I write, for a consistent voice and a short length. That matters to me because I tend to overwrite, whether it's a blog post a few people read or a comment no one will. AI helps me say it in fewer words, so I don't waste your time.

None of this plays down my part. The ideas are mine, and so are the hours of building, trying, refining, and getting something ready to share.

I use AI the way I think it should be used: carefully, with limits and a person in charge, to get more out of what I already know. I say so plainly because I respect the work, the people who read it, and the places it appears.

## Building

AI does much of the writing and checking of code, under Pradeep's direction. The architecture, the structure, the standards, and the release decisions are his, along with how things are organized and when they're done. Automated tests and scans run on every change.

Before a production release, he looks at what changed on desktop and on a phone, tries the paths clients rely on, logs a checklist, and approves it. Nothing reaches production without that approval.

The [AI quality and oversight](../standards/ai-quality.md) standard sets how AI is tested and where a person stays in charge. AI tools change quickly, so this page describes how neon1 works, not which products it uses.

## How it fits together

One loop runs through everything:

1. A person researches and decides.
2. They polish and build with AI's help, and check the result.
3. Automated tests run on every change, and it goes to a private copy of the site and 1NEON.
4. It's reviewed there, the release is approved, and it goes live.
5. After release, budgets and caps watch spend and misuse, and a weekly refresh keeps Neo's documents current.

neon1's words are written once, in the public corpus that holds this page. The site, Neo, and 1NEON read from it, so a fact changes in one place, and you can read what Neo and neon1's AI tools work from.

When a model changes, Neo's test questions decide whether the new one replaces the old. [How neon1 is built](../company/architecture.md) shows the parts.

## Neo

Neo, the chat on neon1.tech (and the first tab of the round button in 1NEON), is an automated assistant and says so.

- **What it does:** it answers from neon1's public documents. When it can't answer, it offers Pradeep by email or a call.
- **What it doesn't:** it can't take actions, and it doesn't keep your messages.
- **How it's checked:** it's run against a fixed set of prospect questions before it changes, and its rules are public in [Neo's directives](../neo/chat.md).

### Neo inside 1NEON

Neo's Project tab inside 1NEON is an automated assistant too.

- **What it does:** it answers questions about your organization's own projects, items, and pages, and how to use 1NEON from its guide and FAQ, with a link to where it found each answer.
- **What it doesn't:** it suggests, can't change anything, and keeps neither your questions nor its answers.
- **What it costs:** each answer is paid from your [AI credit](#ai-credit) and shows what it cost.

What it sends to its model, and for how long its search index lasts, is in the [privacy policy](privacy.md).

## AI credit

Where an AI tool asks a model to work for you, it's paid for from AI credit: bright's writing tools, and Neo in 1NEON. One balance covers both, on one account. Neo on neon1.tech stays free.

- **Free each month:** every adult account gets $0.75 of credit. All free credit together is capped at $15 a month, so free use can't run past neon1's budget.
- **Adding more:** in 1NEON on your profile, or in bright. Choose $5, $10, $20, or $50, or any whole dollar from $5 to $500.
- **Price:** what the use costs neon1 and nothing more: what Amazon charges for the words the model read and wrote, a fraction of a cent for the servers that run it, and the card or bank fee on what you paid.
- **Fees:** adding $10 by bank costs $10.08 and by card $10.61 (the card fee is 2.9% plus 30 cents, the bank fee 0.8%). Your account shows that breakdown before you pay.
- **No profit:** neon1 makes no money from it, because the lessons and sources it works from are public.
- **Keeping it:** credit doesn't expire, and what you haven't used is refunded on request.
- **Seeing it:** each answer shows what it cost, and your account lists every use. Children's accounts never reach it.

## AI in what neon1 builds for you

AI features inside a system built for you are a separate matter. They're tested and released under the [AI quality and oversight](../standards/ai-quality.md) standard.

## Your information

- Your confidential information, passwords, and payment details don't go into an AI service unless you've approved that service in writing.
- Health information goes into an AI service only if you've approved it and the service is covered by a business associate agreement.
- Many projects don't need your data in an AI tool at all, and they're set up that way when possible.

## Questions

Ask at [hello@neon1.tech](mailto:hello@neon1.tech) how AI was or wasn't used in your project.
