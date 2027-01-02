# neon1-corpus

neon1's public information, written once in Markdown. The website, Neo (the chat on neon1.tech), the Knowledge Center with its PDF downloads, and the help and policies in 1NEON and bright all come from here, so one change reaches all of them.

From [neon1](https://neon1.tech). *1 is glad to be of service.*

## What's here

| Folder | What it holds |
|---|---|
| [`corpus/company/`](corpus/company) | Who neon1 is, the names, how it's built (diagrams), the state record |
| [`corpus/engagement/`](corpus/engagement) | Working with neon1: the services, ways to engage, pricing, how a project runs, contact, the agreement |
| [`corpus/faq/`](corpus/faq) | Working with neon1, and help for 1NEON and bright |
| [`corpus/case-studies/`](corpus/case-studies) | Past projects, each told as Needs, Execute, Observe, Normalize |
| [`corpus/products/`](corpus/products) | 1NEON, bright, AWS CLIP, Ready, Secure, Go, and the education guides |
| [`corpus/standards/`](corpus/standards) | How neon1 works: operating principles, discovery and delivery, security, AI quality, technology decisions, reliability, measurement, writing and client trust |
| [`corpus/guides/`](corpus/guides) | How-tos and typical engagements, for owners, teams, and families |
| [`corpus/landscape/`](corpus/landscape) | The ways to get technology work done, and an open-source shortlist |
| [`corpus/templates/`](corpus/templates) | Blank proposal, decision review (with the tool decision), care plan, business associate agreement and its request questionnaire |
| [`corpus/forms/`](corpus/forms) | Blank intake, discovery, change request, handover, service profile, incident, metric and publication records |
| [`corpus/examples/`](corpus/examples) | Templates and forms filled in for a fictional client |
| [`corpus/policies/`](corpus/policies) | Privacy policy, terms of use, cookie notice, accessibility statement, security disclosure, how neon1 uses AI |
| [`corpus/neo/`](corpus/neo) | Neo, the chat: its character and directives (`chat.md`) |
| [`corpus/1neon/`](corpus/1neon) | The 1NEON guide: every page, state, ID, and action in the portal, for Neo inside 1NEON (the `portal` bundle) |
| [`corpus/blog/`](corpus/blog) | Posts for [neon1.tech/blog](https://neon1.tech/blog/) (the `blog` bundle): plain answers for small offices, families, and anyone hiring or building technology. Unpublished posts stay drafts |

Everything here is public. Nothing private belongs here, even as a draft.

## How a document looks

```yaml
---
id: services
title: Services
summary: "What neon1 does, and how to start."
type: page            # page, standard, guide, policy, template, form, example, faq, case-study, comparison, directive or post
status: adopted       # draft, adopted or retired. Only adopted documents are exported
updated: 2026-11-09   # when it last changed in substance
created: 2025-09-07   # when the content was first published, from its real source
edition: "1.0"       # X.Y, no v: minor for corrections, major when a promise or rule changes
consumers: [site, chat, knowledge, ai]   # also portal (Neo inside 1NEON) and blog (neon1.tech/blog)
pdf: true             # offered as a PDF download in the knowledge area
origin: "neon1-site src/app/public/index.html#services"
---
```

The full rules are in [`schema/doc.schema.json`](schema/doc.schema.json), whose `x-types` part adds rules per type. A case study keeps its card facts in front matter (`key`, `order`, `stat_key`, `stat`, and one `short_` line for each stage), and may add a drawn figure (`figure_label` and `figure`, two rows written `value | part | part`: before, then after), may name the service it shows (`service`, a service page's `card_key`) and must have the sections Needs, Execute, Observe, and Normalize, in that order. The body is free Markdown inside those sections. Templates and forms mark lines to write on with four or more underscores (`____`) and choices with task items (`- [ ] Option`). An `example` names the blank it fills in (`example_of`) and says whether it's `fictional`. A quote that starts with `[!note]`, `[!tip]`, `[!warning]` or `[!example]` becomes a callout box. Each folder is a shelf in the Knowledge Center, labeled in `tools/corpus.mjs`. A `post` is a blog post: it names its `topic` (what a reader comes for: `office`, `hiring`, `ai`, `community`, `learning`, `earth` or `websites`) and `audience`, its `created` date is the day it was first written, `public_on` is the day it went public (added in the release that publishes it), `covers` names the period of any past work it comes from, `byline` names whose opinion it is, `about_on` is the day it's about and `about` names what happened then (the blog is ordered by that day, one post to a day, and each post still says when it was written), and it ends with Sources. A `guide`, `comparison`, or `case-study` that gives a person's views or experience carries `byline` too, and only a document with a byline may say "I". neon1 speaks for what it owns, such as policies, agreements, services, and products. Any document can carry `short`, the short version: one to three sentences, 60 words at most, on what the reader should do or know, written as a block list (one `  - "..."` line each) and shown in a box between the page's facts and its text. A `directive` says how a consumer behaves rather than what it says about neon1, such as Neo's voice and rules, so consumers keep it apart from the facts they answer from.

### Its place in the Knowledge Center

A folder sets a document's address, and `SHELVES` in [`tools/corpus.mjs`](tools/corpus.mjs) sets the shelf it shows on, by what a reader came to do. A document can change shelves and keep its address. Add a new Knowledge Center document to a shelf; the lint fails when one is missing, is on two, or when a shelf holds only one.

## Tools

Node 24, no dependencies.

```
node tools/lint.mjs                     # front matter, per-type rules, links, business facts, and anything that looks private
node tools/facts.mjs <file>             # the same business facts over another repo's copy (site, 1NEON help)
node tools/export.mjs --target site     # writes dist/site/. Also chat, knowledge, ai, portal or blog
node tools/diagrams.mjs check           # every diagram is drawn and has alt text
node tools/drift.mjs --root <dir>       # sentences in the other repos, checked out side by side in <dir>, that copy the corpus by hand
node tools/sources.mjs                  # pages about how neon1 is built whose files have changed; after checking one, sources.mjs accept <page>
node --test tools/*.test.mjs            # the tools' own tests
```

### Diagrams

A diagram is a ```` ```mermaid ```` block in a document, so GitHub shows it too. Its first line is `%% alt: ...`, describing it for anyone who can't see it. The drawings are committed in [`diagrams/`](diagrams), named by a hash of their source, so exporting needs no dependencies. Exports copy the drawings their documents use into `<bundle>/diagrams/`, and the Knowledge Center shows each as an image. After adding or editing a diagram, draw it (this step needs Playwright and Mermaid):

```
npm i --prefix tools/.diagram-deps mermaid@11 playwright
node tools/diagrams.mjs draw            # draws new or changed diagrams and removes unused ones
```

## Reading the corpus from another repo

Consumers never parse Markdown. The export does it once and writes each document twice, flat and named by `id`:

| File | What's in it | Who it suits |
|---|---|---|
| `<id>.md` | The whole document as Markdown, with its card facts written out | Reading whole, such as Neo's prompt or AI context |
| `<id>.json` | `id`, `type`, `title`, `summary`, `source`, all front matter as `data`, the body as `html`, and `sections`: one entry per H2 with `key`, `heading`, `headingHtml` and `html` (text before the first H2 has the key `lead`) | Pages that place parts of a document, such as a case study card |
| `manifest.json` | Every document in export order with its `type`, both file names, sha256 and length, and a `digest` of the whole bundle | Picking documents, and telling when anything changed |
| `bundle.json` | The manifest with every document's Markdown inline, one file for the whole set. Each tagged release attaches it as `<target>.bundle.json` | Taking everything in one download, such as Neo's refresh |

To use it, pin a tag and export at build time:

```
git clone --quiet --depth 1 --branch v0.2.0 https://github.com/neon1llc/neon1-corpus .corpus
node .corpus/tools/export.mjs --target site
```

Then read only what you need. One document is one small JSON file, and a set such as the case studies is a filter on `manifest.json` by `type`.

## As context for AI tools

The corpus is, with some levity, neon1's context window: everything neon1 has written down about itself, in a form people and AI tools read equally well. The `ai` bundle holds every adopted document. For development work, the standards alone are enough:

```
node tools/export.mjs --target ai --sections standards
```

That's about 80,000 characters, roughly 20,000 tokens. The export already drops front matter, and narrowing by folder saves more. Each release also attaches `standards.bundle.json`.

## Contributing

Branch and commit rules follow neon1's [version control standard](corpus/standards/version-control.md), with this repository's additions in [VCS-ETIQUETTE.md](VCS-ETIQUETTE.md). Versions follow the [versioning standard](corpus/standards/versioning.md).

## License

| What | License | What it means |
|---|---|---|
| Documents (everything in `corpus/`) | [CC BY-ND 4.0](LICENSE) | Copy and share them word for word, even commercially, with the credit *"© neon1 LLC (neon1.tech)"*. Don't share altered versions. |
| Blank templates and forms ([`corpus/templates/`](corpus/templates) and [`corpus/forms/`](corpus/forms)) | [CC BY-ND 4.0](LICENSE), plus this permission | *"You may fill in, adapt, and share completed copies of this template for your own work, with or without credit. Please don't republish the blank template as your own."* Templates that look like legal documents remain examples, not legal advice. |
| Tools (`tools/`, `schema/`) | [FSL-1.1-ALv2](LICENSE-CODE) | Read, run and change them for anything except a competing product or service. Each release becomes Apache-2.0 two years after it's published. |
| neon1's names, logos, and brand marks | Reserved | See [TRADEMARK.md](https://github.com/neon1llc/.github/blob/main/TRADEMARK.md). |

neon1-corpus is © 2026 neon1 LLC. Keep the [NOTICE](NOTICE) file with every copy.
