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
edition: "1.2"
consumers: [chat, blog, ai]
pdf: false
audience: "Owners deciding what to put on their website, and anyone judging a vendor"
related: [policy-security, blog-questions-before-you-hire-a-technology-consultant, guides-own-your-accounts]
---

# What should stay secret in a small business?

Ask a company how it protects your information and you may hear, "We can't discuss our security." The answer sounds careful, yet it tells you nothing at the moment when you're the one who has to decide whether to trust them. There's an old and well-tested way to work out which secrets are worth keeping, and it applies as much to a small office as it did to an army.

## The lock can be public if the key isn't

In 1883, Auguste Kerckhoffs published [six rules for military codes](https://www.petitcolas.net/kerckhoffs/). The second says that a system must not depend on secrecy, so that an enemy who steals it causes no trouble, and the third says that the key must be easy to change. Taken together, they ask you to assume the other side already has your machine and your manual. If your messages are still safe under that assumption, you built it well.

Nearly a century later, in 1975, Jerome Saltzer and Michael Schroeder [carried the idea into computer security](https://web.mit.edu/Saltzer/www/publications/protection/Basic.html) under the name open design, and one of their reasons should interest any customer: when a design isn't secret, a skeptical user can check it before relying on it.

The encryption in your phone and your browser was chosen in that spirit. In 1998, NIST [published fifteen candidates](https://csrc.nist.gov/projects/cryptographic-standards-and-guidelines/archived-crypto-projects/aes-development) and invited the world to find their faults, and after two years of attempts it picked the one now called AES. Anyone can read exactly how it works, and it's still trusted.

## Sort your own list

You can apply the same test to your own business with a sheet of paper and a line down the middle, putting on one side what would harm someone if it got out and on the other what a customer would be glad to know.

| Keep secret | Safe to say, and useful to customers |
|---|---|
| Passwords, sign-in codes, and keys | That you use a password manager and a second sign-in step |
| Customers' information, and who your customers are unless they agree | What you collect, why, and when you delete it |
| Alarm codes, and when the building is empty | Your hours, and who answers after them |
| Staff home addresses and personal numbers | Who is responsible for privacy, and how to reach them |
| Unfinished deals and pay | How a job runs from first call to last invoice |

The interesting items are the ones left over, which you hesitate to publish without being able to say why. For each, ask what would happen if a stranger read it. Often the honest answer is "nothing," but now and then it's "they could get in," because the thing you've been guarding turns out to be a password the whole staff shares or a back door that's never locked. A weakness like that needs fixing whether or not you ever publish a word about it.

## What you gain

Publishing the rest pays you back. A customer who can read how you work arrives with better questions and fewer surprises, and a new employee has somewhere to look things up. A public promise is also harder to let slide, since a website that says you delete files after a year will sooner or later prompt someone to ask whether you did.

Openness still doesn't make anything safe by itself. [Heartbleed](https://heartbleed.com/), a serious hole in public encryption code, was released in March 2012 and wasn't fixed until April 2014, so for two years anyone could have found it and nobody announced that they had. Publishing something invites people to check it. You still have to check it yourself.

## Turn it around

The test works just as well on the people you hire. When you're choosing a vendor, ask how they protect your information and listen for what the answer depends on, because "every account has a second sign-in step, and we remove access the day someone leaves" is a claim you can check. "We can't tell you" may have a good reason behind it, so ask what they can show you instead. [Seven questions to ask before you hire](questions-before-you-hire-a-technology-consultant.md) has more.

As of late 2026, neon1's own answer is [public](../policies/security.md#secure-in-the-open): its standards, policies, agreements, and most of its code can be read by anyone, and the keys and clients' information can't.

## Sources

- [Kerckhoffs' principles from "La cryptographie militaire"](https://www.petitcolas.net/kerckhoffs/), Fabien Petitcolas: the 1883 articles, with an English version of the six rules.
- [Basic principles of information protection](https://web.mit.edu/Saltzer/www/publications/protection/Basic.html), Jerome Saltzer and Michael Schroeder, 1975: open design, one of eight principles.
- [AES development](https://csrc.nist.gov/projects/cryptographic-standards-and-guidelines/archived-crypto-projects/aes-development), NIST: the fifteen candidates of August 1998 and the choice of Rijndael in October 2000.
- [The Heartbleed bug](https://heartbleed.com/): the release that carried the flaw and the one that fixed it.
- [Secure in the open](../policies/security.md#secure-in-the-open), neon1: what it publishes and what it keeps.
