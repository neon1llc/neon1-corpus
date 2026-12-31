---
id: case-neon1-sign-in
title: "Sign-in without passwords"
summary: "One account for 1NEON and bright, and no password to steal."
type: case-study
status: retired
client: neon1
area: identity
kind: own
role: "Design, build, and operation"
when: "2026"
updated: 2026-12-29
created: 2026-12-29
edition: "1.0"
consumers: [site, chat, knowledge, ai]
pdf: true
key: neon1-sign-in
order: 11
stat_key: "0 passwords"
stat: "· one account for 1NEON and bright"
short_problem: "Let people sign in without a password."
short_work: "An emailed code or a passkey, with one account for 1NEON and bright."
short_results: "Live on 1NEON and bright."
short_after: "Changes are tried on dev first."
---

# Sign-in without passwords

A project in [how neon1 runs itself](neon1-runs-itself.md). neon1 is the client.

## Needs

- No passwords to keep or lose.
- One account for [1NEON](../products/1neon.md) and [bright](../products/bright.md).
- A sign-in choice that resists phishing.
- Sign-in tokens that page scripts can't read.

## Execute

neon1 built [sign-in on Amazon Cognito](../company/architecture.md#signing-in-to-1neon), behind its own API.

- Anyone with an account can sign in with a code sent to their email.
- A passkey uses the device's face, fingerprint, or PIN instead, and works only on the real site.
- An authenticator app can add a second step.
- Under **Your devices**, a person signs out one device or all of them.

## Observe

Sign-in is live on [1NEON](https://neon1.tech/1NEON/) and [bright](https://neon1.tech/bright/). A short walkthrough [shows passkeys](https://neon1.tech/1NEON/live?play=passkey).

## Normalize

A change is [tried on dev](../company/architecture.md#trying-a-change-on-dev-first) before it ships. The steps for people are in [1NEON help](../faq/1neon-help.md).
