---
id: 1neon-guide-pages
title: "1NEON guide: every page, what it shows, and who can do what"
summary: "Each signed-in 1NEON page: what it's for, what's on it, its states, and the actions on it with the access each one needs."
type: guide
status: adopted
updated: 2026-12-30
created: 2026-11-10
edition: "1.40"
consumers: [portal, ai]
audience: "People signed in to 1NEON, and Neo inside it"
pdf: false
order: 3
origin: "neon1-1NEON apps/web/src/pages and components/Help.tsx"
---

# 1NEON guide: every page, what it shows, and who can do what

Access levels build up. **Viewers** read, comment, add requests, report incidents, and approve when they're a project's decision maker or within an approval limit. **Editors** also add and change work. **Admins** also invite people, change access and settings, and delete files and others' comments, after a recent "confirm it's you". neon1 acts as an admin everywhere but never approves for a client.

## Home

`/1NEON/o/{org}/workspace`.

Home is a grid of cards. It starts with **Needs you**, **Coming up**, and **Project updates**, plus **Next step**, setup, and suggestions while they apply; the rest wait under View. **View** shows or hides each one, grouped as **To do**, **Movement**, **Visuals**, and **Shortcuts**, with each card's urgent, suggested, and to-know counts. Every organization offers the same cards; only setup and suggestion cards come and go. **Arrange** moves and resizes them, **Tidy up** repacks them, and the layout follows the person to any device.

- **Visuals** holds the charts, each off until turned on in View: **Projects at a glance**, **Projects by phase**, **Numbers**, **Finished per week** (eight weeks), **Project health**, and **Delivery** (open and overdue work, the on-time rate, days to a decision, and measures at target). Hovering a number says how it's counted. The old Insights address, `/1NEON/o/{org}/insights`, opens Home at these charts. View also offers **Overdue and blocked**, **Away this week**, **Activity log**, and **Quick links**.

- **Needs you** lists what's waiting on you, most pressing first, each with its action: **See and pay** (an invoice due, overdue, or whose bank payment failed, but not one clearing, for the one person asked to pay it), **Compare options**, **Review and approve** (a change or purchase waiting on the decision maker), **Review and accept**, **Review it** (work handed over with no steps to sign for, until its review date), **Upload file**, or **Open**. neon1 sees invoice drafts with **Check it**. Empty, it says "You're all caught up".
- **Coming up** is the calendar. It shows a month at a time: work due, targets, invoices someone else is asked to pay, and the organization's events. Choose a day to see it. Times are in the organization's time zone, which shows beside each one. **Add to calendar** beside a date makes a calendar file with that one date for your own calendar; the file is a copy and doesn't follow later changes. **Subscribe** gives a client's own people a private address that a calendar app reads their dates from and keeps current: titles and dates only, shown once, made after a second step, and ended by **Turn off**, **Replace**, or signing out everywhere. Editors add leave, closures, meetings, or care plan dates. Under it are **Past**, **Overdue**, **Upcoming**, and **Repeated**.
- **Get started** is a setup checklist that disappears once done: the tour, a first project (editors), inviting the team, and a second step for admin actions (admins).
- **Your account**, in a free account only, shows the date it's deleted if nothing changes, with **Keep it 30 more days** (once) and **Download a copy**.
- **Get to know 1NEON**, on in a free account and under View for clients, has **Message neon1**, **A sample project**, **From sign-up to client** (**The guided walkthrough** for clients), **Try the demo**, **FAQs**, and, in a free account, **How accounts work**. View hides it, and the profile's Tutorial setting brings it back.
- **Next step**, for editors and admins (not neon1's own people), is where a project goes from outlined to its first read. A free account always sees it. A client organization sees it while a project is waiting for a first read, or a request for one is saved.
  - With no projects, it says to outline one (up to three) with **Start a project**.
  - A free account lists each project with a six-segment meter of outline sections written, a tip for what's missing, and **Continue**. A fully outlined project says "Fully outlined" with **Review**. A client organization sees only what was sent and when.
  - Under the list, a required note of at least 20 characters and a checkbox for each project, up to three. **Request a first read** opens a last look at the projects, the note, and what each could still say. **Submit request** (or **Submit request anyway**) locks the box. **Keep editing** goes back.
  - A saved request goes to neon1 30 minutes after its last change, and never within an hour of the previous email. Until then **Edit** unlocks it and **Withdraw** stops it. After it goes, the card says "Sent" with the date, and an edit sends neon1 "First read request updated". The reply comes by email.
  - In a free account, **message neon1**, **book a 30-minute call**, or **ask for an email** (a call request with an optional note, once a week). A client organization sees **Message neon1** or **contact neon1**. Neither the call nor the first read needs the other first.

How the first read and outline work is in [how 1NEON accounts work](../guides/free-accounts.md#what-to-write).

## Projects, the board, and phases

| Page | Address | What it shows |
|---|---|---|
| Projects | `/1NEON/o/{org}/projects` | A **List** (lane, health, Waiting on, Owner, and target date, filtered by phase or health in the address, sorted by phase, worst first, target date, recent changes, or name), a **Board** (every project as a card under its phase with **Phases**, or in its lane with **Lanes**, with "Done when", the count, and any limit; the old `/workflow` address opens it), or a **Timeline** (each project from start to target). Editors can **Archive…** a project before its work starts or after it closes, and restore it from **Archived**. neon1 archives one that's under way. **New project** (editors and admins) |
| New project | `/1NEON/o/{org}/projects/new` | A name, a short summary, and three menus: type, workflow (its lanes under the four phases), and target date |
| One phase | `/1NEON/o/{org}/projects?layer={needs\|execute\|observe\|normalize}` | Projects filtered to one phase. The old `/layer/{name}` addresses open it |
| All clients: Projects | `/1NEON/all/workflow` | neon1 only. Every client's projects, read only: a **List** under each client, worst first, with Waiting on (neon1 or Client), or in one **Needs attention** list across clients, longest past target first, or a **Board** by **Phases** or neon1's **Lanes**. **Show test** adds test organizations |

## One project

`/1NEON/o/{org}/projects/{KEY}`, seen through six views: **Overview** (summary, status, people, measures, files), **Page** (one shared page), **Updates** (messages, status updates, comments, and changes in one stream), **Work** (the project's work as a list, board, spreadsheet, calendar, or timeline; the old `/board` and `/timeline` open it), **Plan** (deliverables and parts, with progress), and **NEON**, the four phases as tabs (`/needs`, `/execute`, `/observe`, `/normalize`), opening on the phase of the project's current lane. A project opens on the view its person last used, else the one set when it was made, else Overview. The header shows the key, name, health, the view switch, and the NEON path with the lane and how long it's been there. **Next step** shows on Overview and in NEON. Until a decision is made, the Overview shows **Ready for Execute** (see the projects guide). Status updates, with the project's health, are posted in Updates. Files asked for show under Needs with **Upload**, and measures take dated readings. Once an option is approved, **Kickoff** lists what's still to settle. **Status report** and, after handover or ending, **Closeout record** are pages of their own.

| Action | Who |
|---|---|
| Read, comment on items, add a request | Everyone in the organization |
| Add, edit, tick off, or delete other items. Edit name, summary, outcome, target date. Set health, post a status update, move a project to another lane (neon1 reopens a closed one it worked on), archive. Change people (not who approves) | Editors and admins |
| Name or change the decision maker, or mark a sponsor, stakeholder, or tech contact as an approver | Client admins, after confirming it's them (in N1-0001 also neon1) |
| Approve an option, with a typed signature, ask neon1 to refresh a revision past its price check, initial a purchase neon1 buys, check and accept a handover step | The named decision maker or any approver, or with nobody named, a client admin. A sponsor, stakeholder, or tech contact can also approve a change or purchase up to their limit, unless they set its amount. Approving only from an issued revision, within its price check, once the service agreement is signed |
| Add, share, or withdraw options, issue the proposal or its next revision. Draft, delete a draft, issue, void, or credit an invoice, record a check, Zelle, or wire payment | neon1 only |
| Add a purchase, attach a receipt, mark it bought, installed, or returned | Editors and admins (neon1 marks its own purchases bought only after initials from the decision maker, or someone whose limit covers it) |
| Read issued invoices, pay one online | Everyone in the client organization |

## The proposal, an invoice, and the agreement

- **The proposal** (`/1NEON/o/{org}/projects/{KEY}/proposal`) is on neon1's letterhead for everyone in the organization: the latest revision (or the draft before the first), earlier ones marked replaced, and any signed approval. **Print or PDF** and **Download Word** keep a copy.
- **An invoice** (`/1NEON/o/{org}/projects/{KEY}/invoices/{id}`) is on neon1's letterhead, ready to print or save as a PDF. **Back to invoices** returns to the project. **Dispute part of this invoice** flags a line.
- **The service agreement** (`/1NEON/o/{org}/agreement` signed in, `/1NEON/agreement` public) shows its edition and **Signatures**: who signed which edition and when. A client admin signs it once, choosing about anonymous case studies and neon1's client list, and can change either later on the same page.

## All clients: Clients and Settings

- **Clients** (`/1NEON/all/clients`, neon1 only): every organization with alerts counting projects behind (off track or past target), at risk, and asking neon1, people, access, age, and last activity. Filter by kind, access, or tag, or search inside them all. Tick several to tag, suspend, turn off, or open them, optionally until a date. A row opens to its dates and people. **New organization** is here. Potentials' old address opens it filtered to Free. A row's menu also promotes a free account, keeps it, makes a client potential again, or resets or deletes an organization. Reset and Delete archive first, and **Archived** restores.
- **Suspended** is read only; **Off** can't be opened. Either fits an organization or one person. While suspended or paused, a client can still pay, choose **Pay another way**, dispute an invoice, or remove the saved card. No automatic charge is made while an organization is off or 1NEON is paused. A charge whose day passed then waits for neon1, which sets a new day with notice.
- **Settings** (`/1NEON/all/settings`): **Pause 1NEON** (read only for all but neon1, with a notice on sign-in and the site), **Free sign-up**, and **Timers**.

## People, files, and settings

- **People** (`/1NEON/o/{org}/people`) shows who's in the organization, with title, access, and when they were last seen or how their invitation is doing. Admins **Invite people** (up to 50 emails at once, with an access level and optional names and titles), see whether each invitation went out (queued, sent, or failed), **Resend** (rate limited), change access, or **Deactivate** someone until reactivated. neon1's row shows **super**. Once every project is closed or archived, an admin can **Remove neon1's access** and give it back.
- **Files** (`/1NEON/o/{org}/documents`) lists every file, with uploads counted apart from invoices and proposals. Anyone, viewers too, can **Upload** at Organization level, under a project, or in one of its phases, up to 100 MB each (a free account holds 10 files, 25 MB each and 50 MB in all). **Move** refiles one. Issued invoices, unpaid first, and issued proposals come first, in their own groups. The filter reads **All**, **Organization**, **Projects**, then the four phases. Files move through **Receiving**, **Checking** (virus and size), **Ready**, **Rejected** (a threat found), or **Failed**. PDFs, pictures, and text open in a tab, and others download. Uploaders and admins can delete.
- **Settings** (`/1NEON/o/{org}/settings`) has **Where**: the organization's website, LinkedIn company page, and where it's based, checked as on sign-up. Any admin can **Change** it without confirming. It's optional. It also shows the agreement's signer and edition (or "not signed yet") with **Read and sign**, the case study and client list choices, **Download everything** under Your data, **Report a bug**, and **Workflows and blueprints**: Core, Established, Full, and Quick list, read-only, to duplicate into a workflow of your own (each lane's name, phase, "Done when", optional limit, and order), the default workflow and one per project type, and a blueprint per project type. **Save workflows** saves all (admins, after confirming it's them).
- **Your profile** (`/1NEON/me`) has name, title, LinkedIn, your business on LinkedIn, website, phone (only you see it), time zone, motion, menu (Default or Mini), **AI credit** at `#credits` (what is left, adding more by bank or card with the fee shown before you pay, and **History** with a running balance), and **Notifications** by group (email, text, or neither). Most changes save by themselves. Also here: texts, **Two-step verification** at `#security`, **Replay the tour**, and under **Account**, **Your data** (download your own), **Delete your account** (asks neon1), and **Sign out** (also at the top of the open menu, in two taps). Two-step changes and signing out take effect at once.
- **Contact** (`/1NEON/contact`), in the menu for every account, has **Chat**, email hello@neon1.tech, call or text (424) 32-neon1, **Write it out**, a 30-minute call, and neon1's hours. Anything about a project is best written in that project.

## Public pages

The sign-in screen (`/1NEON/`), FAQs, service agreement, sample project, guided walkthrough, interactive demo, and policies are open without signing in. Neo on the sign-in screen is the same public Neo, which only knows neon1's public pages.
