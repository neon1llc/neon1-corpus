---
id: blog-switching-a-whole-website-at-once
title: "How to update a whole website at once"
summary: "A page that went blank during a deploy, why it happened, and a switch that prevents it."
short:
  - "Copying new files over old ones leaves a few seconds when a page gets some of each."
  - "Upload each release to its own folder, then change one value to make it live."
  - "[The same value](#going-back) takes you back when a release is wrong."
type: post
topic: websites
status: adopted
updated: 2026-12-31
created: 2026-11-12
about_on: 2026-11-25
about: "The week of Black Friday"
covers: "November 2026"
edition: "1.1"
consumers: [chat, blog, ai]
pdf: false
audience: "Developers, and anyone who runs a small website"
related: [company-architecture, standards-reliability-and-recovery, blog-a-strict-security-policy-on-a-small-site]
---

# How to update a whole website at once

In November 2026, neon1.tech opened as a blank page on a phone. A refresh fixed it a few seconds later. It happened only while a new version was going out, and someone visiting for the first time wouldn't know to refresh.

A few seconds is easy to shrug off in a quiet week. In the week of Black Friday, a shop could lose a sale to it.

If your site is a folder of files that you copy to a server or a bucket, yours can do the same.

## Why the page was blank

The site is static: HTML, scripts, styles, and images in an Amazon S3 bucket, served through CloudFront. Each deploy copied new files over the old ones.

Copying takes time. For a few seconds the bucket held a new page that expected a new script, beside an old script that hadn't been replaced yet. The phone arrived in that gap and got one of each. Caches can stretch the gap, since a browser may hold on to one half longer than the other.

Two quick fixes don't close it. A "back soon" page shows every visitor an interruption at each release. Clearing the whole cache after a deploy still leaves the seconds while the files copy.

## Upload beside, then switch

The fix is to stop overwriting. Each release goes into a new folder named for its contents, next to the earlier ones, where no visitor can see it:

```text
releases/9ba352e72ba3/index.html
releases/9ba352e72ba3/js/frame.js
```

Then one write makes it live. A [CloudFront KeyValueStore](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/kvs-with-functions.html) has one key, `release`, that holds the name of the live folder. A small [CloudFront Function](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cloudfront-functions.html) reads it on each request and points the address into that folder. When the key changes, the next page and its script both come from the new release.

Some details that matter in practice:

- **New folders mean new cache addresses,** so there's nothing to clear.
- **Fonts, photos, and screenshots stay outside the folders,** because they never change at a given address. A page left open from an older release can still load them.
- **If the key can't be read,** the function serves the top of the bucket instead of failing.
- **Old folders are deleted,** after the last five.

A changed key takes a moment to reach every location, so two visitors may briefly see different releases. Two requests from one page can still cross the change in that moment. It's a far smaller gap than a file-by-file copy leaves.

## Going back

The same switch works in reverse. A rollback writes the previous folder's name into the key, and since that folder is still there, nothing has to be rebuilt or uploaded.

Test it on a quiet day. Release something small, roll it back, and time it. Make sure whatever publishes your site automatically won't put the bad release straight back. neon1's rollback also writes a `hold` key, which keeps the earlier release in place until someone decides to move on.

## The idea is older than the tools

Martin Fowler described this as [blue-green deployment](https://martinfowler.com/bliki/BlueGreenDeployment.html): prepare the new version beside the old one, then switch between them. You can do it with a symbolic link on one server, two folders behind nginx, or a hosting service that makes each deploy its own copy. If you're choosing a host for a small site, ask whether a deploy goes live all at once and how you go back.

The [deploy script](https://github.com/neon1llc/neon1-site/blob/main/scripts/deploy.py) and [the function](https://github.com/neon1llc/neon1-aws-core/blob/main/site/functions/site-router.js) are public.

## Sources

- [CloudFront KeyValueStore](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/kvs-with-functions.html), AWS: values a function can read at the edge.
- [CloudFront Functions](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cloudfront-functions.html), AWS: rewriting a request before it reaches the cache.
- [Blue-green deployment](https://martinfowler.com/bliki/BlueGreenDeployment.html), Martin Fowler, 2010: switching between two versions, and back.
