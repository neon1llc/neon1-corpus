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
updated: 2026-12-31
created: 2026-11-12
about_on: 2026-01-28
about: "Data Privacy Day"
edition: "1.1"
consumers: [chat, blog, ai]
pdf: false
audience: "Owners deciding what to put on their website, and anyone judging a vendor"
related: [policy-security, blog-questions-before-you-hire-a-technology-consultant, guides-own-your-accounts]
---

# What should stay secret in a small business?

Ask a company how it protects your information and you may hear, "We can't discuss our security." It sounds careful. It also tells you nothing, and you're the one who has to decide.

There's an old test for which secrets are worth keeping.

## The lock can be public if the key isn't

In 1883, Auguste Kerckhoffs published [six rules for military codes](https://www.petitcolas.net/kerckhoffs/). The second says a system must not depend on secrecy, and that the enemy should be able to steal it without causing trouble. The third says the key must be easy to change. Assume the other side has your machine and your manual. If your messages are still safe, you built it well.

In 1975, Jerome Saltzer and Michael Schroeder [made it a rule for computer systems](https://web.mit.edu/Saltzer/www/publications/protection/Basic.html) and called it open design. They gave a reason that applies to any customer: when a design isn't secret, a skeptical user can check it before relying on it.

The encryption in your phone and your browser was chosen that way. In 1998, NIST [published fifteen candidates](https://csrc.nist.gov/projects/cryptographic-standards-and-guidelines/archived-crypto-projects/aes-development) and asked the world to find their faults. After two years of trying, it picked one. It's called AES, anyone can read exactly how it works, and it's still trusted.

## Sort your own list

Take a page and draw a line down the middle.

| Keep secret | Safe to say, and useful to customers |
|---|---|
| Passwords, sign-in codes, and keys | That you use a password manager and a second sign-in step |
| Customers' information, and who your customers are unless they agree | What you collect, why, and when you delete it |
| Alarm codes, and when the building is empty | Your hours, and who answers after them |
| Staff home addresses and personal numbers | Who is responsible for privacy, and how to reach them |
| Unfinished deals and pay | How a job runs from first call to last invoice |

Then look at what's left over, the things you hesitate to publish. Ask what would happen if a stranger read each one. Often the answer is "nothing." Sometimes it's "they could get in," such as a shared password everyone knows or a back door that's never locked. That one needs fixing whether or not you ever publish it.

## What you gain

A customer who can read how you work arrives with better questions and fewer surprises. New staff can look things up. And a promise in public is harder to forget: if your website says you delete files after a year, someone will ask.

Openness doesn't make anything safe by itself. [Heartbleed](https://heartbleed.com/), a serious hole in public encryption code, was released in March 2012 and wasn't fixed until April 2014. Anyone could have found it, and for two years nobody announced that they had. Publishing something invites people to check it. You still have to check it yourself.

## Turn it around

When you're choosing a vendor, ask how they protect your information and listen for what the answer depends on. "Every account has a second sign-in step, and we remove access the day someone leaves" is something you can check. "We can't tell you" may have a good reason behind it, so ask what they can show you instead. [Seven questions to ask before you hire](questions-before-you-hire-a-technology-consultant.md) has more.

neon1's own answer is [public](../policies/security.md#secure-in-the-open): its standards, policies, agreements, and most of its code can be read by anyone, and the keys and clients' information can't.

## Sources

- [Kerckhoffs' principles from "La cryptographie militaire"](https://www.petitcolas.net/kerckhoffs/), Fabien Petitcolas: the 1883 articles, with an English version of the six rules.
- [Basic principles of information protection](https://web.mit.edu/Saltzer/www/publications/protection/Basic.html), Jerome Saltzer and Michael Schroeder, 1975: open design, one of eight principles.
- [AES development](https://csrc.nist.gov/projects/cryptographic-standards-and-guidelines/archived-crypto-projects/aes-development), NIST: the fifteen candidates of August 1998 and the choice of Rijndael in October 2000.
- [The Heartbleed bug](https://heartbleed.com/): the release that carried the flaw and the one that fixed it.
- [Secure in the open](../policies/security.md#secure-in-the-open), neon1: what it publishes and what it keeps.
