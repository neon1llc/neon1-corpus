---
id: company-monitoring
title: How neon1 monitors its website
summary: "What neon1.tech records about a visit, why, who sees it, how long it's kept, and how to turn it off."
short:
  - "neon1.tech records visits to its public pages, with its own code. You can turn it off in your privacy settings, linked from the foot of a page."
type: page
status: adopted
updated: 2026-12-26
created: 2026-12-26
edition: "1.3"
consumers: [site, chat, knowledge, ai]
pdf: true
origin: "neon1-site, neon1-amplify, and neon1-aws-core source code"
related: [policy-privacy, policy-cookies, policy-security]
---

# How neon1 monitors its website

neon1 monitors its public pages to protect visitors, keep its systems secure, improve the site, and see how it's used. The [Privacy Policy](https://neon1.tech/1NEON/privacy) is the full statement. This page is the short walk through it.

## What is recorded

Session recordings are kept about 30 days, and the other records about 90.

| Category | What it includes | Kept for |
|---|---|---|
| Pages and actions | Pages viewed, clicks, scrolling, time on a page, load speed, errors, pointer movement, repeated or unanswered clicks, time away from the tab, that something was copied or pasted, which form fields were used, for how long, and whether they were filled in, idle time, that a form was sent, and how much text was copied. Submitted searches are counted apart from visits | about 90 days |
| Session recordings | A replay of the pages as you use them | about 30 days |
| Device | Browser, operating system, language, time zone, screen and window size, the site or campaign that brought you, and similar details | about 90 days |
| Network and location | IP address, network, connection details including a technical signature of your browser's connection, and country, region, and city | about 90 days |
| Return visits | A random ID saved in your browser | In your browser until you turn this off or clear it, and with each visit for about 90 days |
| Daily totals | Counts that name no address or visitor, such as visits by country, network, and page | longer |
| Security logs | For each file requested: IP address, browser, country, network, the page or file, the page you came from, and the response | about 90 days |

To prevent abuse, neon1 keeps a one-way code made from your IP address for about seven days, whatever you turn off.

## What a recording leaves out

What you type is never part of a recording. Recording stops for the rest of the visit in that tab when you start typing or searching. Form fields and menu choices are masked, editable areas are left out, and page addresses are recorded without anything after a "?". Boxes you tick can show, in recordings and in the record of clicks. Neo's panel is left out. Knowledge Center forms are left out of recordings, but page views and clicks there are still recorded.

## Where it goes and who sees it

neon1 runs the monitoring on its own AWS account in the United States. No other company's analytics or advertising tool is used. Only Pradeep, neon1's owner, sees the records.

To protect the site, neon1 may look up an IP address with public network and security services, such as IPinfo, ARIN, and AbuseIPDB, which then receive that address.

## How to turn it off

Open [your privacy settings](https://neon1.tech/#privacy-settings), also linked from the foot of a page. You can turn off:

- **Pages and actions**, which turns off all of it.
- **Session recordings**.
- **Device and location**, which keeps your IP address, location, browser details, and the site or campaign that brought you out of visit records. A recording still shows your window size.
- **Return visits**, which removes the random ID. Pages in one tab are still grouped as one visit.

Turning something off stops new records. Earlier ones expire on the schedule above.

Security logs stay on. Your choices are saved in your browser and in a cookie for up to 400 days.

## Where you start

If your connection appears to be in the EU, the rest of the EEA, the UK, or Switzerland, monitoring is off until you allow it. Elsewhere it's on until you turn it off. neon1 doesn't change it for a Global Privacy Control or Do Not Track signal.

## Limits

- Monitoring doesn't run inside 1NEON, its demo, or its walkthrough. Security logs still cover them.
- Location stops at the city. No coordinates or postal code are recorded.

neon1 can set up monitoring like this on a client's site, with a notice and choices to match.
