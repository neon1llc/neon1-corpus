---
id: company-monitoring
title: How neon1 monitors and records activity
summary: "What neon1 monitors and records on its website, what it never records, and how to turn it off."
short:
  - "neon1.tech monitors and records visits to its public pages, with its own code. You can turn it off in your privacy settings, linked from the foot of a page."
type: page
status: adopted
updated: 2026-12-26
created: 2026-12-26
edition: "2.0"
consumers: [site, chat, knowledge, ai]
pdf: true
origin: "neon1-site, neon1-amplify, and neon1-aws-core source code"
related: [policy-privacy, policy-cookies, policy-security]
---

# How neon1 monitors and records activity

neon1 monitors and records activity across its website and related services to protect users, maintain the security and integrity of our systems, and improve your experience. This page explains it. The [Privacy Policy](https://neon1.tech/1NEON/privacy) is the full statement.

## Where it happens

| Where | What happens |
|---|---|
| neon1.tech public pages, including the Knowledge Center | Monitoring and recording, as below. Knowledge Center forms are left out of session recordings |
| 1NEON, its demo, and its walkthrough | None of this monitoring. Servers keep security logs, and the portal keeps the records the Privacy Policy lists |
| bright | Its pages don't run this monitoring |
| Neo | Its panel is left out of recordings and clicks. The Privacy Policy covers what Neo keeps |

## What is recorded

| Category | What it includes | Kept for |
|---|---|---|
| Pages and actions | Pages viewed, clicks, scrolling, time on a page, load speed, errors, pointer movement, repeated or unanswered clicks, time away from the tab, idle time, that something was copied or pasted and how much was copied, which form fields were used, for how long, and whether they were filled in, and that a form was sent | 90 days |
| Session recordings | A replay of the pages as you use them | 30 days |
| Device | Browser, operating system, language, time zone, screen and window size, the site or campaign that brought you, and similar details | 90 days |
| Network and location | IP address, network, connection details including a technical signature of your browser's connection, and country, region, and city | 90 days |
| Return visits | A random ID saved in your browser | In your browser until you turn this off or clear it, and with each visit for 90 days |
| Security logs | For each file requested: IP address, browser, country, network, the page or file, the page you came from, and the response | 90 days |
| Flood counter | A one-way code made from your IP address and the date | About 7 days |

## What is monitored

| What | Why |
|---|---|
| Visits, and links between visits that share a return ID, a connection, or a device setup | See how the site is used and improve it |
| Common paths, return visits, and unusual visits | Find what's confusing or broken |
| Whether a connection is a hosting service, VPN, Tor, or automated | Tell people from bots |
| Which organization a business network belongs to | Know who's interested |
| Request logs, for signs of attack | Protect the site and its users |
| Daily totals that name no address or visitor | Follow trends |

Daily totals, facts about networks and organizations, and links between a device setup and its network are kept longer than the records above.

## What is never recorded

- What you type, in session recordings and activity records. Recording stops for the rest of the visit in that tab when you start typing or searching.
- Passwords, sign-in codes, and payment details.
- Client, learner, and chat content. This monitoring doesn't run inside 1NEON or bright, and leaves out Neo's panel.
- Coordinates or postal codes. Location stops at the city.

Form fields and menu choices are masked, editable areas are left out, and page addresses are recorded without anything after a "?", apart from campaign tags (utm_). Boxes you tick can show, in recordings and in the record of clicks. Security logs keep the address of the page you came from, which after a Knowledge Center search can include the search words.

## The promises

| Promise | How it's kept |
|---|---|
| What you type is never part of a recording | Recording stops at your first keystroke, paste, or dropped file, and inputs are masked |
| Where neon1 asks first, nothing optional is recorded until you allow it | Your browser sends no activity before then, and the server refuses it |
| What you turn off stays off in that browser | Your choice is saved there, and in a cookie, until you clear them |
| Your IP address isn't sent to another company automatically | Organization lookups send only a network number or an organization's name |
| Visit records, recordings, and security logs expire | They're deleted automatically after the periods above |

## Your choices

| Where you are | Starts |
|---|---|
| The EU, the rest of the EEA, the UK, Switzerland, or a country that can't be told | Off until you allow it |
| Elsewhere | On until you turn it off |

Open [your privacy settings](https://neon1.tech/#privacy-settings), also linked from the foot of a page. You can turn off:

- **Pages and actions**, which turns off all of it.
- **Session recordings**.
- **Device and location**, which keeps your IP address, location, browser details, and the site or campaign that brought you out of visit records. A recording still shows your window size.
- **Return visits**, which removes the random ID. Pages in one tab are still grouped as one visit.

Turning something off stops new records. Earlier ones expire on the schedule above. Security logs and the flood counter stay on. Your choices are saved for up to 400 days. neon1 doesn't change them for a Global Privacy Control or Do Not Track signal.

## Organizations and people

A business's own network can show which organization a visit came from. A home, mobile, VPN, or hosting network leads only to its provider. Neither leads to a person.

## Who sees it, and security evidence

neon1 runs this on its own AWS account in the United States, with no analytics or advertising tool from another company. Only neon1's owner has access to the records. They aren't sold or used for advertising.

If requests look like an attack, neon1 may keep that incident's times, addresses, and requests for up to a year, and report them to the network they came from. Nothing is reported automatically.

## Outside services

| Service | What it receives | When |
|---|---|---|
| Amazon Web Services | The records, which it stores and serves | Always |
| Wikidata and GLEIF | A network number or an organization's name | To work out an organization |
| IPinfo, ARIN, AbuseIPDB, and similar | An IP address | When neon1 looks one up to protect the site |
| The network an attack came from | The times, addresses, and requests involved | When neon1 reports it |
| Cloudflare Turnstile | Your IP address and browser details, to tell a person from a script | While you fill in the 1NEON sign-up form |

neon1 can set up monitoring like this on a client's site, with a notice and choices to match.
