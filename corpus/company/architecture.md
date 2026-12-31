---
id: company-architecture
title: How neon1 is built
summary: "Where neon1's site, portals, and assistant run, and how changes reach them."
short:
  - "The site, 1NEON, bright, and Neo run on AWS."
  - "Public words are written once, in neon1-corpus, and shared from there."
  - "Changes are tried on dev before they reach the live site."
type: page
consumers: [site, knowledge, ai]
pdf: false
origin: "neon1-aws-core, neon1-site, neon1-1NEON, neon1-bright, neon1-chat, neon1-amplify, neon1-notify, and neon1-corpus"
status: adopted
updated: 2027-01-01
created: 2026-11-11
edition: "1.28"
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

neon1 runs on AWS and scales with use. Everything is defined in code, and most of it is public on [GitHub](https://github.com/neon1llc).

## Overview

### The whole picture

One CloudFront distribution serves neon1.tech and sends each address to the part that owns it. Buckets are private, and every visit uses HTTPS with strict security headers.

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

- **Website.** Plain HTML, CSS, and JavaScript, with no framework and no outside trackers. Its security policy blocks every outside file.
- **1NEON.** A single-page app with its own API. Sign-in is an emailed code or a passkey through Cognito, with no passwords. Admin actions also ask for a passkey or an authenticator app. Files go from the browser to a private bucket and are scanned for malware. Invoices are paid on Stripe's checkout page, so card and bank details never reach neon1.
- **bright.** Built like 1NEON, with the same sign-in and its own API, records, and private file storage. Interactive lessons run sealed off from the reader's account.
- **Neo.** A function that answers from neon1's public documents with a model on Amazon Bedrock.
- **Visits.** neon1's own monitoring, with no outside analytics. [Recording a visit](#recording-a-visit) shows how it works.
- **Watching it.** Alarms and monthly budgets flag failures and spending past a set amount, by email and phone.
- **Backups.** 1NEON's records and files, and bright's records, are backed up every day, with a copy in a separate AWS account.

#### Inside 1NEON

```mermaid
%% alt: Diagram of how 1NEON serves its app and data. CloudFront serves the 1NEON app from a private S3 bucket and sends /1NEON/api to API Gateway and the 1NEON API Lambda function. The API reads and writes DynamoDB and the S3 documents bucket, and writes write-protected copies of signatures, invoices, and payments to an S3 records bucket under Object Lock.
flowchart TB
  browser(["Browser"]):::person --> cf["CloudFront"]:::network
  cf -->|"/1NEON"| app[("S3 app bucket<br/>the 1NEON app")]:::storage
  cf -->|"/1NEON/api"| gw["API Gateway"]:::network --> api["1NEON API, Lambda<br/>and its outbox"]:::compute
  api --> ddb[("DynamoDB<br/>projects, people")]:::storage
  api --> docs[("S3 documents<br/>malware-scanned")]:::storage
  api --> records[("S3 records<br/>Object Lock, 7 years")]:::storage

  classDef person fill:#ffffff,stroke:#16201a,stroke-width:1.5px,color:#16201a
  classDef network fill:#efe9fb,stroke:#7a4fd0,color:#2b1a52
  classDef compute fill:#fff1e3,stroke:#e07b14,color:#4a2700
  classDef storage fill:#e8f5ea,stroke:#3b8f4a,color:#123d1b
```

```mermaid
%% alt: Diagram of what 1NEON connects to. The 1NEON API reads Stripe keys from SSM Parameter Store, opens a checkout with Stripe, sends email through SES, and checks each sign-in with Cognito. The browser passes Cloudflare Turnstile's check on the sign-up form, uploads files straight to the S3 documents bucket with a presigned link, where each one is scanned for malware, and pays invoices on Stripe Checkout, which calls the API's webhook at /1NEON/api/billing/stripe through CloudFront.
flowchart LR
  browser(["Browser"]):::person -.->|sign up| turnstile["Cloudflare Turnstile<br/>person or script"]:::external
  browser -.->|upload| docs[("S3 documents<br/>malware-scanned")]:::storage
  browser -.->|pay| stripe["Stripe Checkout"]:::external
  stripe -.->|webhook| cf["CloudFront<br/>to the API"]:::network
  api["1NEON API, Lambda<br/>and its outbox"]:::compute -->|checkout| stripe
  api -->|sign in| cognito["Cognito<br/>codes, passkeys"]:::security
  api -.->|keys| ssm["SSM Parameter Store<br/>Stripe keys"]:::security
  api --> ses["SES<br/>email"]:::comms

  classDef person fill:#ffffff,stroke:#16201a,stroke-width:1.5px,color:#16201a
  classDef network fill:#efe9fb,stroke:#7a4fd0,color:#2b1a52
  classDef compute fill:#fff1e3,stroke:#e07b14,color:#4a2700
  classDef storage fill:#e8f5ea,stroke:#3b8f4a,color:#123d1b
  classDef security fill:#fdecec,stroke:#c83b3b,color:#4d1010
  classDef comms fill:#fde9f3,stroke:#c2408a,color:#4a1030
  classDef external fill:#f1f3f5,stroke:#7b8794,color:#1f2933
```

Signed approvals, invoices, and payments are also copied to write-protected records.

## Using neon1

### Visiting neon1.tech

Each deploy uploads a whole new site folder, and one release store tells CloudFront which folder is live. Every file in a visit comes from the same release.

```mermaid
%% alt: Sequence diagram of a visit. The browser opens neon1.tech. It asks Route 53 for the address and gets CloudFront's address. It requests the page from CloudFront. The site router function reads the live release from the release store and rewrites the address into that release's folder. CloudFront returns a cached copy or fetches it from the private S3 bucket, adding security headers. The browser then loads the page's scripts, styles, fonts, and media the same way, all from the same release, and draws the page.
sequenceDiagram
  autonumber
  actor B as Browser
  participant R as Route 53
  participant C as CloudFront
  participant F as Site router
  participant K as Release store
  participant S as S3 site bucket
  B->>R: where is neon1.tech?
  R-->>B: CloudFront's address
  B->>C: GET / over HTTPS
  C->>F: route the request
  F->>K: which release is live?
  K-->>F: release id
  F-->>C: that release's page
  alt cached at the edge
    C-->>B: page, with security headers
  else not cached yet
    C->>S: fetch, signed by CloudFront
    S-->>C: page
    C-->>B: page, with security headers
  end
  B->>C: scripts, styles, fonts, media
  Note over C,S: every file comes from the same release, so a page and its scripts always match
  C-->>B: files
  Note over B: the page draws
```

### Asking Neo

Each question goes through CloudFront, which adds a secret header so the API answers only through neon1.tech, and through a limits check before the model sees it.

```mermaid
%% alt: Sequence diagram of a Neo question. The browser sends the question to CloudFront at /chat/api. CloudFront adds a secret header and forwards it to API Gateway and the Neo Lambda function. The function checks the header and the visitor's rate limit in DynamoDB. If the visitor is over the limit, it answers with a short cooldown message. Otherwise it sends neon1's public documents and the question to Amazon Bedrock, gets an answer, and returns it to the browser.
sequenceDiagram
  autonumber
  actor V as Visitor
  participant C as CloudFront
  participant N as Neo Lambda
  participant D as DynamoDB limits
  participant M as Amazon Bedrock
  V->>C: POST a question
  C->>N: forward, with CloudFront's secret header
  Note over N: checks the header
  N->>D: count recent questions
  alt over the limit
    D-->>N: too many
    N-->>V: a short cooldown, then try again
  else within the limit
    D-->>N: ok
    N->>M: neon1's public documents and the question
    M-->>N: answer
    N-->>V: Neo's reply
  end
```

### Signing in to 1NEON

The email-code sign-in. A passkey replaces the code with the device's own check, and an authenticator app adds a second step. [bright](https://neon1.tech/bright/) signs in the same way, with the same account.

```mermaid
%% alt: Sequence diagram of 1NEON sign-in. The person enters their email in the 1NEON app. The app sends it to the 1NEON API, which asks Cognito to start a sign-in. Cognito emails a branded message with a code through SES. The person reads the code and enters it, and the app passes it to the API. Cognito checks the code and returns tokens to the API, which keeps them in secure cookies that page scripts can't read. The app then asks for Home, and the API checks the cookie, reads the person's records from DynamoDB, and returns the page's data.
sequenceDiagram
  autonumber
  actor P as Person
  participant A as 1NEON app
  participant X as 1NEON API
  participant G as Cognito
  participant E as SES
  participant D as DynamoDB
  P->>A: email, then Continue
  A->>X: start sign-in
  X->>G: start sign-in
  G->>E: email the code
  E-->>P: "Your 1NEON sign-in code"
  P->>A: paste the code, Enter
  A->>X: the code
  X->>G: check the code
  G-->>X: tokens
  X-->>A: secure cookies
  A->>X: GET Home, with the cookie
  X->>D: verify it, read Home records
  D-->>X: records
  X-->>A: Home
  A-->>P: signed in
```

### Paying an invoice

Card and bank details go only to Stripe. 1NEON learns of a payment made there only from Stripe's signed webhook and records it once. neon1 enters a check, Zelle, or wire payment by hand.

```mermaid
%% alt: Sequence diagram of paying an invoice. The client chooses Pay on an issued invoice in the 1NEON app. The app asks the 1NEON API for a checkout. The API reads the restricted Stripe key from SSM Parameter Store, works out what is still owed from DynamoDB, and asks Stripe for a Checkout session for that amount, offering bank transfer first and card. The browser goes to Stripe Checkout, where the client pays. Stripe sends a signed webhook to /1NEON/api/billing/stripe. The API checks the signature with the webhook secret, refuses an old one, and records the payment once in DynamoDB, marking the invoice paid when nothing is left. It writes a locked copy to the records bucket and notifies the organization. A bank payment completes days later as its own event, handled the same way.
sequenceDiagram
  autonumber
  participant C as Client's browser
  participant X as 1NEON API
  participant P as SSM Parameter Store
  participant D as DynamoDB
  participant S as Stripe
  participant R as S3 records
  C->>X: Pay invoice INV-0039-01
  X->>P: read the restricted key
  X->>D: what's still owed
  X->>S: open a Checkout session (bank, then card)
  S-->>C: Stripe's payment page
  C->>S: pays
  S->>X: signed webhook, /1NEON/api/billing/stripe
  Note over X: checks the signature and its age
  X->>D: record payment once, mark paid if nothing is left
  X->>R: write-protected copy
  X-->>C: bell and email to the organization
  Note over S,X: A bank (ACH) payment clears days later and arrives as its own signed event
```

### Recording a visit

Public pages are monitored with neon1's own code, within [your privacy choices](https://neon1.tech/#privacy-settings). The page checks your choice, and the server checks it again before it keeps anything. In 1NEON it keeps only the shape of a screen, and bright doesn't run it.

```mermaid
%% alt: Flowchart of visit monitoring. A public page checks the visitor's privacy choice. If visits and activity are off, nothing is sent. If either is on, the page sends the visit through CloudFront to neon1's collector, a Lambda function, which checks the choice again and saves the visit to DynamoDB, where records expire on their own. A Step Functions pipeline adds what public lists say about the network and the device, and works out totals. Only neon1's owner can see them.
flowchart TB
  page(["A public page"]):::person --> choice{"Your privacy<br/>choice?"}:::decision
  choice -->|"off"| none["Nothing sent"]:::stop
  choice -->|"on"| cf["CloudFront<br/>/amplify"]:::network
  cf --> collect["Collector, Lambda<br/>checks the choice again"]:::compute
  collect --> table[("DynamoDB<br/>records that expire")]:::storage
  table <--> pipe["Step Functions<br/>network, device, totals"]:::compute
  table --> owner(["neon1's owner only"]):::person

  classDef person fill:#ffffff,stroke:#16201a,stroke-width:1.5px,color:#16201a
  classDef decision fill:#fff8e6,stroke:#d9b44a,color:#3d2f05
  classDef stop fill:#fdecec,stroke:#c83b3b,color:#4d1010
  classDef network fill:#efe9fb,stroke:#7a4fd0,color:#2b1a52
  classDef compute fill:#fff1e3,stroke:#e07b14,color:#4a2700
  classDef storage fill:#e8f5ea,stroke:#3b8f4a,color:#123d1b
```

[How neon1 monitors and records activity](monitoring.md) lists what is recorded, for how long, and how to turn it off.

## How changes reach people

### One source for every word

The website, the Knowledge Center, the blog, 1NEON, bright, and Neo all take their words from neon1-corpus, a repository of Markdown documents, so one correction reaches all of them.

```mermaid
%% alt: Flowchart of the corpus. Markdown documents in neon1-corpus are checked by a linter for front matter, links, and anything private, then released under a version tag. Four readers take their words from the release: neon1.tech with its case studies and blog, the Knowledge Center with its pages and PDFs, Neo, refreshed weekly, and the help and policy pages in 1NEON and bright.
flowchart LR
  md["neon1-corpus<br/>Markdown documents"]:::source --> lint["Lint checks<br/>front matter, links,<br/>nothing private"]:::check
  lint --> tag["Tagged release<br/>vX.Y.Z"]:::step
  tag --> site["neon1.tech<br/>case studies, blog"]:::reader
  tag --> kc["Knowledge Center<br/>pages and PDFs"]:::reader
  tag --> neo["Neo<br/>refreshed weekly"]:::reader
  tag --> guide["1NEON and bright<br/>help and policies"]:::reader

  classDef source fill:#e8f5ea,stroke:#3b8f4a,color:#123d1b
  classDef check fill:#fff8e6,stroke:#d9b44a,color:#3d2f05
  classDef step fill:#efe9fb,stroke:#7a4fd0,color:#2b1a52
  classDef reader fill:#fff1e3,stroke:#e07b14,color:#4a2700
```

### Trying a change on dev first

dev.neon1.tech is a private copy of neon1.tech, with its own 1NEON, bright, Neo, and made-up data. Website branches each get a preview, and finished work gathers on the dev branch until it ships.

```mermaid
%% alt: Flowchart of the dev to production workflow. A pushed work branch gets its checks, and a website branch also gets its own private preview. Finished work joins the dev branch, which is live at the private dev.neon1.tech. If it doesn't look right, the work goes back to a branch. When it looks right and has been reviewed, it merges to main. A release is then started by hand in two runs: the first checks and builds it, and the second deploys it to neon1.tech and tags vX.Y.Z. After that, main is merged back into the dev branch, so dev always starts from what is live.
flowchart TD
  branch["Push a work branch<br/>checks, website preview"]:::step --> dev["Join the dev branch<br/>dev.neon1.tech"]:::dev
  dev --> look{"Looks right?"}:::decision
  look -->|not yet| branch
  look -->|"reviewed"| main["Merge to main"]:::step
  main -->|"started by hand"| prod["Check and build, then<br/>deploy to neon1.tech,<br/>tag vX.Y.Z"]:::prod
  prod -->|"main merged back into dev"| dev

  classDef step fill:#e8f5ea,stroke:#3b8f4a,color:#123d1b
  classDef dev fill:#efe9fb,stroke:#7a4fd0,color:#2b1a52
  classDef decision fill:#fff8e6,stroke:#d9b44a,color:#3d2f05
  classDef prod fill:#fff1e3,stroke:#e07b14,color:#4a2700
```

### How a change ships

Each batch is reviewed and merged to main, which ships nothing by itself. A release is two runs of GitHub Actions, started by hand:

1. **Check and build.** The first run tests the release, builds it, plans any infrastructure change, and prints an approval.
2. **Ship.** The second takes that approval, deploys those same files, confirms the live version, and tags the release.

The website, the Knowledge Center, 1NEON, bright, Neo, and neon1's internal tools have this pipeline. What its role may not change, such as sign-in and permissions, is applied by hand first, from a reviewed plan. A release signs in to AWS with short-lived OpenID Connect credentials, and each role trusts only its own repository, so no repository holds AWS keys.

Each product keeps its own Terraform, with separate state for production and dev.

```mermaid
%% alt: Flowchart of how a change ships. A change is pushed to a work branch, and checks run on every push. It is seen on dev.neon1.tech. If it isn't ready yet, the work continues on the branch. Once the batch is reviewed, it merges to main. The first run, started by hand, checks and builds the release: secret scans, tests, browser checks, and a Terraform plan. If any fail, nothing deploys. If they pass, it prints an approval for those files. The second run takes the approval, gets a short-lived AWS role through OpenID Connect, deploys the same files, and confirms the live version. Once it's confirmed, the release is tagged vX.Y.Z from the changelog, and main is merged back into dev. If it isn't, the earlier release goes back.
flowchart TD
  push["Push a work branch"]:::step --> ci["Checks on every push"]:::check
  ci --> devsee["Seen on dev.neon1.tech"]:::dev
  devsee --> ready{"Ready to release?"}:::decision
  ready -->|not yet| push
  ready -->|"reviewed"| main["Merge to main"]:::step
  main -->|"first run"| gates{"Checks and build:<br/>secrets, tests, browser,<br/>Terraform plan"}:::decision
  gates -->|any fail| stop["Nothing deploys"]:::stop
  gates -->|all pass| approval["Approval printed<br/>for those files"]:::step
  approval -->|"second run"| oidc["Short-lived AWS role<br/>through OpenID Connect"]:::security
  oidc --> deploy["Deploy<br/>the same files"]:::prod
  deploy --> verify{"Live version<br/>confirmed?"}:::decision
  verify -->|yes| tag["Tag vX.Y.Z<br/>from the changelog"]:::step
  verify -->|no| back["Return to the<br/>earlier release"]:::stop
  tag --> sync["Main merged back into dev"]:::dev

  classDef step fill:#e8f5ea,stroke:#3b8f4a,color:#123d1b
  classDef check fill:#fff8e6,stroke:#d9b44a,color:#3d2f05
  classDef decision fill:#fff8e6,stroke:#d9b44a,color:#3d2f05
  classDef stop fill:#fdecec,stroke:#c83b3b,color:#4d1010
  classDef security fill:#fdecec,stroke:#c83b3b,color:#4d1010
  classDef dev fill:#efe9fb,stroke:#7a4fd0,color:#2b1a52
  classDef prod fill:#fff1e3,stroke:#e07b14,color:#4a2700
```

## Further detail

### Where to read more

- [neon1-aws-core](https://github.com/neon1llc/neon1-aws-core): DNS, delivery, and deploy permissions.
- [neon1-site](https://github.com/neon1llc/neon1-site): the website and the Knowledge Center.
- [neon1-1NEON](https://github.com/neon1llc/neon1-1NEON): the portal, its API, and its infrastructure.
- [neon1-chat](https://github.com/neon1llc/neon1-chat): Neo.
- [neon1-corpus](https://github.com/neon1llc/neon1-corpus): every document, and these diagrams.
- [neon1-app-core](https://github.com/neon1llc/neon1-app-core): the design and parts the site and the portals share.
- [neon1-harness](https://github.com/neon1llc/neon1-harness): test sign-ins and replays of made-up projects.
- [Architecture decisions](architecture-decisions.md): why it's built this way.
- [Privacy and data policy](../policies/privacy.md): what data is kept, and for how long.
