---
id: 1neon-guide-pages
title: "1NEON guide: every page, what it shows, and who can do what"
summary: "Each signed-in 1NEON page: what it's for, what's on it, its states, and the actions on it with the access each one needs."
type: guide
status: adopted
updated: 2026-12-18
created: 2026-11-10
edition: "1.25"
consumers: [portal, ai]
audience: "People signed in to 1NEON, and Neo inside it"
pdf: false
order: 3
origin: "neon1-1NEON apps/web/src/pages and components/Help.tsx"
---

# 1NEON guide: every page, what it shows, and who can do what

Access levels build up. **Viewers** read, comment, add requests, and approve when they're a project's decision maker. **Editors** also add and change work. **Admins** also invite people, change access and settings, and delete projects, files, and others' comments, after a recent "confirm it's you". neon1 acts as an admin everywhere but never approves for a client.

## Home

`/1NEON/o/{org}/workspace`.

Home is a grid of cards. It starts with **Needs you**, **Coming up**, and **Project updates**, plus **Next step**, setup, and suggestions while they apply; the rest wait under View. **View** shows or hides each one, grouped as **To do**, **Movement**, **Visuals**, and **Shortcuts**, with each card's urgent, suggested, and to-know counts. Every organization offers the same cards; only setup and suggestion cards come and go. **Arrange** moves and resizes them, **Tidy up** repacks them, and the layout follows the person to any device.

- **Visuals** holds the charts: **Projects at a glance**, **Projects by phase**, **Numbers**, **Finished per week** (eight weeks), and, once turned on in View, **Project health** and **Delivery** (open and overdue work, the on-time rate, days to a decision, measures at target). Hovering a number says how it's counted. The old Insights address, `/1NEON/o/{org}/insights`, opens Home at these charts.

- **Needs you** lists what's waiting on you, most pressing first, each with its action: **See and pay** (an invoice due, overdue, or whose bank payment failed, but not one clearing), **Compare options**, **Review and approve** (a change or purchase waiting on the decision maker), **Review and accept**, **Upload file**, or **Open**. neon1 sees invoice drafts with **Check it**. Empty, it says "You're all caught up".
- **Coming up** is the calendar. It shows a month at a time: work due, targets, and the organization's events. Choose a day to see it. Times are in the organization's time zone, which shows beside each one. Editors add leave, closures, meetings, or care plan dates. Under it are **Past**, **Overdue**, **Upcoming**, and **Repeated**.
- **Get started** is a setup checklist that disappears once done: the tour, a first project (editors), inviting the team, and a second step for admin actions (admins).
- **Your account**, in a free account only, shows the date it's deleted if nothing changes, with **Keep it 30 more days** (once) and **Download a copy**.
- **Get to know 1NEON**, in the side column for everyone but neon1's own people, links to **A sample project**, **From sign-up to client** (**The guided walkthrough** for neon1's own clients), **Try the demo**, **FAQs**, and, in a free account, **How accounts work**. **Hide** puts it away, and the profile's Tutorial setting brings it back.
- **Next step**, above Needs you for editors and admins (not neon1's own people), is where a project goes from outlined to assessed. A free account always sees it. A client organization sees it while a project is waiting for an assessment, or a request for one is saved.
  - With no projects, it says to outline one (up to three) with **Start a project**.
  - A free account lists each project with a six-segment meter of outline sections written, a tip for what's missing, and **Continue**. A fully outlined project says "Fully outlined" with **Review**. A client organization sees only what was sent and when.
  - Under the list, a required note of at least 20 characters and a checkbox for each project, up to three. **Request assessment** opens a last look at the projects, the note, and what each could still say. **Submit request** (or **Submit request anyway**) locks the box. **Keep editing** goes back.
  - A saved request goes to neon1 30 minutes after its last change, and never within an hour of the previous email. Until then **Edit** unlocks it and **Withdraw** stops it. After it goes, the card says "Sent" with the date, and an edit sends neon1 "Assessment request updated". The reply comes by email.
  - In a free account, **Book a 30-minute call** opens the booking page, or **ask me to email you** sends a call request with an optional note, once a week. A client organization sees **Contact neon1**. Neither the call nor the assessment needs the other first.

How the assessment and outline work is in [how 1NEON accounts work](../guides/free-accounts.md#what-to-write).

## Projects, the board, and phases

| Page | Address | What it shows |
|---|---|---|
| Projects | `/1NEON/o/{org}/projects` | A **List** (lane, health, Waiting on, Owner, and target date, filtered by phase or health in the address, sorted by phase, worst first, target date, recent changes, or name), a **Board** (every project as a card under its phase with **Phases**, or in its lane with **Lanes**, with "Done when", the count, and any limit; the old `/workflow` address opens it), or a **Timeline** (each project from start to target). **New project** (editors and admins) |
| New project | `/1NEON/o/{org}/projects/new` | A name, a short summary, and three menus: type, workflow (its lanes under the four phases), and target date |
| One phase | `/1NEON/o/{org}/projects?layer={needs\|execute\|observe\|normalize}` | Projects filtered to one phase. The old `/layer/{name}` addresses open it |
| All clients: Projects | `/1NEON/all/workflow` | neon1 only. Every client's projects, read only: a **List** under each client, worst first, with Waiting on (neon1 or Client), or a **Board** by **Phases** or neon1's **Lanes**. **Show test** adds test organizations |

## One project

`/1NEON/o/{org}/projects/{KEY}`, seen through six views: **Overview** (summary, status, people, measures, files), **Page** (one shared page), **Updates** (messages, status updates, comments, and changes in one stream), **Work** (the project's work as a list, board, spreadsheet, calendar, or timeline; the old `/board` and `/timeline` open it), **Plan** (deliverables and parts, with progress), and **NEON**, the four phases as tabs (`/needs`, `/execute`, `/observe`, `/normalize`), opening on the phase of the project's current lane. A project opens on the view its person last used, else the one set when it was made, else Overview. The header shows the key, name, health, the view switch, and the NEON path with the lane and how long it's been there. **Next step** shows on Overview and in NEON. Until a decision is made, the Overview shows **Ready for Execute** (see the projects guide). Status updates, with the project's health, are posted in Updates. Files asked for show under Needs with **Upload**, and measures take dated readings.

| Action | Who |
|---|---|
| Read, comment on items, add a request | Everyone in the organization |
| Add, edit, tick off, or delete other items. Edit name, summary, outcome, target date. Set health, post a status update, move a project to another lane, archive. Change people (not the decision maker) | Editors and admins |
| Name or change the decision maker | Client admins, after confirming it's them (in N1-0001 also neon1) |
| Approve an option, with a typed signature, ask neon1 to refresh a revision past its price check, initial a purchase neon1 buys, check and accept a handover step | The named decision maker, or with none named, a client admin. Approving only from an issued revision, within its price check, once the service agreement is signed |
| Add, share, or withdraw options, issue the proposal or its next revision. Draft, issue, void, or credit an invoice, record a check, Zelle, or wire payment | neon1 only |
| Add a purchase, attach a receipt, mark it bought, installed, or returned | Editors and admins (neon1 marks its own purchases bought only after the decision maker's initials) |
| Read issued invoices, pay one online | Everyone in the client organization |
| Move to Trash | Admins, after confirming it's them, typing the project's key |

## The proposal, an invoice, and the agreement

- **The proposal** (`/1NEON/o/{org}/projects/{KEY}/proposal`) is on neon1's letterhead for everyone in the organization: the latest revision (or the draft before the first), earlier ones marked replaced, and any signed approval. **Print or PDF** and **Download Word** keep a copy.
- **An invoice** (`/1NEON/o/{org}/projects/{KEY}/invoices/{id}`) is on neon1's letterhead, ready to print or save as a PDF. **Back to invoices** returns to the project.
- **The service agreement** (`/1NEON/o/{org}/agreement` signed in, `/1NEON/agreement` public) shows its edition and **Signatures**: who signed which edition and when. A client admin signs it once, choosing about anonymous case studies and neon1's client list, and can change either later on the same page.

## All clients: Clients and Settings

neon1 only.

- **Clients** (`/1NEON/all/clients`) lists every organization with its alerts (red: off track or late, amber: at risk, green: recommission requests), people, access, age, and last activity, and the recommission requests above. Filters: kind (**Client**, **Free**), access (**Open**, **Suspended**, **Off**), and tag, plus **Show test**. Search looks inside every organization and shows where each matched. Ticked organizations take a tag, or are suspended, turned off, or opened together, with an optional message and end date. A row opens to its dates and people, each with **Activity**, suspend, and turn off. **New organization** opens one with neon1 as its only person. The old Potentials address opens Clients filtered to Free.
- **Suspended** is read only. **Off** can't be opened at all, and shows its message instead. Either applies to an organization or one person, and ends on its date or when neon1 opens it.
- **Settings** (`/1NEON/all/settings`) has **Pause 1NEON** (every organization read only for everyone but neon1, with a message on the sign-in screen, the site, and every page, and an optional end), **Free sign-up**, and **Timers**, every clock and reminder with where the public pages state it.

## People, files, and settings

- **People** (`/1NEON/o/{org}/people`) shows who's in the organization, with title, access, and status (**Invited**, **Joined**, **Deactivated**). Admins **Invite people** (up to 50 emails at once, with an access level and optional names and titles), see whether each invitation went out (queued, sent, or failed), **Resend** (rate limited), change access or titles, or **deactivate** someone until reactivated. neon1's own access shows without a way to change it.
- **Files** (`/1NEON/o/{org}/documents`) lists every file. Anyone, viewers too, can **Upload** at Organization level, under a project, or in one of its phases, up to 100 MB each (a free account holds 10 files, 10 MB each and 50 MB in all). **Move** refiles one, and issued proposals are listed too. The filter reads **All**, **Organization**, **Projects**, then the four phases. Files move through **Receiving**, **Checking** (virus and size), **Ready**, **Rejected** (a threat found), or **Failed**. PDFs, pictures, and text open in a tab, and others download. Uploaders and admins can delete.
- **Settings** (`/1NEON/o/{org}/settings`) has **Where**: the organization's website and where it's based, checked as on sign-up. Any admin can **Change** it without confirming. It's optional. It also shows the agreement's signer and edition (or "not signed yet") with **Read and sign**, the case study and client list choices, **Download everything** under Your data, **Report a bug**, and **Workflows and blueprints**: Core, Established, and Full, read-only, to duplicate into a workflow of your own (each lane's name, phase, "Done when", optional limit, and order), the default workflow and one per project type, and a blueprint per project type. **Save workflows** saves all (admins, after confirming it's them).
- **Your profile** (`/1NEON/me`) has name, title, phone (only you see it), time zone, motion, menu (Default or Mini), and **Notifications** by group (email, text, or neither). Most changes save by themselves. Also here: texts, **Two-step verification** at `#security`, **Replay the tour**, and **Sign out** (also at the top of the open menu, in two taps). Two-step changes and signing out take effect at once.
- **Contact** (`/1NEON/contact`), in the menu for every account, has email hello@neon1.tech, call or text (424) 32-neon1, and a booked call, with the hours I answer. Anything about a project is best written in that project.

## Public pages

The sign-in screen (`/1NEON/`), FAQs, service agreement, sample project, guided walkthrough, interactive demo, and policies are open without signing in. Neo on the sign-in screen is the public Neo, which only knows neon1's public pages.
