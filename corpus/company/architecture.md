---
id: company-architecture
title: How neon1 is built
summary: "The parts of neon1.tech, and how changes reach them."
short:
  - "The site, 1NEON, bright, and Neo run on AWS."
  - "Public words are written once, in neon1-corpus, and shared from there."
  - "Changes are tried on dev before they reach the live site."
type: page
consumers: [site, knowledge, ai]
listed: false
pdf: false
origin: "neon1-aws-core, neon1-site, neon1-1NEON, neon1-bright, neon1-chat, neon1-amplify, neon1-notify, and neon1-corpus"
status: adopted
updated: 2027-01-01
created: 2026-11-11
edition: "1.29"
repo_rows:
  - "tools | 2 | refmark | refmark | MIT | Flags changed sources your documents cite, for review."
  - "tools | 3 | tally | Tally | MIT | Records how long coding sessions, commands, and deploys took."
  - "site | 1 | neon1-aws-core | neon1-aws-core | FSL-1.1 code, CC BY-ND 4.0 text | Terraform for neon1.tech on AWS: DNS, delivery, and deploy permissions."
  - "site | 2 | neon1-app-core | neon1-app-core | FSL-1.1 code, CC BY-ND 4.0 text | The design and the parts that the site and the portals share."
  - "site | 3 | neon1-corpus | neon1-corpus | FSL-1.1 code, CC BY-ND 4.0 text | neon1's public writing, in Markdown, written once for every page that shows it."
  - "site | 4 | neon1-site | neon1-site | FSL-1.1 code, CC BY-ND 4.0 text | The neon1.tech website, its Knowledge Center, and its blog."
  - "site | 5 | neon1-chat | neon1-chat | FSL-1.1 code, CC BY-ND 4.0 text | Neo, the site's assistant, answering from neon1's public pages."
  - "site | 8 | neon1-harness | neon1-harness | MIT | Signs in test accounts and replays made-up projects from first call to handover."
# What each repository stands on. A row's list may name only rows above it, so the order tells how neon1 is built
repo_uses:
  - "neon1-site | Uses | neon1-aws-core, neon1-app-core, neon1-corpus"
  - "neon1-chat | Uses | neon1-aws-core, neon1-corpus"
  - "neon1-1NEON | Uses | neon1-aws-core, neon1-app-core, neon1-corpus"
  - "neon1-bright | Uses | neon1-aws-core, neon1-app-core, neon1-corpus"
  - "neon1-harness | Tests | neon1-site, neon1-1NEON, neon1-bright"
---

# How neon1 is built

neon1 runs on AWS. Most of its code is public on [GitHub](https://github.com/neon1llc).

## The parts

```mermaid
%% alt: Overview diagram of AWS us-east-1. A visitor's browser looks up neon1.tech in Route 53 and reaches one CloudFront distribution, secured by an ACM certificate. CloudFront Functions route each request, reading the live site release from a key value store. CloudFront sends each address to its owner: the website's private S3 bucket, the 1NEON portal, bright, Neo, the chat, or visit monitoring. 1NEON and bright share one sign-in.
flowchart TB
  visitor(["Visitor's browser"]):::person --> dns["Route 53<br/>neon1.tech DNS"]:::network
  kvs["Key value store<br/>live site release"]:::storage -.->|read by| fn
  dns --> cf["CloudFront<br/>neon1.tech"]:::network
  acm["ACM certificate<br/>HTTPS"]:::security -.- cf
  fn["CloudFront Functions<br/>routers"]:::compute -.- cf
  cf -->|"/ and files"| site[("Website<br/>S3 bucket")]:::storage
  cf -->|"/1NEON"| portal["1NEON<br/>app, API"]:::compute
  cf -->|"/bright"| bright["bright<br/>app, API"]:::compute
  cf -->|"/chat/api"| neo["Neo<br/>the chat"]:::ai
  cf -->|"/amplify"| visits["Visits<br/>monitoring"]:::ops
  portal --> signin["Cognito<br/>one shared sign-in"]:::security
  bright --> signin

  classDef person fill:#ffffff,stroke:#16201a,stroke-width:1.5px,color:#16201a
  classDef network fill:#efe9fb,stroke:#7a4fd0,color:#2b1a52
  classDef compute fill:#fff1e3,stroke:#e07b14,color:#4a2700
  classDef storage fill:#e8f5ea,stroke:#3b8f4a,color:#123d1b
  classDef security fill:#fdecec,stroke:#c83b3b,color:#4d1010
  classDef comms fill:#fde9f3,stroke:#c2408a,color:#4a1030
  classDef ai fill:#e6f4f7,stroke:#1f8a9e,color:#0c3a43
  classDef ops fill:#fdf0e6,stroke:#b4561c,color:#45200a
  classDef external fill:#f1f3f5,stroke:#7b8794,color:#1f2933
```

- **Website.** Plain HTML, CSS, and JavaScript, with no outside trackers.
- **1NEON.** The client portal, with its own API. Sign-in is an emailed code or a passkey, with no passwords. Invoices are paid on Stripe's checkout page, so card and bank details never reach neon1.
- **bright.** Built like 1NEON, with the same sign-in and its own records.
- **Neo.** Answers from neon1's public documents with a model on Amazon Bedrock.
- **Visits.** neon1's own monitoring, with no outside analytics. [How neon1 monitors and records activity](monitoring.md) lists what is recorded and how to turn it off.
- **Backups.** 1NEON's records and files, and bright's records, are backed up every day, with a copy in a separate AWS account.

## How changes reach people

The website, the Knowledge Center, the blog, 1NEON, bright, and Neo take their words from one set of documents, so one correction reaches all of them.

A change is tried on a private copy of neon1.tech first. A release is tested and built, then shipped by a person.

## Where to read more

- [GitHub](https://github.com/neon1llc): the code, and these documents.
- [Privacy and data policy](../policies/privacy.md): what data is kept, and for how long.
