---
id: 1neon-guide-overview
title: "1NEON guide: overview, names, and addresses"
summary: "Find the 1NEON page or ID you need, and see how organizations and access levels fit together."
type: guide
status: adopted
updated: 2026-12-22
created: 2026-11-10
edition: "1.21"
consumers: [portal, ai]
audience: "People signed in to 1NEON, and Neo inside it"
pdf: false
order: 1
origin: "neon1-1NEON apps/web/src (routes, Shell, Help, Palette) and packages/domain"
---

# 1NEON guide: overview, names, and addresses

1NEON is neon1's client portal at neon1.tech/1NEON, where each client organization runs its projects with neon1. A project moves through four phases, N E O N:

- **Needs:** what's wanted, and the options.
- **Execute:** the work.
- **Observe:** results checked against the goals.
- **Normalize:** handover, training, and care.

## Who's who

```mermaid
%% alt: neon1 is the operator for client organizations. Members have one viewer, editor, or admin access level. In neon1's own organization, neon1 is also the client and its people may approve options and name decision makers.
flowchart TD
  operator["neon1 is the operator.<br/>It proposes options, does the work, and can<br/>enter every client organization.<br/>The role comes from sign-in configuration,<br/>never from portal data."]
  client["A client organization is one business<br/>or household neon1 works with.<br/>Its admins or neon1 invite its people."]
  own["neon1's own organization has the slug<br/>neon1 and the client ID N1-0001.<br/>There neon1 is also the client, so its<br/>people may approve options and name<br/>decision makers, which they can't do<br/>anywhere else."]
  member["A member is a person in an organization<br/>with one access level there: viewer,<br/>editor, or admin.<br/>One person can belong to several<br/>organizations at different levels."]
  operator --> client
  client --> member
  operator --> own
  own --> member
```

## IDs people see

| Looks like | What it is |
|---|---|
| `N1-0001`, `N1-0002` | A **client ID**, numbered in the order clients joined |
| `acme-dental` | An organization's **slug**, its handle in addresses (`/1NEON/o/acme-dental/...`) |
| `FLOW-1`, `CLD-2`, `SUP-1`, `PRJ-3` | A **project key**: a prefix from the project's type (`PRJ` Blank, `APP` Custom software, `FLOW` Workflow automation, `CLD` Cloud, DevOps, and AI, `MOD` Modernization, `NET` Networks, connected devices, and IoT, `SEC` Security readiness and awareness, `SUP` General tech support, or `FIX` Quick fix) and a number counted per organization and prefix, so `FLOW-1` in two organizations are two projects. Projects from earlier types, and a quick fix grown into a project, keep their key (`MIG`, `AI`, `HOME`, `FIX`) |
| `0039`, `0039-r2` | A **proposal number** and one of its **revisions**. Each project has one proposal, and each change is issued as the next revision |
| `0039-r2-B` | An **option ID**: the revision and the option's letter. A decision names the ID it approved |
| `INV-0039-01` | An **invoice number**: the proposal's number (or the project key) and the invoice's place in the project. Card statements show `NEON1* INV003901` |

Items are shown by title. Their IDs only appear in links (`#item-…`).

## The frame around every signed-in page

- **Menu** (top left, **Menu** at the bottom on phones) opens every page. Choosing **Mini** on the profile also keeps a slim column of icons.
- **Organization chooser** at the top of the menu switches organizations. neon1 also sees **All clients**: **Projects** (every client's, read only), **Clients**, and **Settings**.
- **Search** (the button, Ctrl K or ⌘K) finds pages, projects, work, people, and files, and starts common actions.
- **?** (top right) opens help for the page in view, with **Tour this page** (a spotlight tour, where the page has one) and **Full tour**.
- **The bell** glows when something new happened in the organization and lists what changed and who did it.
- **Neo** sits at the bottom right, the same everywhere. It answers about neon1 from neon1's public pages and links to them. It can't see your organization's work or change anything.
- **Neo's Project tab** is in the same window inside an organization that has it, and the one to ask while you work in 1NEON. It answers questions about that organization's projects, items, and pages, and how to do things in 1NEON from this guide and the FAQ. It leans on the project in view, and links to where it found each answer. It can't change anything. Neo and its Project tab are marked AI in the window, so the neon1 tab is the one a person answers. Each person can ask it 40 questions a day, paid from their AI credit.

Themes: Sentinel (**Providence** light, the default, and **Desert of the real** dark) and Matrix (**Awake** light and **Plugged** dark). The menu switches each way.

## Addresses

Signed-in pages live under `https://neon1.tech/1NEON/`. `{org}` is the organization's slug and `{KEY}` a project key.

| Page | Address |
|---|---|
| Sign-in | `/1NEON/` |
| Home | `/1NEON/o/{org}/workspace` |
| Projects (list, board, and timeline), New project | `/1NEON/o/{org}/projects`, `/1NEON/o/{org}/projects?view=board`, `/1NEON/o/{org}/projects/new` |
| A project, its Overview and other views | `/1NEON/o/{org}/projects/{KEY}`, `/overview`, `/page`, `/updates`, `/work`, `/plan` |
| A project's phase | `/1NEON/o/{org}/projects/{KEY}/needs`, `/execute`, `/observe`, or `/normalize` |
| Options, files asked for, invoices, one item | `.../{KEY}/needs#options`, `.../needs#files`, `.../execute#billing`, `.../{layer}#item-{itemId}` |
| Proposal, one invoice | `.../{KEY}/proposal`, `.../{KEY}/invoices/{invoiceId}` |
| Status report, closeout record | `.../{KEY}/status-report`, `.../{KEY}/closeout` |
| The service agreement, to sign | `/1NEON/o/{org}/agreement` |
| Projects in one phase | `/1NEON/o/{org}/projects?layer=needs` (also `execute`, `observe`, `normalize`) |
| People, Files, Settings | `/1NEON/o/{org}/people`, `/documents`, `/settings` |
| Home's charts | `/1NEON/o/{org}/workspace#insights` |
| Your profile | `/1NEON/me` (two-step verification at `/1NEON/me#security`) |
| Contact neon1 | `/1NEON/contact` |
| All clients (neon1 only) | `/1NEON/all/workflow` (Projects), `/1NEON/all/clients`, `/1NEON/all/settings` |
| FAQs, public | `/1NEON/faqs` |
| Guided walkthrough, public | `/1NEON/live` (whole story: `?play=full`. Short ones: `?play=free`, `invite`, `passkey`, `authenticator`, `texts`, `calendar`, `trin`. One chapter: `?play=signin`, `profile`, `team`, `start`, `needs`, `listen`, `propose`, `decide`, `pay`, `build`, `change`, `observe`, `handover`, `final`, `care`, client: `&scenario=harborline`, `quillwork`, or `fenwick`) |
| Sample project, public | `/1NEON/example` (`?scenario=harborline`, `quillwork`, or `fenwick`) |
| Interactive demo, public | `/1NEON/demo/` |
| Privacy, terms, cookies, service agreement | `/1NEON/privacy`, `/1NEON/terms`, `/1NEON/cookies`, `/1NEON/agreement` |

Older links that say `execution` or `next` still work.

## Spotlight anchors

Tours point at named spots, which exist only on the page listed and only while on screen.

- **Every page:** `nav-home`, `nav-projects`, `nav-files`, `nav-me`, `nav-contact` (menu entries, with the menu open or Mini on), `menu`, `search`, `help`.
- **Organization pages:** `notifications` (the bell).
- **Home:** `next-step-ask` (only when Next step shows), `needs-you`, `coming-up` (the calendar), `glance`, `weekly` (Finished per week), `get-to-know`, `get-started`, `activity`.
- **Projects:** `new-project`, `nav-board` (the Board switch), `project-list`, and in the Board view `board-column`, `board-card`. **All clients:** `board-column`, `board-card`.
- **One project:** `lenses`, `next-step`, `readiness` (Overview, until a decision), `layers` (the NEON path), and on Needs `proposal` (the proposal strip under Options).
- **New project:** `wizard`.
- **People:** `invite`, `people-list`. **Files:** `upload`.
- **Settings:** `stages`. **Profile:** `passkey`.
