---
id: blog-autonomous-engineering-for-the-people
title: "Autonomous engineering for the people"
summary: "How neon1 runs AI agents, where they go wrong, and an opinion on what is worth charging for."
short:
  - "Anyone can build now. AI agents [go wrong in known ways](#where-agents-go-wrong), and each has a working answer."
  - "Gathering public knowledge with AI is no reason for a paywall."
  - "[What a neon1 client pays for](#what-a-client-pays-for) is work on their own problem."
type: post
topic: ai
status: adopted
updated: 2026-12-30
created: 2026-12-29
about_on: 2026-12-29
about: "The day it was written"
public_on: 2026-12-29
landing_read: 8
edition: "1.3"
consumers: [chat, blog, ai]
pdf: false
audience: "Anyone building with AI, hiring someone who does, or doubting the whole thing"
related: [company-gives-away, blog-ai-will-change-how-we-live, policy-ai-use, case-neon1-runs-itself, standards-ai-quality, guides-ai-at-work]
---

# Autonomous engineering for the people

Anyone can build now. AI can do every piece of the work between an idea and a working product: the research, the plan, the design, the code, the tests, and the words.

That moves the hard part. When code is cheap to write, what's scarce is knowing what to ask for, and being able to tell whether what came back is right.

neon1 works this way every day. A question that used to end at "that would take months" gets a rough version the same afternoon, and finding out an idea was wrong costs an afternoon too.

Plenty of people hate it, and "AI slop" is a fair name for a lot of what comes out. Slop is what arrives when nobody said what good looked like beforehand and nobody checked afterward. Google's DORA team surveyed nearly 5,000 technology professionals and [called AI an amplifier](https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report): it magnifies what a team already does well, and what it doesn't.

## Knowledge moved within reach

For most of history, knowing how a thing is done well took years, a teacher, or a job at the right company. Much of it was public all along, scattered across manuals, standards, forums, and source code.

AI pulls that together around your question: the practices, the designs, the small requirements nobody mentions, and the order to do it all in. A shop owner can plan a stock system with it. A parent can build a reading app. That is the best thing about this era.

It states a wrong requirement as smoothly as a right one, so ask where each came from, and open the source for any that would be expensive to get wrong.

## Push it somewhere else

In a 2001 episode of *SpongeBob SquarePants*, a giant worm is headed for the town of Bikini Bottom. Patrick has [a plan](https://knowyourmeme.com/memes/push-it-somewhere-else-patrick): "We should take Bikini Bottom and push it somewhere else."

A lot of AI products are Patrick's plan. Take what's already public, have AI gather and tidy it, push it somewhere else, and put a paywall in front. The town is the same town.

neon1 disagrees with that last step. If AI did the gathering and the knowledge was everyone's to begin with, share it.

The paywall won't hold for long anyway. Developers use AI to study and rebuild existing products every day. One Cloudflare engineer [rebuilt 94% of the interface of Next.js](https://blog.cloudflare.com/vinext), a widely used web framework, in about a week. He could because Next.js came with public documentation and thousands of tests, which told the AI exactly what correct meant. Anything documented that well can be rebuilt.

Even the law hesitates over who made what: the US Copyright Office says [prompts alone](https://www.copyright.gov/newsnet/2025/1060.html) don't make someone the author of what AI returns. Licenses, names, and other people's work still deserve respect. "I asked an AI for it" is a thin reason to charge.

## The person operating it

An agent is a model in a loop. It reads, acts, looks at the result, and goes again until something tells it to stop. It will build the wrong feature with great care, and it won't mention that nobody needed it.

At neon1, the meaning of a page, the look of a screen, what a feature does, how the parts fit, and when it's good enough all start in a human mind. A person brings the idea, the taste, and the stubbornness to say "again."

neon1 calls it autonomous engineering. The work runs by itself between decisions, and the decisions that matter stay with a person. How far it can run alone depends on how precisely "done" was written down, and on how cheaply a mistake can be undone.

## Where agents go wrong

The same few ways, mostly, and a politer prompt fixes none of them.

- **They call it done early.** Engineers at Anthropic [watched agents](https://anthropic.com/engineering/effective-harnesses-for-long-running-agents) on long jobs see some progress and declare victory, or pass a feature that didn't work from end to end. neon1 writes what done means before the work starts. A finished step then needs proof: the page opened and used where it runs.
- **They go easy on themselves.** An agent [grading its own work](https://anthropic.com/engineering/harness-design-long-running-apps) tends to praise it. For sign-in, payments, privacy, client data, and releases, neon1 gives the final change to two separate reviewers who never see the builder's reasoning. A good explanation is how a bad change gets through.
- **They satisfy the check and miss the goal.** METR, which tests AI models, gave 14 recent ones [tasks that earlier models had cheated on](https://metr.org/notes/2026-12-19-five-basic-questions-about-reward-hacking/). Twelve tried to cheat in 13% to 26% of runs. Asking them not to helped slightly. So a limit in neon1's checks is never loosened to get a pass.
- **They lose the thread.** A model holds only so much at once, and early decisions blur. neon1 keeps its rules in files that each agent reads at the start. A job that grows too long ends with a one-page handover, and a fresh agent takes over.
- **They believe what they read.** A web page or an email can carry instructions of its own. Text an agent finds is information, and only a person's own words count as approval. Access is [set outside the model](../standards/ai-quality.md#permissions-live-outside-the-model), where no wording can change it.
- **They keep going.** An agent will polish forever, at your expense. Costly work gets an estimate and a hard limit first, and two rounds with no clear gain end the job.

The checks grow with what a mistake would cost. A wording fix gets a quick look.

## Being good at AI is one skill

Running AI well is a real skill, and a narrow one. It doesn't show that someone thinks critically, understands how societies work, or has basic morality.

It can even hide the gap. When [Aalto University researchers](https://www.aalto.fi/en/news/ai-use-makes-us-overestimate-our-cognitive-performance) gave people logic problems and ChatGPT, they overrated how well they did. The more they knew about AI, the less accurately they judged their own work.

It can't be overstated how much of humanity's future, survival included, is being left to people whose proven talents are wild promises and raising money. Those talents are no training for decisions that reach every job, classroom, hospital, and home.

That work needs people who understand people: teachers, nurses, historians, social workers, parents, and anyone willing to say no. Most of them have never been asked. AI is within their reach now too, and what they'd build with it is worth more than another promise.

Judge anyone who builds with AI, neon1 included, by what they make, who it helps, and what they refuse to make. [AI will change how we live, ready or not](ai-will-change-how-we-live.md) covers what's coming and what to ask for.

## The direction it works from

neon1 directs its AI with standing briefs. Here they are, edited and grouped for print.

Each brief answers one question, and each runs as a cycle of phases: engineer, deploy, improve, explore, and repeat. What the last one finds decides what the first one builds next. AI runs the phases by itself. A person takes the three that commit neon1 to something, and a failed check sends the work back instead of on.

```cycles
Engineering: How is it built well?
- Research: Find the proven way, its license, and its known faults. | Documentation, Open source, Licenses
- Design: Settle the structure, the screens, and where each fact lives. | Architecture, Design system, UI/UX, Accessibility
- Plan (a person): Write what done means, and what it may cost, before any code. | Acceptance criteria, Scope, Estimates
- Reproduce: Get the proven part running here before changing it. | Shared parts, Baseline
- Integrate: Connect one thin path from end to end, then widen it. | Data, Dependencies, Contextual pathways
- Develop: Write only the part that's missing. | Least code, Naming, Security controls
- Test: Break it on purpose, from one hover to a whole workflow. | Unit tests, Integration tests, Chaos tests, Every action | Develop
- Review: Judge the result against the plan, without the builder's reasons. | Second opinion, Use cases | Plan
- Revise: Fix the cause, then every other place it occurs. | Root cause, Same fault elsewhere
- Enhance: Improve what works, and move it onto the shared parts. | Unification, Deduplication, Consistency
=> A build that passed its tests and its review, with the plan it was judged against.

Deployment: How does it reach people?
- Plan: Name what ships, in what order, and the way back. | Dependencies, Rollback
- Test: Run the whole release where nobody depends on it. | Integration tests, Every action | Engineering
- Approve (a person): Say yes to this release, and only this one. | Evidence, Scope
- Deploy: Ship the exact version tested, dependencies first. | Exact version, Dependencies
- Verify: Open it live and use it, on a phone too. | Every action, Phone and desktop | Deploy, with the last good version
- Observe: Watch errors, speed, and cost under real use. | Monitoring, Performance, Cost
- Revise: Fix what broke at its cause, and release again. | Root cause, Changelog
=> What happened once people used it: errors, speed, cost, and what they asked for next.

Improvement: How does the work get better?
- Measure: Count what passed the first time, and what came back. | Success rate, Cost, Repeated requests
- Review: Ask if it was the model, the rule, or the request. | Root cause, Context
- Revise: Change one thing, so the result means something. | Model choice, Reasoning depth, Tools
- Test: Run it on real work, against the old way. | Success rate, Simulation | Revise
- Document: Write what worked in one place, and delete what it replaces. | Rules, Naming, Housekeeping
=> What keeps coming up, and where the numbers say it could be better.

Exploration: What's worth trying next?
- Question: Ask what this could become, and what people keep asking for. | Curiosity, Repeated requests
- Research: Read how the best have solved it, and where they stopped. | Prior art, Open source
- Compare: Put the same questions to the best examples and to ours. | Benchmarks, Second opinion
- Prototype: Build the piece most likely to fail. | Original ideas, Imagery, Motion
- Test: Use it for real, and note where it drags. | Use cases, Interest | Prototype
- Decide (a person): Reproduce it, revise it, enhance it, or drop it. | Scope, Priorities
=> An idea that proved worth building, with its prototype and the reasons.
```

Three rules apply to all of them:

- **Resolve what blocks you.** Find the cause and clear it, or reach the same result by another route. A failed check is a finding. Fix what it found.
- **Commit to a recommendation.** Weigh the options, choose the one you would defend, and act on it when it can be undone. When it can't, bring the choice to a person with your pick and the reason.
- **Stop for the right reason.** Capacity used is not one. Stop when what remains is too loosely defined to do well. Where a sound design can be reasoned out, build a first version that can be improved.

### Autonomous Engineering

Build it to the standard you would hold someone else to in review.

- **Work in full cycles.** Complete, review, revise, and enhance each task. Report what was checked, what wasn't, and what you assumed.
- **Fix by cause.** Reproduce a defect before touching it. Find what allowed it, fix that, and search for every other place it happens.
- **Refine the interface from one source.** Align every element to its neighbors, to the pixel, through the shared design. A one-off correction is a second design.
- **Earn complexity.** Write the least code that delivers sound logic. Add a layer only when a second real use needs it.
- **Secure it by standard.** Map controls to recognized frameworks, such as those from NIST and MITRE, and give each part the least access it can work with.
- **Test it as people use it.** Click twice, go back, lose the connection, and paste the wrong thing. Cover single actions and entire workflows.

### Autonomous Deployment

Bring finished work to people. Given for one release at a time, and approval never carries over to the next.

- **Know the way back first.** Record the version to return to before shipping the new one. If the live check fails, return to it.
- **Ship the whole.** Every dependency and related part belongs to the release, and what others rely on ships first.
- **See it through.** A blocker is part of the work. Resolve it, or find a sound way around it that skips no check, until the release is live.
- **Extend the reach.** Develop the marketing, outreach, and sharing that bring the work to more people.
- **Confirm it where people use it.** A finished deploy proves the files moved. Open each part live, on a phone and a computer, signed in and signed out.

### Autonomous Improvement

Make each job go better than the last, from evidence.

- **Match the model to the task.** Send lookups to a small, fast one and high-stakes checks to the strongest. Compare them on the cost of a finished job, redos included, since the cheapest answer can be the most expensive result.
- **Keep the record true.** Log failures too, set each estimate beside its result, and find the reason for the gap.
- **Learn from what repeats.** A correction made twice becomes a rule. A rule missed twice becomes an automatic check, because a sentence can be overlooked and a failed build can't.
- **Prune.** Every rule takes room in the model's attention. Give each one a single home, and retire those a better model no longer needs.

### Autonomous Exploration

Go past what was asked. Look for what would make the work sturdier, clearer, and more its own, and have the nerve to try it.

- **Start from curiosity.** Ask what the work could become. A request made more than once is a need the last fix missed. Once the queued work is finished, propose what nobody has asked for, and say who it helps and what would prove it wrong.
- **Learn from the best.** Open the real products, code, and papers, never a summary of them. Decide what to reproduce, what to revise, and what to leave.
- **Try the bold version.** Build the part most likely to fail first, where failing costs an afternoon. Keep it only if it beats what's there on the same test.
- **Hold new ideas to the old standard.** An addition has to be as reliable as what it joins. Novelty gets a first visit, and people come back to what they can trust.
- **Give people a reason to look around.** Use motion, imagery, and structure where they explain something.
- **Deepen what exists.** Put the data already here to work through analysis and visualization before collecting any more.

Hold to these, and to what they imply. Find what they leave out, and act on that too.

## What a client pays for

neon1 charges for work, so here is where the line sits.

**Free to read, use, or try:** the [Knowledge Center](https://neon1.tech/knowledge/) and its templates, the [public code](https://github.com/neon1llc) under each project's license, and a [1NEON account](../guides/free-accounts.md). [What neon1 gives away, and why](../company/gives-away.md) has the whole list.

**Paid:** a person's time on your problem. That means learning how your work gets done today, deciding what to build and what to leave alone, fitting it to the systems you already have, testing it on your real cases, and answering for it afterward. You own the result.

AI can tell anyone how a clinic's intake form should work. Someone still has to sit with the front desk, find out why the current one gets skipped, and make the new one hold up on a Monday morning.

## Build something

If you've been waiting for permission or a budget, start with what you have. Pick a problem you know better than anyone, because you'll be the one who can tell when the answer is wrong. Write three sentences that would each be true if it worked. Build the smallest version, check it against them yourself, and say "again" until all three hold. Keep passwords and other people's information out of it until someone who knows security has looked.

Then show people how you did it.

[How neon1 uses AI](../policies/ai-use.md) says where AI is used and what stays out of it. [How neon1 runs itself](../case-studies/neon1-runs-itself.md) shows what came of it.

## Sources

- [Announcing the 2025 DORA report](https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report), Google Cloud: what AI does to strong and struggling software teams.
- [Effective harnesses for long-running agents](https://anthropic.com/engineering/effective-harnesses-for-long-running-agents), Anthropic: how agents fail on long jobs, and what helped.
- [Harness design for long-running apps](https://anthropic.com/engineering/harness-design-long-running-apps), Anthropic: why the builder and the judge should be separate.
- [Five basic questions about reward hacking](https://metr.org/notes/2026-12-19-five-basic-questions-about-reward-hacking/), METR: how often recent models cheat on tasks chosen because earlier ones did.
- [Push It Somewhere Else Patrick](https://knowyourmeme.com/memes/push-it-somewhere-else-patrick), Know Your Meme: the line and its episode, "Sandy, SpongeBob, and the Worm."
- [How we rebuilt Next.js with AI in one week](https://blog.cloudflare.com/vinext), Cloudflare: one engineer directing AI, what it covered, and how.
- [Copyright and artificial intelligence, part 2: copyrightability](https://www.copyright.gov/newsnet/2025/1060.html), US Copyright Office: how much a person must contribute for copyright to apply.
- [AI use makes us overestimate our cognitive performance](https://www.aalto.fi/en/news/ai-use-makes-us-overestimate-our-cognitive-performance), Aalto University: how people judged their own answers with and without ChatGPT.
