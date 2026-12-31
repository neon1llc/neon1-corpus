---
id: blog-a-strict-security-policy-on-a-small-site
title: "How to make a website run only its own code"
summary: "One response header limits whose code runs on your pages. What it blocks, what it costs, and a bug it caused."
short:
  - "Every outside script on your site can change your pages, even when you've done nothing wrong."
  - "A Content Security Policy tells the browser whose code may run."
  - "[Start in report-only mode](#how-to-add-one), and fix what breaks before you enforce it."
type: post
topic: websites
status: adopted
updated: 2026-12-31
created: 2026-11-12
about_on: 2026-12-01
about: "InfoQ reported on the Optimizely attack"
covers: "November 2026"
edition: "1.1"
consumers: [chat, blog, ai]
pdf: false
audience: "Developers, and anyone who runs a small website"
related: [standards-security-and-data, company-architecture, blog-switching-a-whole-website-at-once]
---

# How to make a website run only its own code

On September 14, 2026, attackers used a stolen key to change the scripts that Brevo, an email marketing company, serves for its sign-up forms and chat widget. For [more than four hours](https://www.bleepingcomputer.com/news/security/brevo-supply-chain-attack-injected-clickfix-scripts-on-customer-sites/), websites that loaded those scripts could show visitors a fake "verify you are human" page that told them to run a command on their computer. One security firm, Sansec, [put the number of affected sites](https://sansec.io/research/brevo-supply-chain-attack) at more than 100,000.

The owners of those sites had pasted in one line from a company they trusted. That's how most small sites get a newsletter box.

Two months later it happened to large ones. On November 16, attackers changed scripts that Optimizely serves for testing web pages, and [at least 178 organizations](https://www.infoq.com/news/2026/12/optimizely-malware-attack/), including CNN, the BBC, and IKEA, passed malware to their own visitors.

## The header that limits it

A [Content Security Policy](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP), or CSP, is a response header that tells the browser where a page may load things from. A tight one, for a site that serves all its own files, starts like this:

```text
default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:;
font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self';
form-action 'self'; frame-ancestors 'none'
```

`'self'` means your own address. With this policy, a script from anywhere else won't load, and neither will one written directly into the page. If someone finds a way to slip code into your HTML, the browser refuses to run it, which is why [OWASP recommends a CSP](https://cheatsheetseries.owasp.org/cheatsheets/Content_Security_Policy_Cheat_Sheet.html) as a second layer against cross-site scripting.

Know its limit. If your policy names a vendor's address so that their widget works, then whatever that address serves will run. A policy that allowed Brevo's or Optimizely's address would have let the changed script load. In both attacks that script then fetched the rest from somewhere else, and a short enough list could have blocked that part. The protection comes from how short the list is.

## What it costs

You give up inline `<script>` blocks, `style="..."` attributes, `onclick` handlers, and any widget you don't name. Analytics, chat bubbles, embedded maps, and newsletter boxes each have to earn a line in the policy or go. A plain HTML form that posts to your own address can replace many of them.

neon1.tech's main site sends a policy like the one above, set once at the content delivery network so that every page there gets it, including pages added later. The client portal and bright have their own.

## The bug it caused

A strict policy also shows you things you didn't know a file was doing. The diagrams in the [Knowledge Center](https://neon1.tech/knowledge/) are written as [Mermaid](https://mermaid.js.org/) text and drawn as SVG images. Inside their pages they looked right. Opened on their own on a phone, every box was solid black.

Mermaid keeps its colors in a `<style>` block inside the SVG. Shown through an `<img>` tag, the file is treated as a picture and its styles apply. Opened directly, it's a document like any page. It gets the same header, and `style-src 'self'` blocks the inline styles. Without them, every shape falls back to black.

Loosening the policy would have fixed the picture and weakened every page. The better fix was in the drawing: a build step now writes each style as a plain attribute, such as `fill` and `stroke`, on the shape itself, and a check fails if any drawing carries a `<style>` block again.

## How to add one

1. **List the outside code.** Open your site with the browser's developer tools on the Network tab, and note every script from another address. Remove the ones nobody uses.
2. **Send the policy in report-only mode.** The header is `Content-Security-Policy-Report-Only`. Nothing is blocked, and the browser's console shows what would have been.
3. **Fix what it finds.** Move inline scripts and styles into files. Name the few outside addresses you've decided to keep.
4. **Enforce it.** Then visit every kind of page, including a form, a file opened directly, and your error page.
5. **Ask the vendors you kept.** Find out how they protect the code they serve you, and who can change it.

The policies neon1 uses are in [neon1-aws-core](https://github.com/neon1llc/neon1-aws-core), and the diagram step is in [neon1-corpus](https://github.com/neon1llc/neon1-corpus/blob/main/tools/diagrams.mjs).

## Sources

- [Brevo supply-chain attack injected ClickFix scripts on customer sites](https://www.bleepingcomputer.com/news/security/brevo-supply-chain-attack-injected-clickfix-scripts-on-customer-sites/), BleepingComputer, September 17, 2026: the stolen key, the hours, and the estimate.
- [Optimizely supply-chain attack](https://www.infoq.com/news/2026/12/optimizely-malware-attack/), InfoQ, December 1, 2026: the sites affected, and what a policy could have stopped.
- [Content Security Policy](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP), MDN: what each directive does, and report-only mode.
- [Content Security Policy cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/Content_Security_Policy_Cheat_Sheet.html), OWASP: CSP as defense in depth.
- [Mermaid](https://mermaid.js.org/): the diagram language.
- [Brevo supply chain attack](https://sansec.io/research/brevo-supply-chain-attack), Sansec, September 16, 2026: the number of sites, and what the changed scripts loaded.
- [Post-mortem on the ClickFix script](https://status.brevo.com/incidents/01M2QBC4EZ24ZACW6SWQYVW8N3/write-up), Brevo: the hours the scripts were changed.
