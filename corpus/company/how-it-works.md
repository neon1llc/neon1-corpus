---
id: company-how-it-works
title: How neon1.tech works
summary: "The parts of neon1.tech, and how they fit together."
type: page
status: adopted
updated: 2026-12-30
created: 2026-11-11
edition: "1.33"
consumers: [ai]
pdf: true
audience: "Anyone curious how the site is put together, from clients to engineers"
origin: "neon1-site, neon1-1NEON, neon1-bright, neon1-chat, neon1-aws-core, and neon1-corpus source code and READMEs"
related: [company-architecture]
---

# How neon1.tech works

For diagrams, see [How neon1 is built](architecture.md). Most of the code is public in neon1's [GitHub repositories](https://github.com/neon1llc).

## The parts

- **The website** is plain HTML, CSS, and JavaScript, with no outside tracker and no ads. neon1's own monitoring of visits can be turned off at the foot of a page.
- **Its words** come from neon1-corpus, a set of Markdown documents that the page, the Knowledge Center, the blog, 1NEON, bright, and Neo all use.
- **1NEON** is the client portal at [neon1.tech/1NEON](https://neon1.tech/1NEON/), with public ways to look around without an account.
- **bright** is the place to learn and be tutored, at [neon1.tech/bright](https://neon1.tech/bright/), with the same account as 1NEON.
- **Neo** is the chat in the corner. It answers about neon1 from neon1's public documents, and general technology questions as general information.
- **It all runs on AWS**, defined in Terraform.

## The home page

The landing says who neon1 is for, with email, booking, and portal links. Below it are services, craft (client case studies), products, articles, and contact. Preferences in the footer set the theme, light or dark, size, and motion.

In the Matrix look, green characters fall behind the wordmark, and now and then a white rabbit drops in. Following it opens a 3D scene that scrolling plays forward and back, and Esc leaves any time. Reduced motion gets a still.

## The Knowledge Center and blog

[neon1.tech/knowledge](https://neon1.tech/knowledge/) holds neon1's public documents, many with a PDF. [The blog](https://neon1.tech/blog/) holds short posts, with a feed at `/blog/feed.xml`. Search in both runs in your browser, so nothing you type leaves it.

## The contact form

The form under "send a message" saves your message, then emails it to hello@neon1.tech. If email is down, it tries again until the message is handed over, then removes the saved copy. If the page gets no answer in time, it says so and keeps your draft.

## Neo, the chat

- **Privacy.** The conversation lives only in the open page, and neon1 never logs it. Amazon says Bedrock doesn't train on it, and that some models may keep it for abuse detection.
- **Inside 1NEON.** Signed in, it's the same Neo, next to a tab for messaging neon1. An organization that has the Project tab can also ask about its own work, and each answer cites where it came from.

## The 1NEON portal

Every project moves through Needs, Execute, Observe, and Normalize.

- **Signing in.** There are no passwords: a code arrives by email, and you can add a passkey or an authenticator app.
- **Projects** hold the request, the options, the work, updates, files, and invoices. The client's decision maker approves an option, kept as a record that can't be edited.
- **Files** go to a private bucket and can't be downloaded until a malware scan passes.

To look around with made-up data, watch a [walkthrough](https://neon1.tech/1NEON/live), read a [sample project](https://neon1.tech/1NEON/example), or [try the demo](https://neon1.tech/1NEON/demo/).

## How a change goes live

Work starts on its own branch, with checks on every push, and is seen on a private dev site first. A deploy stops if a check fails. The website goes up as one whole release, and rollback takes seconds.
