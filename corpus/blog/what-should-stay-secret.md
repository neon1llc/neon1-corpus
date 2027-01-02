---
id: blog-what-should-stay-secret
title: "What should stay secret in a small business?"
summary: "A rule from 1883 makes the list short, and shows what you gain by publishing the rest."
short:
  - "Keep passwords, keys, and other people's information secret. Most of how you work can be public."
  - "If knowing how you do something would let a stranger in, fix the lock."
  - "[Sort your own list](#sort-your-own-list) in ten minutes."
type: post
topic: office
status: adopted
updated: 2027-01-01
created: 2026-11-12
about_on: 2026-01-28
about: "Data Privacy Day"
byline: "Pradeep Tathineni"
edition: "1.3"
consumers: [chat, blog, ai]
pdf: false
audience: "Owners deciding what to put on their website, and anyone judging a vendor"
related: [policy-security, blog-questions-before-you-hire-a-technology-consultant, guides-own-your-accounts]
---

# What should stay secret in a small business?

Ask a company how it protects your information and you may hear, "We can't discuss our security." The answer sounds careful, yet it leaves you with nothing to weigh at the very moment you have to decide whether to trust them. A test first written for armies offers a better way to decide which secrets are worth keeping, and it applies just as well to a small office.

## The lock can be public if the key isn't

In 1883, Auguste Kerckhoffs published [six principles for military cryptography](https://www.petitcolas.net/kerckhoffs/). The second, in an approximate English version, reads:

> "The system must not require secrecy and can be stolen by the enemy without causing trouble."

His third asks, among other things, that the key be easy to change. Security engineers now put the idea this way:

> [!important] Kerckhoffs's principle
> A system should stay secure even when everything about it, except the key, is public.

In 1975, Jerome Saltzer and Michael Schroeder [carried the idea into computer security](https://web.mit.edu/Saltzer/www/publications/protection/Basic.html) under the name *open design*. "The design should not be secret," they wrote. One of their reasons matters to any customer: a skeptical user can then examine a system before relying on it.

The encryption in your phone and your browser was chosen in that spirit:

1. **1998.** NIST [published fifteen candidates](https://csrc.nist.gov/projects/cryptographic-standards-and-guidelines/archived-crypto-projects/aes-development) and invited the world to find their faults.
2. **2000.** After two years of scrutiny, it selected one, now known as AES.
3. **Today.** Anyone can read exactly how AES works, and it is still trusted.

## Sort your own list

You can apply the same test with a sheet of paper and a line down the middle.

| Keep secret | Safe to share, and useful to customers |
|---|---|
| Passwords, sign-in codes, and keys | That you use a password manager and a second sign-in step |
| Customers' information, and who your customers are unless they agree | What you collect, why, and when you delete it |
| Alarm codes, and when the building is empty | Your hours, and who answers after them |
| Staff home addresses and personal numbers | Who is responsible for privacy, and how to reach them |
| Unfinished deals and pay | How a job runs from first call to last invoice |

Some items will fit neither column comfortably, because you hesitate to publish them without being able to say why. For each one, ask what would happen if a stranger read it:

- **"Nothing."** You may publish it whenever it would help someone.
- **"They could get in."** The thing you have been guarding is a weakness, such as a password the whole staff shares or a back door that is never locked.

> [!warning] Fix it either way
> A weakness like that needs fixing whether or not you ever publish a word about it.

## What openness offers

In today's environment, publishing what can safely be published is, in my view, a pledge of confidence to your customers and the public. The practical benefits support that view:

- A customer who can read how you work arrives with better questions and fewer surprises.
- A new employee has somewhere to look things up.
- A public promise is harder to let slide. A website that says you delete files after a year invites someone to ask whether you did.

The same view extends to open source, where others can read, use, and improve the work itself. I also expect a new era in which almost anything can be rebuilt in the open by whoever is prepared to spend enough AI tokens on it. That is a forecast and an opinion. If it proves even partly right, a business will be valued less for what it hides and more for how well it does the work.

How much to publish remains your decision, and there are sound reasons to move gradually. Openness does not make anything safe by itself. [Heartbleed](https://heartbleed.com/), a serious flaw in widely used open-source encryption software, was released in March 2012 and was not fixed until April 2014. The code was there for anyone to read during those two years. Publishing invites people to check your work, but the duty to check it remains yours.

## Turn it around

The test serves equally well when you are the customer. Ask a vendor how they protect your information, and notice what the answer depends on:

| If you hear | What it gives you | A fair next question |
|---|---|---|
| "Every account has a second sign-in step, and we remove access the day someone leaves." | A claim you can check | "Can you show me?" |
| "We can't tell you." | Nothing yet, although there may be a good reason | "What can you show me instead?" |

[Seven questions to ask before you hire](questions-before-you-hire-a-technology-consultant.md) has more.

As of late 2026, neon1's own answer is [public](../policies/security.md#secure-in-the-open): its standards, policies, agreements, and most of its code can be read by anyone, and the keys and clients' information can't.

## Sources

- [Kerckhoffs' principles from "La cryptographie militaire"](https://www.petitcolas.net/kerckhoffs/), Fabien Petitcolas: the 1883 articles, with an English version of the six rules.
- [Basic principles of information protection](https://web.mit.edu/Saltzer/www/publications/protection/Basic.html), Jerome Saltzer and Michael Schroeder, 1975: open design, one of eight principles.
- [AES development](https://csrc.nist.gov/projects/cryptographic-standards-and-guidelines/archived-crypto-projects/aes-development), NIST: the fifteen candidates of August 1998 and the choice of Rijndael in October 2000.
- [The Heartbleed bug](https://heartbleed.com/): the release that carried the flaw and the one that fixed it.
- [Secure in the open](../policies/security.md#secure-in-the-open), neon1: what it publishes and what it keeps.
