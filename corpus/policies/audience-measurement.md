---
id: policy-audience-measurement
title: Public website audience measurement
summary: The proposed optional first-party measurement of public pages and how to turn it off.
type: policy
status: draft
updated: 2026-12-21
created: 2026-12-21
edition: "1.0"
consumers: [site, knowledge, ai]
pdf: false
published: "https://neon1.tech/knowledge/policies/audience-measurement/"
related: [policy-cookies, policy-privacy]
---

# Public website audience measurement

*Last updated December 21, 2026.* This draft describes a proposed option for public pages. The option is not currently available on the published website.

## What the option would do

With your permission, neon1 would count visits to public pages, named links, scroll milestones and time spent in named sections. The options available can be reduced by the site’s operating settings. Measurement does not include messages, search words, form entries, account activity, learner activity, full URLs or arbitrary page text. It does not link these counts to an account or use them for advertising.

## Your choice

Measurement would be off until you choose **Accept** or choose individual measurements in **Privacy settings**. The choices cover page views, named links and search actions, section time, and scroll milestones. You could turn it off in the same settings at any time. A choice would enable collection for up to 30 minutes. After that, neon1 would ask again before collecting. Changing a selection replaces the previous receipt. Turning it off stops collection in the page and requests deletion of the raw events linked to that receipt. If the request fails, the page shows that deletion is awaiting confirmation and offers a retry.

## Browser storage and retention

The site would save your choice in the browser’s local storage under `neon1.amplify.choice` until you change it or clear site data. An HttpOnly, Secure, SameSite=Lax cookie named `amplify_consent` would be scoped to `/amplify` and could remain for up to 180 days. It carries an opaque receipt, not your account details. The server uses the receipt to check consent and remove linked raw events on withdrawal. Receipt records may be retained for up to 180 days. Raw event retention would be limited by the operating settings to at most 30 days. Aggregate reports may be retained for up to 395 days, according to the operating settings. Reports use counts with small groups suppressed.

## Other site functions

This choice does not change sign-in, security, necessary site storage or the 1NEON portal. The option applies to public home, Knowledge Center and blog pages only.
