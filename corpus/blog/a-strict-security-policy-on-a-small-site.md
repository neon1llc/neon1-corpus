---
id: blog-a-strict-security-policy-on-a-small-site
title: "How to make a website run only its own code"
summary: "One response header limits whose code runs on your pages. What it blocks, what it costs, and how to add one."
short:
  - "Every outside script on your site can change your pages, even when you've done nothing wrong."
  - "A Content Security Policy tells the browser whose code may run."
  - "[Start in report-only mode](#how-to-add-one), and fix what breaks before you enforce it."
type: post
topic: websites
status: adopted
updated: 2027-01-01
created: 2026-11-12
about_on: 2026-12-01
about: "InfoQ reported on the Optimizely attack"
covers: "November 2026"
byline: "Pradeep Tathineni"
edition: "1.2"
consumers: [chat, blog, ai]
pdf: false
audience: "Developers, and anyone who runs a small website"
related: [standards-security-and-data, company-architecture, blog-switching-a-whole-website-at-once]
---

# How to make a website run only its own code

On September 14, 2026, attackers used a stolen key to change the scripts that Brevo, an email marketing company, serves for its sign-up forms and chat widget. For [more than four hours](https://www.bleepingcomputer.com/news/security/brevo-supply-chain-attack-injected-clickfix-scripts-on-customer-sites/), websites that loaded those scripts could show visitors a fake "verify you are human" page that told them to run a command on their computer. One security firm, Sansec, [put the number of affected sites](https://sansec.io/research/brevo-supply-chain-attack) at more than 100,000.

All the owners of those sites had done was paste in one line from a company they trusted, which is how most small sites get a newsletter box.

Because that one line lets another company's code run on your pages, I regard adding it as a decision to trust that company with your visitors, and one that deserves to be made deliberately, however convenient the widget may be.

Large sites turned out to be just as exposed two months later. On November 16, attackers changed scripts that Optimizely serves for testing web pages, and [at least 178 organizations](https://www.infoq.com/news/2026/12/optimizely-malware-attack/), including CNN, the BBC, and IKEA, passed malware to their own visitors.

## The header that limits it

A [Content Security Policy](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP), or CSP, is a response header that tells the browser where a page may load things from. A tight one, for a site that serves all its own files, starts like this:

```text
default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:;
font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self';
form-action 'self'; frame-ancestors 'none'
```

`'self'` means your own address. With this policy, a script from anywhere else won't load, and neither will one written directly into the page. If someone finds a way to slip code into your HTML, the browser refuses to run it, which is why [OWASP recommends a CSP](https://cheatsheetseries.owasp.org/cheatsheets/Content_Security_Policy_Cheat_Sheet.html) as a second layer against cross-site scripting.

In practice, the policy above sorts code like this:

| What tries to run | What the browser does |
|---|---|
| A script file served from your own address | Runs it |
| A script from an address the policy does not name | Refuses it |
| Code written directly into the page, such as an injected `<script>` | Refuses it |
| Whatever a vendor you have named serves, changed or not | Runs it |

The policy does have a limit worth understanding. If it names a vendor's address so that their widget works, then whatever that address serves will run. A policy that allowed Brevo's or Optimizely's address would have let the changed script load. In both attacks that script usually fetched the rest from somewhere else, and a short enough list could have blocked that part. Some of the changed Optimizely scripts [also carried a spare copy](https://blog.report-uri.com/worlds-largest-brands-infected-with-malware-via-optimizely/), which ran where a policy allowed `'unsafe-eval'` or `'unsafe-inline'`. In other words, the protection is only as good as the list is short, which is why I would ask every vendor to justify its place on it.

## What it costs

You give up inline `<script>` blocks, `style="..."` attributes, `onclick` handlers, and any widget you don't name. Analytics, chat bubbles, embedded maps, and newsletter boxes each have to earn a line in the policy or go. You may well decide that a particular widget is worth its place, although I would first consider going without, since a plain HTML form that posts to your own address can replace many of them.

neon1.tech's main site sends a policy like the one above, set once at the content delivery network so that every page there gets it, including pages added later. The client portal and bright have their own.

## How to add one

1. **List the outside code.** Open your site with the browser's developer tools on the Network tab, and note every script from another address. Remove the ones nobody uses.
2. **Send the policy in report-only mode.** The header is `Content-Security-Policy-Report-Only`. Nothing is blocked, and the browser's console shows what would have been.
3. **Fix what it finds.** Move inline scripts and styles into files. Name the few outside addresses you've decided to keep.
4. **Enforce it.** Then visit every kind of page, including a form, a file opened directly, and your error page.
5. **Ask the vendors you kept.** Find out how they protect the code they serve you, and who can change it.

The policies neon1 uses are in [neon1-aws-core](https://github.com/neon1llc/neon1-aws-core).

## Sources

- [Brevo supply-chain attack injected ClickFix scripts on customer sites](https://www.bleepingcomputer.com/news/security/brevo-supply-chain-attack-injected-clickfix-scripts-on-customer-sites/), BleepingComputer, September 17, 2026: the stolen key, the hours, and the estimate.
- [Optimizely supply-chain attack](https://www.infoq.com/news/2026/12/optimizely-malware-attack/), InfoQ, December 1, 2026: the sites affected, and what a policy could have stopped.
- [World's largest brands infected with malware via Optimizely](https://blog.report-uri.com/worlds-largest-brands-infected-with-malware-via-optimizely/), Report URI, November 16, 2026: the spare copy, and which policies stopped it.
- [Content Security Policy](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP), MDN: what each directive does, and report-only mode.
- [Content Security Policy cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/Content_Security_Policy_Cheat_Sheet.html), OWASP: CSP as defense in depth.
- [Brevo supply chain attack](https://sansec.io/research/brevo-supply-chain-attack), Sansec, September 16, 2026: the number of sites, and what the changed scripts loaded.
- [Post-mortem on the ClickFix script](https://status.brevo.com/incidents/01M2QBC4EZ24ZACW6SWQYVW8N3/write-up), Brevo: the hours the scripts were changed.
