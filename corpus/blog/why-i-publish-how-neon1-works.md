---
id: blog-why-i-publish-how-neon1-works
title: "Why I publish how neon1 works"
summary: "neon1's standards, templates, policies, and most of its code are public. A security rule from 1883 explains why that's safe, and why it matters more now that software is cheap to make."
type: post
topic: whats-and-whys
status: draft
updated: 2027-01-07
created: 2027-01-07
edition: "0.2"
consumers: [blog, ai]
pdf: false
audience: "Prospective clients and anyone curious about running a business in the open"
related: [standards-security-and-data, company-charter, company-sources, standards-operating-principles]
---

# Why I publish how neon1 works

Most businesses keep their methods to themselves, and the reasoning sounds right. If nobody can see how you work, nobody can copy it, and nobody can find the weak spots.

I publish almost all of mine. The standards I follow, the proposal and agreement templates, the intake and handover forms, the policies, and the case studies are in the [Knowledge Center](https://neon1.tech/knowledge/). The code for this website, the 1NEON client portal, Neo, and the cloud setup under them is in [neon1's public repositories](https://github.com/neon1llc). Anyone can read how a project starts, how I handle backups and access, and what the agreement says, before ever talking to me.

That only works because of a rule older than the telephone.

## The enemy knows the system

In 1883, Auguste Kerckhoffs, a Dutch-born language professor in Paris, [set out six rules](https://www.petitcolas.net/kerckhoffs/) for military ciphers. The second is the one that lasted: a cipher must not depend on secrecy, and it must do no harm if it falls into enemy hands. Assume the other side has your machine, your manual, and your method. Only the key stays secret, because a key is small and can be changed tonight, and a design can't.

Computer security inherited the rule. Jerome Saltzer and Michael Schroeder listed [open design](https://web.mit.edu/Saltzer/www/publications/protection/Basic.html) among eight principles for protecting information in 1975, with a reason that goes past safety: a public design lets any skeptical user check a system before trusting it. NIST's [server security guide](https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-123.pdf) still teaches it.

The best evidence is probably protecting your phone right now. In August 1998, NIST [published fifteen candidate designs](https://csrc.nist.gov/projects/cryptographic-standards-and-guidelines/archived-crypto-projects/aes-development) for a new national encryption standard and invited anyone in the world to break them. After two years of public attack, it chose one, Rijndael, in October 2000. Today it's AES, and it protects much of the web's traffic, bank apps, and encrypted disks. Every detail of how it works is public. Its strength comes from that scrutiny.

## What it changes in practice

When the design is public, the only things left to keep secret are keys, passwords, sign-in codes, and clients' information. That's a short list, and it's the list I protect. Everything else has to hold up when a stranger reads it.

That raises the bar every week. A shortcut in a public repository is a shortcut anyone can find. The corpus that feeds the website refuses to export anything that looks like an account number or a personal email address. A policy can't quietly change, because every edit is dated in public history. And a standard that says I test restores is one a client can hold me to, because they've read it. [Secure in the open](https://neon1.tech/knowledge/standards/security-and-data/#secure-in-the-open) has the short version of the rule as neon1 applies it.

Openness doesn't make anything safe by itself. [Heartbleed](https://heartbleed.com/), a flaw in public encryption code used by much of the internet, shipped in March 2012 and wasn't found until April 2014. Public code is checkable, which isn't the same as checked. The work still has to be done. What openness removes is the option to skip it and hope nobody looks.

## Why it matters more now

Software has never been cheaper to make. Tools now turn a plain description into working code in minutes, and they build from the same public code, documentation, and answers everyone else reads. A working app is no longer proof that someone knows what they're doing.

The usual trust signals have gotten cheap too. In May 2026, the FTC and Illinois [sued a company](https://www.ftc.gov/news-events/news/press-releases/2026/05/ftc-illinois-take-action-stop-deceptive-conduct-company-created-thousands-business-listings-fake) they say created thousands of listings for home-repair businesses that didn't exist, with invented addresses and fabricated five-star reviews. Stars can be bought in bulk. A body of work that has been public, dated, and changing in the open for months can't be bought overnight.

So what's left to judge is judgment: what's worth building, how it fails, and who can run it after. Those are easier to judge when you can read them.

## What's for sale

The documents, templates, guides, training kits, and tools are free to read and use under their licenses. Most of what's in them came from knowledge other people gave away: standards bodies, open source maintainers, and strangers who answered questions in public. Selling it back felt wrong.

What clients pay for is time and responsibility: learning their situation, doing the work, and keeping it running. And what clients share stays theirs. The [privacy policy](https://neon1.tech/knowledge/policies/privacy/) says I never sell, rent, or advertise with it.

## What stays private

Publishing how I work is different from publishing who I work with. Client names, client data, and anything under a confidentiality agreement stay out of public repositories, and a case study appears only with the client's permission. A few back-office tools, such as the console I use to run the business, aren't public today.

The documents are shared under [CC BY-ND 4.0](https://creativecommons.org/licenses/by-nd/4.0/). Code licenses are listed in each repository: some are open source under MIT or Apache 2.0, and the rest are source-available under the [Functional Source License](https://fsl.software/), which turns into Apache 2.0 after two years. The neon1 name and brand are covered by none of them.

Kerckhoffs wrote for armies, but his test works on anyone you're about to trust, me included. Ask to see how they work, and notice whether their answer depends on you not looking.

## Sources

- [Kerckhoffs' principles from "La cryptographie militaire"](https://www.petitcolas.net/kerckhoffs/), Fabien Petitcolas: the 1883 articles, with an English translation of the six rules.
- [The protection of information in computer systems](https://web.mit.edu/Saltzer/www/publications/protection/Basic.html), Jerome Saltzer and Michael Schroeder (1975): open design and the other seven design principles.
- [Guide to general server security, SP 800-123](https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-123.pdf), NIST (2008): open design as a server security principle.
- [AES development](https://csrc.nist.gov/projects/cryptographic-standards-and-guidelines/archived-crypto-projects/aes-development), NIST: the fifteen candidates of 1998 and the selection of Rijndael in 2000.
- [The Heartbleed bug](https://heartbleed.com/), Synopsys: the OpenSSL flaw, released March 2012 and disclosed April 2014.
- [FTC and Illinois take action against a company that created thousands of fake business listings](https://www.ftc.gov/news-events/news/press-releases/2026/05/ftc-illinois-take-action-stop-deceptive-conduct-company-created-thousands-business-listings-fake), Federal Trade Commission (May 11, 2026): the fake listings and reviews, as alleged in the complaint.
- [Secure in the open](../standards/security-and-data.md#secure-in-the-open), neon1: the principle as neon1 applies it.
- [Privacy policy](../policies/privacy.md), neon1: what happens to information clients share.
- [CC BY-ND 4.0](https://creativecommons.org/licenses/by-nd/4.0/), Creative Commons, and the [Functional Source License](https://fsl.software/): the licenses on neon1's documents and most of its code.
- [Where I learn from](../company/sources.md), neon1: the reading list behind neon1's standards.
