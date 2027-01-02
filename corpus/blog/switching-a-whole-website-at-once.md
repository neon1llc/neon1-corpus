---
id: blog-switching-a-whole-website-at-once
title: "How to update a whole website at once"
summary: "How a deploy can leave a page blank, why it happens, and a switch that prevents it."
short:
  - "Copying new files over old ones leaves a few seconds when a page gets some of each."
  - "Upload each release to its own folder, then change one value to make it live."
  - "[The same value](#going-back) takes you back when a release is wrong."
type: post
topic: websites
status: adopted
updated: 2027-01-01
created: 2026-11-12
about_on: 2026-11-25
about: "The week of Black Friday"
covers: "November 2026"
byline: "Pradeep Tathineni"
edition: "1.2"
consumers: [chat, blog, ai]
pdf: false
audience: "Developers, and anyone who runs a small website"
related: [company-architecture, standards-reliability-and-recovery, blog-a-strict-security-policy-on-a-small-site]
---

# How to update a whole website at once

A website can open as a blank page for a few seconds while a new version is going out. A refresh fixes it, but someone visiting for the first time wouldn't know to refresh.

A few seconds is easy to shrug off in a quiet week, but in the week of Black Friday a shop could lose a sale to it.

If your site is a folder of files that you copy to a server or a bucket, its pages can go blank the same way.

My strong preference, for the reasons set out below, is never to overwrite a live site file by file, but to upload each release beside the old one and then switch with a single write.

## Why a page goes blank

neon1.tech is a static site: HTML, scripts, styles, and images in an Amazon S3 bucket, served through CloudFront. The simplest deploy copies new files over the old ones.

Copying takes time, so for a few seconds the bucket can hold a new page that expects a new script beside an old script that hasn't been replaced yet, and a phone that arrives in that gap gets one of each. Caches can stretch the gap, since a browser may hold on to one half longer than the other.

Here is what each approach costs, and neither of the two quick fixes really closes the gap:

| Approach | What it costs |
|---|---|
| Copy new files over the old ones | A few seconds when a page can get some of each |
| Show a "back soon" page | A rare fault becomes an interruption every visitor sees at each release |
| Clear the whole cache after a deploy | The seconds while the files copy are still there |

## Upload beside, then switch

The way out is to stop overwriting files at all. Each release goes into a new folder named for its contents, next to the earlier ones, where no visitor can see it:

```text
releases/9ba352e72ba3/index.html
releases/9ba352e72ba3/js/frame.js
```

Then one write makes it live. A [CloudFront KeyValueStore](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/kvs-with-functions.html) has one key, `release`, that holds the name of the live folder. A small [CloudFront Function](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cloudfront-functions.html) reads it on each request and points the address into that folder. When the key changes, the next page and its script both come from the new release.

Some details that matter in practice:

- **New folders mean new cache addresses,** so there's nothing to clear.
- **Fonts, photos, and screenshots stay outside the folders,** because they never change at a given address. A page left open from an older release can still load them.
- **If the key can't be read,** the function falls back to the top of the bucket, so keep a working copy of the site there.
- **At least the last five releases are kept,** and older folders are deleted.

I should be candid that the method I prefer isn't perfect, because a changed key can take from a few seconds to a minute to reach every location. Two visitors may briefly see different releases, and two requests from one page can still cross the change in that moment, though the gap is far smaller than the one a file-by-file copy leaves.

## Going back

The same switch works in reverse. A rollback writes the previous folder's name into the key, and since that folder is still there, nothing has to be rebuilt or uploaded.

Because an untested rollback is only a plan, I recommend rehearsing it on a quiet day:

1. Release something small.
2. Roll it back, and time it.
3. Confirm that whatever publishes your site automatically won't put the bad release straight back.

## The idea is older than the tools

Martin Fowler described this as [blue-green deployment](https://martinfowler.com/bliki/BlueGreenDeployment.html): prepare the new version beside the old one, then switch between them. You can do it with a symbolic link on one server, two folders behind nginx, or a hosting service that makes each deploy its own copy. If you're choosing a host for a small site, ask whether a deploy goes live all at once and how you go back.

The [deploy script](https://github.com/neon1llc/neon1-site/blob/main/scripts/deploy.py) and [the function](https://github.com/neon1llc/neon1-aws-core/blob/main/site/functions/site-router.js) are public.

## Sources

- [CloudFront KeyValueStore](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/kvs-with-functions.html), AWS: values a function can read at the edge.
- [CloudFront Functions](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cloudfront-functions.html), AWS: rewriting a request before it reaches the cache.
- [Blue-green deployment](https://martinfowler.com/bliki/BlueGreenDeployment.html), Martin Fowler, 2010: switching between two versions, and back.
