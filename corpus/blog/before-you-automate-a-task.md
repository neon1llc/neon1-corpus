---
id: blog-before-you-automate-a-task
title: "Four checks before you automate a task"
summary: "What to settle before software or AI takes over a job someone does by hand today."
short:
  - "Decide where the odd cases go, what the automation may touch, how you'll check its answers, and which decisions stay with a person."
  - "Use ordinary software where the rules are clear, and AI where the input is messy language or images."
  - "[Start with one task](#start-with-one-task) this week."
type: post
topic: ai
status: adopted
updated: 2027-01-01
created: 2026-12-08
about_on: 2026-10-20
about: "A survey counted AI agents' mistakes"
byline: "Pradeep Tathineni"
edition: "1.3"
consumers: [chat, blog, ai]
pdf: false
audience: "Anyone building, buying, or working beside automation and AI"
related: [guides-ai-at-work, guides-before-you-buy, policy-ai-use]
---

# Four checks before you automate a task

An email arrives at a busy front desk: "Can I come in sometime Thursday afternoon? Same as last time." Someone reads it, opens the calendar, looks up what last time was, types it all into a second system, writes back, and then does the same thing forty more times.

Nobody took that job to copy text between windows. I am firmly in favor of handing such work to a machine, which returns a person's afternoon to them, and the tools to do it are better than they have ever been.

Two kinds of tool can share that work:

| Tool | Where it is strongest | At the front desk |
|---|---|---|
| Ordinary software | Where the rules are clear | A calendar knows for certain whether 2 p.m. is open |
| AI | Where the input is messy language or images | Making sense of "sometime Thursday afternoon" |

Many good automations use both, and I would generally give AI the smaller part, because clear rules are easier to check.

The ones already in use still make mistakes. In [a survey of 1,030 US professionals](https://www.nylas.com/agentic-ai-report-h2-2026) who build, buy, or influence AI systems, published October 20, 2026, 54 percent said an AI agent had made a mistake in the past 90 days. Most often it had set off work the team had to undo.

I do not read that figure as a reason to hold back, although I do regard it as a strong reason to settle four things before you build or buy one.

## 1. Where the odd cases go

The usual case is the easy part, so spend your attention on the unusual ones. Ask what happens when the same message arrives twice, when two people want the same slot, or when the connection drops halfway through.

There should be one place where a person sees everything the automation couldn't handle, because without it you'll learn about the failures from the people it failed.

## 2. What it's allowed to touch

Treat the automation like a new hire on the first day. It gets its own account, access to what the job needs and nothing else, and a record of what it does. A program that prepares invoices has no reason to be able to move money.

AI needs one more limit. Whoever writes an email to your office is also writing to the AI that reads it, and they can slip in instructions of their own. Security people call that prompt injection, and it's first again on the 2026 [OWASP list](https://genai.owasp.org/resource/owasp-genai-llm-top-10-2026/) of risks in AI applications.

The list's authors have [plain advice](https://www.helpnetsecurity.com/2026/08/06/owasp-2026-llm-top-10-released/):

> "Stop trying to build a model that cannot be fooled. Build the system around it, so that when the model is fooled, and it will be, nothing important breaks."

In practice, that means having a person approve anything that spends, sends, or deletes, or that can't be undone, and keeping the switch that turns it off somewhere everyone can find.

## 3. How you'll check its answers

Take thirty real examples from last month, including the strange ones, and if the tool belongs to another company, first remove anything that could identify a person, such as names, dates, phone numbers, and account numbers. A medical office should use made-up examples unless that company has signed a business associate agreement with it. Write down the right answer for each one before the automation sees them, so that you're comparing its work with your judgment and not talking yourself into its answers.

If it answers questions from your documents, ask it to show the passage it used, and then read the passage, because a real document can be cited for something it doesn't say. Try a question your documents can't answer as well, and expect it to tell you it doesn't know.

Run the same thirty again whenever the tool or your documents change.

## 4. What stays with a person

| Software may reasonably | A person should decide |
|---|---|
| Sort the mail | Who gets a job or a home |
| Draft the reply | Who gets a loan or medical care |

Where a decision changes someone's life, I believe a person should make it and answer for it. Software can usefully prepare the ground, and you may choose to let it do much of that preparation, but the judgment itself is not something I would hand over.

The [OECD's AI principles](https://oecd.ai/en/dashboards/ai-principles/P7) call for giving people who are harmed by an AI decision enough information to challenge it. For that to mean anything, someone has to hear the challenge, with the time to look into it and the authority to change the outcome.

Name that person before you turn the system on.

## Start with one task

1. **Ask the people who do the work.** Which task would they hand over first? They know which one is dull and which one only looks dull.
2. **Time it for a week.** You'll want the number later, to know whether this helped.
3. **Run the automation beside them.** For another week, a person still does the job. Compare the two.
4. **Hand it over.** Do it once the odd cases have somewhere to go, and agree on what the saved hours are for.

That last agreement deserves a real conversation, because people help an automation succeed when they know what they're getting back.

[Using AI tools at work](../guides/ai-at-work.md) has one-page rules to copy for a team.

## Sources

- [54% of companies report an AI agent error in the past 90 days](https://www.financialcontent.com/article/bizwire-2026-10-20-54-of-companies-report-an-ai-agent-error-in-the-past-90-days-nylas-survey-finds), Nylas, October 20, 2026: who was asked and what went wrong. Nylas sells tools for AI agents.
- [OWASP Top 10 for LLM applications, 2026](https://genai.owasp.org/resource/owasp-genai-llm-top-10-2026/), OWASP GenAI Security Project, August 2026: the main risks in applications built on AI models.
- [OWASP 2026 LLM Top 10: "The model will be fooled"](https://www.helpnetsecurity.com/2026/08/06/owasp-2026-llm-top-10-released/), Help Net Security, August 2026: prompt injection still first, and the authors' advice.
- [Transparency and explainability](https://oecd.ai/en/dashboards/ai-principles/P7), OECD AI Principles: helping people understand and challenge what an AI system decides.
