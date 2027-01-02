---
id: blog-who-renews-your-websites-certificate
title: "Who renews your website's certificate?"
summary: "From March 15, 2027, a new website certificate lasts 100 days at most, so renewing one by hand comes around far more often."
short:
  - "Certificates issued from March 15, 2027, last 100 days at most, down from 200."
  - "If yours renews itself, you may have nothing to do. Find out which it is."
  - "[Send one question](#send-one-question) to whoever runs your site."
type: post
topic: websites
status: draft
updated: 2027-01-02
created: 2027-01-02
about_on: 2027-03-09
about: "Six days before website certificates get shorter"
byline: "Pradeep Tathineni"
edition: "1.0"
consumers: [chat, blog, ai]
pdf: false
audience: "Owners and managers of small offices with a website"
related: [guides-own-your-accounts, blog-switching-a-whole-website-at-once]
---

# Who renews your website's certificate?

A customer taps the link to your booking page on a Saturday and gets a full-screen warning that the [connection is not private](https://support.google.com/chrome/answer/95617?co=GENIE.Platform%3DDesktop&hl=en). The page, the prices, and the server are all exactly as you left them. What lapsed is the certificate, the file that lets a browser confirm it has reached your site and encrypt what passes between them, and every certificate has an end date.

## What changes on March 15

The industry group that sets the rules for certificate issuers is [shortening how long they may last](https://cabforum.org/working-groups/server/baseline-requirements/requirements/):

| Certificate issued | Longest life |
|---|---|
| Now, until March 14, 2027 | 200 days |
| From March 15, 2027 | 100 days |
| From March 15, 2029 | 47 days |

A certificate issued before March 15 keeps the end date it already has. The difference shows up at the next renewal, when a job that came around about twice a year starts coming around about four times.

## Most sites already renew themselves

Many web hosts and site builders replace certificates automatically, and if yours is one of them you may have nothing to change. The free issuer Let's Encrypt, which many of those services use, moves to [64-day certificates on February 10, 2027](https://letsencrypt.org/2026/10/07/64-day-certs.html), and says most automated setups [won't need changes](https://letsencrypt.org/2025/12/02/from-90-to-45.html).

The trouble is in the other cases:

- a certificate someone installs by hand
- an old script that assumes 90 days
- a second address, such as a portal or a remote sign-in page, that was set up once and forgotten

Automatic renewal can also fail quietly, and Let's Encrypt [no longer emails a warning](https://letsencrypt.org/2025/01/22/ending-expiration-emails) before a certificate runs out, so an office that counted on that email is no longer covered.

## Look at yours

On a computer, visit your own website and then:

- **Chrome:** select the icon at the left of the address bar, then "Connection is secure," then "Certificate is valid."
- **Firefox:** select the shield, then "Connection secure," "More site information," and "View Certificate."
- **Edge:** select the padlock, then "Connection is secure," then the certificate icon.

Write down the expiry date and the name of the issuer. Then do the same for any other address your office relies on.

## Send one question

Send this to whoever runs the site, whether that's a relative, a freelancer, or your host's support desk:

> Does our certificate renew automatically, and who gets told if a renewal fails?

A good answer names the service that renews it and a person who receives the alert. "I renew it when it comes up" is honest, and it is also the answer I would change first, because a task done by hand four times a year will eventually land on a holiday.

My advice is to move to automatic renewal and add a free or low-cost monitor that emails you, not only your technician, when the date gets close. If your setup can't renew itself, put each expiry date on a shared calendar with a name beside it while you plan the change.

While you are asking, confirm that the accounts for your domain name and web hosting are [in the business's name](../guides/own-your-accounts.md), with more than one person able to get in.

If nobody can say who handles this, I can help you find out and set up the renewal. The first [30-minute call](https://calendly.com/book-neon1/initial) is free, and your host's support desk is a good place to start at no charge.

## Sources

- [Baseline Requirements](https://cabforum.org/working-groups/server/baseline-requirements/requirements/), CA/Browser Forum, version 2.3.2, December 3, 2026: the 200, 100, and 47-day limits and their dates.
- [64-day certificate lifetimes](https://letsencrypt.org/2026/10/07/64-day-certs.html), Let's Encrypt, October 2026: the February 10, 2027, change.
- [Decreasing certificate lifetimes to 45 days](https://letsencrypt.org/2025/12/02/from-90-to-45.html), Let's Encrypt: what automated setups need, and why renewing by hand isn't recommended.
- [Ending support for expiration notification emails](https://letsencrypt.org/2025/01/22/ending-expiration-emails), Let's Encrypt, January 2025.
- [Check if a site's connection is secure](https://support.google.com/chrome/answer/95617?co=GENIE.Platform%3DDesktop&hl=en), Google Chrome Help: the browser warning.
- [How to check SSL certificates](https://www.sectigo.com/blog/how-to-check-ssl-certificates), Sectigo: the steps in Chrome and Edge.
- [Secure website certificate](https://support.mozilla.org/en-US/kb/secure-website-certificate), Mozilla: the steps in Firefox.
