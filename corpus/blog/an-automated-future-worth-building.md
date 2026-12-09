---
id: blog-an-automated-future-worth-building
title: "What I check before automating a task"
summary: "Four checks before software or AI takes over a task: what happens when it goes wrong, what it may do, whether its answers can be verified, and who decides."
type: post
topic: whats-and-whys
status: draft
updated: 2026-12-09
created: 2026-12-08
edition: "0.2"
consumers: [blog, ai]
pdf: false
audience: "People building, buying, or working alongside automation and AI"
related: [standards-ai-quality, policy-ai-use]
---

# What I check before automating a task

Much office work is moving information from one place to another. Someone reads an appointment request, checks the calendar, and types the details into a second system. Ordinary software can do most of that. A calendar knows whether a slot is free without asking a language model. AI earns its place where the input is language or images that don't fit a database field, such as an email asking for "sometime Thursday afternoon."

Before I build either kind, I check four things.

**What happens when the expected thing doesn't.** The same message arrives twice. Two people ask for one slot. A connection drops halfway through. Staff need one place to review whatever the system couldn't handle.

**What it's allowed to do.** I treat an automated worker as another identity on the network, with its own credentials, only the permissions the job needs, and a record of what it did. A program that prepares invoices doesn't need permission to move money. A program that reads email must not act on instructions it finds in an email, because whoever wrote the message may be trying to steer it. OWASP lists this, [prompt injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/), first among the risks to AI applications. Anything with serious consequences waits for a person with the authority to approve it, and there's always a way to switch the automation off.

**Whether its answers can be checked.** An assistant that answers from a company's documents shows which passage supports each answer, and says so when none does. A citation alone proves little, since the source can exist and say something else. So I test whether the cited passage supports the answer, including when two documents disagree.

**Who decides.** I'm comfortable with software sorting documents or drafting a reply. I'm not comfortable with it deciding who gets a job, medical care, housing, or financial help. The [OECD AI Principles](https://oecd.ai/en/dashboards/ai-principles/P7) ask that a person affected by a decision like that be able to understand it and challenge it. That takes a reviewer with the time, information, and authority to change the outcome.

Before any of it, I ask the people who do the task now what they'd rather spend that time on.

The full method is in neon1's [AI quality and oversight standard](../standards/ai-quality.md).

## Sources

- [LLM01: Prompt injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/), OWASP: how content a model reads can redirect what it does.
- [Transparency and explainability](https://oecd.ai/en/dashboards/ai-principles/P7), OECD AI Principles: people should understand when they deal with an AI system and be able to challenge outcomes.
- [AI quality and oversight](../standards/ai-quality.md), neon1: how AI is tested, limited, and released in stages.
