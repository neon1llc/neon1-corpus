---
id: company-architecture
title: How neon1 is built
summary: "Where neon1's site, portal, and assistant run, and how changes reach them."
short:
  - "The site, 1NEON, and Neo run on AWS."
  - "Public words are written once, in neon1-corpus, and shared from there."
  - "Changes are tried on dev before they reach the live site."
type: page
consumers: [site, knowledge, ai]
pdf: false
origin: "neon1-aws-core, neon1-site, neon1-1NEON, neon1-chat, and neon1-corpus"
status: adopted
updated: 2026-12-28
created: 2026-11-11
edition: "1.21"
repo_rows:
  - "tools | 3 | refmark | refmark | MIT | Flags changed sources your documents cite, for review."
  - "site | 1 | neon1-aws-core | neon1-aws-core | FSL-1.1 code, CC BY-ND 4.0 text | Terraform for neon1.tech on AWS."
  - "site | 2 | neon1-site | neon1-site | FSL-1.1 code, CC BY-ND 4.0 text | The neon1.tech website, its Knowledge Center, and its blog."
  - "site | 3 | neon1-corpus | neon1-corpus | FSL-1.1 code, CC BY-ND 4.0 text | neon1's public writing, in Markdown, shared by the site, 1NEON, and Neo."
  - "site | 4 | neon1-chat | neon1-chat | FSL-1.1 code, CC BY-ND 4.0 text | Neo, the site's assistant, answering from neon1's public pages."
---

# How neon1 is built

neon1 runs on AWS and scales with use. Everything is defined in code in public [GitHub](https://github.com/neon1llc) repositories.

## Overview

### The whole picture

One CloudFront distribution serves neon1.tech and routes each address to the website, the 1NEON portal and its API, or Neo's API. Buckets are private, and every visit uses HTTPS with strict security headers.

```mermaid
%% alt: Overview diagram of AWS us-east-1. A visitor's browser looks up neon1.tech in Route 53 and reaches one CloudFront distribution, secured by an ACM certificate. CloudFront Functions route each request, reading the live site release from a key value store. CloudFront sends each address to its owner: the website's private S3 bucket, the 1NEON portal, or Neo, the chat.
flowchart TB
  visitor(["Visitor's browser"]):::person --> dns["Route 53<br/>neon1.tech DNS"]:::network
  kvs["Key value store<br/>live site release"]:::storage -.->|read by| fn
  dns --> cf["CloudFront<br/>neon1.tech"]:::network
  acm["ACM certificate<br/>HTTPS"]:::security -.- cf
  fn["CloudFront Functions<br/>routers"]:::compute -.- cf
  cf -->|"/ and files"| site[("Website<br/>S3 site bucket")]:::storage
  cf -->|"/1NEON"| portal["1NEON portal<br/>app, API, sign-in"]:::compute
  cf -->|"/chat/api"| neo["Neo, the chat<br/>API, Lambda, Bedrock"]:::ai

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
- **1NEON.** A single-page app with its own API. Sign-in is an emailed code or a passkey through Cognito, with no passwords. Files go from the browser to a private bucket and are scanned for malware. Invoices are paid on Stripe's checkout page, so card and bank details never reach neon1.
- **Neo.** A function that answers from neon1's public documents with a model on Amazon Bedrock.
- **Watching it.** Alarms and monthly budgets flag anything that fails or costs more than expected.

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
%% alt: Diagram of what 1NEON connects to. The 1NEON API reads Stripe keys from SSM Parameter Store, opens a checkout with Stripe, sends email through SES, and sends texts through End User Messaging. The browser signs in with Cognito directly, uploads files straight to the S3 documents bucket with a presigned link, where each one is scanned for malware, and pays invoices on Stripe Checkout, which calls the API's webhook at /1NEON/api/billing/stripe through CloudFront.
flowchart LR
  browser(["Browser"]):::person -.->|sign in| cognito["Cognito<br/>auth.neon1.tech"]:::security
  browser -.->|upload| docs[("S3 documents<br/>malware-scanned")]:::storage
  browser -.->|pay| stripe["Stripe Checkout"]:::external
  stripe -.->|webhook| cf["CloudFront<br/>to the API"]:::network
  api["1NEON API, Lambda<br/>and its outbox"]:::compute -->|checkout| stripe
  api -.->|keys| ssm["SSM Parameter Store<br/>Stripe keys"]:::security
  api --> ses["SES<br/>email"]:::comms
  api --> sms["End User Messaging<br/>texts"]:::comms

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
  N->>N: check header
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

The email-code sign-in. A passkey replaces the code with the device's own check, and an authenticator app adds a 6-digit second step.

```mermaid
%% alt: Sequence diagram of 1NEON sign-in. The person enters their email in the 1NEON app. The app asks Cognito to start a sign-in. Cognito emails a branded message with an 8-digit code through SES. The person reads the code and enters it. Cognito checks the code and returns tokens. The app calls the 1NEON API through CloudFront with the token, and the API verifies it and returns the person's Home page data from DynamoDB.
sequenceDiagram
  autonumber
  actor P as Person
  participant A as 1NEON app
  participant G as Cognito
  participant E as SES
  participant X as 1NEON API
  participant D as DynamoDB
  P->>A: email, then Continue
  A->>G: start sign-in
  G->>E: email the code
  E-->>P: "Your 1NEON sign-in code", 8 digits
  P->>A: paste the code, Enter
  A->>G: answer with the code
  G-->>A: tokens
  A->>X: GET Home, with the token
  X->>X: verify token
  X->>D: read Home records
  D-->>X: records
  X-->>A: Home
  A-->>P: signed in
```

### Paying an invoice

Card and bank details go only to Stripe. 1NEON learns of a payment only from Stripe's signed webhook and records each payment once.

```mermaid
%% alt: Sequence diagram of paying an invoice. The client chooses Pay on an issued invoice in the 1NEON app. The app asks the 1NEON API for a checkout. The API reads the restricted Stripe key from SSM Parameter Store, works out what is still owed from DynamoDB, and asks Stripe for a Checkout session for that amount, offering bank transfer first and card. The browser goes to Stripe Checkout, where the client pays. Stripe sends a signed webhook to /1NEON/api/billing/stripe. The API checks the signature with the webhook secret, refuses anything older than five minutes, and records the payment once in DynamoDB, marking the invoice paid when nothing is left. It writes a locked copy to the records bucket and notifies the organization. A bank payment completes days later as its own event, handled the same way.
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
  X->>X: check signature, age
  X->>D: record payment once, mark paid if nothing is left
  X->>R: write-protected copy
  X-->>C: bell and email to the organization
  Note over S,X: A bank (ACH) payment clears days later and arrives as its own signed event
```

## How changes reach people

### One source for every word

The website, the Knowledge Center, 1NEON's guide, and Neo all read from neon1-corpus, a repository of Markdown documents. Each tagged release publishes a bundle for each reader, so one correction reaches all of them.

```mermaid
%% alt: Flowchart of the corpus. Markdown documents in neon1-corpus are checked by a linter for front matter, links, and anything private. A tagged release exports a bundle for each reader. The site bundle feeds the case studies and questions on neon1.tech. The knowledge bundle feeds the Knowledge Center and its PDFs. The chat bundle feeds Neo, refreshed weekly. The portal bundle feeds the 1NEON guide that Neo searches inside 1NEON.
flowchart TB
  md["neon1-corpus<br/>Markdown documents"]:::source --> lint["Lint checks<br/>front matter, links,<br/>nothing private"]:::check
  lint --> tag["Tagged release<br/>vX.Y.Z"]:::step
  tag -->|site bundle| site["neon1.tech<br/>case studies,<br/>questions"]:::reader
  tag -->|knowledge bundle| kc["Knowledge Center<br/>pages and PDFs"]:::reader
  tag -->|chat bundle| neo["Neo<br/>refreshed weekly"]:::reader
  tag -->|portal bundle| guide["1NEON guide<br/>for Neo<br/>in the portal"]:::reader

  classDef source fill:#e8f5ea,stroke:#3b8f4a,color:#123d1b
  classDef check fill:#fff8e6,stroke:#d9b44a,color:#3d2f05
  classDef step fill:#efe9fb,stroke:#7a4fd0,color:#2b1a52
  classDef reader fill:#fff1e3,stroke:#e07b14,color:#4a2700
```

### Trying a change on dev first

Pushing any branch puts it on dev.neon1.tech, a private copy of the site and 1NEON.

```mermaid
%% alt: Flowchart of the dev to production workflow. A push to any feature branch builds a private preview of that branch on dev.neon1.tech in about 30 seconds. The dev branch, which follows main, is the dev release at dev.neon1.tech. When a batch looks right and has been reviewed, the work is merged to main. Main runs the full checks, deploys to neon1.tech, and tags vX.Y.Z. After every push to main, main is merged back into the dev branch, so dev always starts from what is live.
flowchart TD
  branch["Push a feature branch"]:::step --> preview["Private preview<br/>dev.neon1.tech, about 30 seconds"]:::dev
  dev["dev branch<br/>follows main"]:::step --> devrel["Dev release<br/>dev.neon1.tech"]:::dev
  preview --> look{"Looks right?"}:::decision
  devrel --> look
  look -->|not yet| branch
  look -->|"reviewed"| main["Merge to main"]:::step
  main --> prod["Full checks, deploy to neon1.tech,<br/>tag vX.Y.Z"]:::prod
  prod -->|"main merged back into dev"| dev

  classDef step fill:#e8f5ea,stroke:#3b8f4a,color:#123d1b
  classDef dev fill:#efe9fb,stroke:#7a4fd0,color:#2b1a52
  classDef decision fill:#fff8e6,stroke:#d9b44a,color:#3d2f05
  classDef prod fill:#fff1e3,stroke:#e07b14,color:#4a2700
```

### How a change ships

A change starts on its own branch, where checks run on every push. Website and 1NEON changes can be seen on dev. Each batch is reviewed, and it goes to production once it passes. It merges to main and the pipeline checks it, deploys, confirms the live version, and tags the release. GitHub Actions signs in to AWS with short-lived OpenID Connect credentials, and each role trusts only its own repository, so no repository holds AWS keys.

```mermaid
%% alt: Flowchart of how any change ships. A change is pushed to a work branch, and checks run on every push. The website and 1NEON can show the branch on dev.neon1.tech. If it isn't ready yet, the work continues on the branch. Once the batch is reviewed, the branch merges to main. Main runs its checks: secret scans, tests, browser and walkthrough checks, and Terraform checks. If any fail, nothing deploys. If they pass, the pipeline gets a short-lived AWS role through OpenID Connect, deploys, and confirms the live version. Once it's confirmed, the release is tagged vX.Y.Z from the changelog. After that, main is merged back into dev.
flowchart TD
  push["Push a work branch"]:::step --> ci["Checks on every push"]:::check
  ci --> devsee["Seen on dev.neon1.tech<br/>website and 1NEON"]:::dev
  devsee --> ready{"Ready to release?"}:::decision
  ready -->|not yet| push
  ready -->|"reviewed"| main["Merge to main"]:::step
  main --> gates{"Checks:<br/>secrets, tests, browser,<br/>walkthroughs, Terraform"}:::decision
  gates -->|any fail| stop["Nothing deploys"]:::stop
  gates -->|all pass| oidc["Short-lived AWS role<br/>through OpenID Connect"]:::security
  oidc --> deploy["Deploy"]:::prod
  deploy --> verify{"Live version<br/>confirmed?"}:::decision
  verify -->|yes| tag["Tag vX.Y.Z<br/>from the changelog"]:::step
  verify -->|no| back["Roll back by hand"]:::stop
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
- [Architecture decisions](architecture-decisions.md): why it's built this way.
- [Privacy and data policy](../policies/privacy.md): what data is kept, and for how long.
