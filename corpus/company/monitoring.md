---
id: company-monitoring
title: How neon1 monitors and records activity
summary: "What monitoring records on neon1's public site, Neo, and 1NEON, how long it keeps records, and how to turn off optional choices."
type: page
status: adopted
updated: 2026-12-27
created: 2026-12-27
edition: "1.0"
consumers: [site, chat, knowledge, ai]
pdf: true
origin: "neon1-site and neon1-amplify source code"
related: [policy-privacy, policy-cookies, policy-security]
---

# How neon1 monitors and records activity

neon1 monitors its public website to understand how people use its pages and to find problems. The [privacy and data policy](https://neon1.tech/knowledge/policies/privacy/) has the full statement.

## Four optional choices

| Choice | What it covers | Kept |
|---|---|---|
| **Visits** | Pages viewed, clicks, scrolling, time on a page, load speed, errors, and form activity, without form contents. This can include where your pointer rests, repeated or unanswered clicks, idle and away time, control names and click positions, page titles and error messages, that you pasted something (never the text), how much text you copy, and which form fields you use, for how long, and whether you filled them in | 90 days |
| **Activity** | Session recordings of public pages as you use them | 30 days |
| **Sources** | The site or campaign that brought you; your IP address, network, and connection fingerprint; approximate location (country, region, and city); and browser and device details such as language, time zone, screen, processor, and memory | 90 days |
| **Returns** | A random ID in your browser to recognize a return visit | Until 90 days after your last visit, or until you turn returns off |

The four choices work independently. With Visits off and Activity on, recordings can still show pages and clicks. When Visits and Activity are both off, no optional monitoring details are sent. You can change these choices from [privacy settings](https://neon1.tech/#privacy-settings) or **cookies: manage** at the foot of a page.

## When monitoring starts

In the EU, EEA, UK, Switzerland, and a country that cannot be identified, all four choices start off and stay off until you allow monitoring. In California, or a US state that can't be identified, visits and returns start on. Activity, sources, and finer detail (pointer rests, repeated clicks, field use, copy and paste, idle time) wait until you press **OK** or turn on activity. Elsewhere, all four choices start on until you turn them off. Closing the notice does not count as agreement.

neon1 doesn't change what it monitors when your browser sends a Global Privacy Control or Do Not Track signal; use **cookies: manage** instead.

## What recordings and events contain

Recordings continue while you type. Monitoring leaves out typed, pasted, and autofilled words. Boxes you tick can appear. Fields are masked, editable areas are left out, and addresses lose anything after '?', except campaign tags.

The website's Neo panel is left out of recordings. Neo events use names for opening the panel, sending a message, and following a link. They contain no message text. 1NEON events hold a screen or action name, the time, and a visit ID, plus sources and return details if those are on. This includes events in the demo and walkthrough. The same choices and regional rules apply to these events. This monitoring does not run in bright.

Searches you submit are counted apart from your visit, with email addresses and numbers removed, unless you've opted out. No visit or visitor ID is kept with them. Search records are kept for 90 days.

Security access logs are separate from these choices. They keep the IP address, browser, country, network, requested page or file, and response, while leaving out the page you came from, query strings, and cookies. They cover the website and 1NEON, are kept for 90 days, and only I can see them. To investigate an address, I may look it up with outside network and threat services.

A one-way digest of your IP address and the day is kept for 7 days to enforce daily limits.
