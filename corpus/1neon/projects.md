---
id: 1neon-guide-projects
title: "1NEON guide: projects, phases, lanes, and work"
summary: "How projects move through phases and lanes, how work is planned, and how options, approvals, hours, purchases, handover, invoices, and payments work."
type: guide
status: adopted
updated: 2027-01-01
created: 2026-11-10
edition: "2.46"
consumers: [portal, ai]
audience: "People signed in to 1NEON, and Neo inside it"
pdf: false
order: 2
origin: "neon1-1NEON packages/domain (model, defaults, access, proposal, billing, agreement) and apps/api/src/routes (projects, items, billing)"
---

# 1NEON guide: projects, phases, lanes, and work

## A project

A project is one piece of work for one organization. It has:

- A key (such as `FLOW-1`).
- A name and summary.
- An outcome ("what will be true when it's done").
- A target date, lane, and health.
- The people on it.
- Sensitive-data flags (personal, health, or payment card data), set in **Edit** whenever such data turns up. Anyone who can edit can add one; only an admin or neon1 can clear it. Each change is on the project's activity, and Neo leaves a flagged project out of its answers.
- Work in the four NEON phases.

Every change records who and when. Every edit carries the version last seen, so two people can't silently overwrite each other. The later save is shown what changed and asked to choose.

Editors and admins can **Archive** a project before the work starts or after it closes (kept, read only, off the main lists), and **Restore from archive** brings it back. neon1 archives a project while work is under way.

## Phases, lanes, and the Projects board

A project moves through four **phases**: Needs, Execute, Observe, and Normalize. A **workflow** lays out the **lanes** inside them, and 1NEON comes with four:

- **Core**: Needs, Execute, Observe, Normalize, and Closed.
- **Established**, the default: Intake, Listen, Propose, Decide, Build, Verify, Hand over, Care, and Closed.
- **Full**: Intake, Discover, Baseline, Options, Proposal, Decision, Kickoff, Build, Review, Test, Measure, Accept, Hand over, Train, Care, Closeout, and Closed.
- **Quick list**: To do and Done.

Built-in workflows are read only. In **Settings**, an admin duplicates one and changes its lanes, their phase, order, limit, and "Move on when", a lane's guidance for when work is ready for the next one. A workflow can be the organization's default or belong to one project type.

The **Board** view of Projects shows each project as a card (key, name, health, time in its lane), by **Phases** or **Lanes**. A card moves as the work does: to Decide when neon1 issues the first proposal, to the first Execute lane when an option is approved, and to Hand over when the handover is accepted. Editors and admins also drag cards or use **Move to**. Two lanes keep their roles under any name or position. The one that stands for **Decide** is the gate: moving past it without an approved option asks for a recorded reason, and so does moving back to it once one is approved. **Closed** ends a project and cancels the template items nobody used, and **Reopen** moves it to the lane before and opens them again. neon1 reopens a client's project, and a free account reopens its own. A card never moves back or closes by itself. Moving never changes health.

Pick a workflow at **New project**. A **Quick list**, for a checklist or a small job with nothing to approve, opens on **Work** and moves to Done with no approved option and no reason.

**All clients** (neon1 only) is the same board across every organization, read only.

## The four phases and their work

The **NEON path** under a project's name shows its phase and lane. Tap a phase to open its work.

| Kind | Phase | What it is | Statuses |
|---|---|---|---|
| Request | Needs | What the client wants, built as a sentence of taps: what, what for, what happens today, how often, when | Backlog, To do, In progress, Blocked, Done, Cancelled |
| Discovery question | Needs | A question for the people who do the work, answered in their words | same |
| System or account | Needs | A system, account, vendor, or data source the work touches. Never passwords: one typed into an item or comment gets a warning to use a password manager instead | same |
| Requirement | Needs | What the result must do: must, should, or could | same |
| Option | Needs | One way to solve it, from neon1: cost, timeline, scores for cost, quality, and effort (1 to 5, more is better), and whether neon1 recommends it | Draft, Proposed, Declined, Approved |
| Decision | Needs | The permanent record of an approved option, with the approver's signature | a record |
| Constraint or assumption | Needs | What the work depends on or is limited by, printed in the proposal | same as requests |
| Proposal revision | Needs | One issued, frozen revision, such as 0039-r1, made only by **Issue the proposal** | a record |
| File needed | Needs | A file neon1 asked the client for | Done once sent |
| Task | Work (counted in Execute) | A piece of work someone can finish. A dated outcome, such as a launch, is a deliverable in Plan | same as requests |
| Change request | Execute | A change to what was agreed, with its effect on cost and dates | same |
| Hours | Execute | Time neon1 worked on one day, in quarter hours, and what it went to. Only neon1 adds entries | a record |
| Purchase | Execute | Something to buy for the approved option, with who buys it and its receipt | To buy, Bought, Installed (done), Returned, Cancelled |
| Invoice | Execute | A bill for work or purchases, numbered when issued | Draft, Issued, Paid, Void |
| Payment | Execute | Money received against one invoice | a record |
| Risk | Execute | Something that could prevent the agreed outcome, with likelihood, impact, and mitigation | same as requests |
| Outside approval | Execute | An approval needed from someone outside, such as a landlord or licensed trade | same as requests |
| Status update | Execute | One line on how it's going, with a health. Posting it sets the project's health | a record |
| Measure | Observe | A number that shows it worked: unit, baseline, target (a goal to reach, or a limit to stay under or above), dated readings, which can be dated earlier for a result found later | Done at its target; a limit shows when it's passed |
| Check, Incident | Observe | Something to test before calling it done, or something that broke and what fixed it | same as requests |
| Handover step, Runbook, Training, Care, Retro | Normalize | A step before it's the client's, written steps for a repeated job, who learns what, ongoing care, and what to do differently | same as requests |

An item's title opens its panel: status, owner, due date, details, and comments. Its box ticks it done. A choice between options counts as one, done once one is approved. Updates, decisions, revisions, invoices, payments, and files aren't counted.

Who may do what:

- Anyone who can read the project, viewers too, may add a **request**, report an **incident**, and comment. Editors and admins add, edit, tick off, and delete other items. Only neon1 writes, shares, and withdraws **options** and makes **proposal revisions**, **invoices**, and **payments**, and issued ones can't be edited or deleted. neon1 can delete an invoice while it's still a draft. A client who wants another option comments or adds a request. An **approved option** and its **decision** can't be edited or deleted. To change course, the decision maker approves a different option. A change or purchase approved with initials, and an accepted handover step, are kept too: cancel a change or purchase instead of deleting it.

## Work and Plan

**Work** shows the project's items as a List, Board, Spreadsheet, Calendar, or Timeline, filtered, grouped, and ordered as you like. neon1 saves views as tabs and can share one with everyone on the project, decides requests under **Triage** (as your decision maker can, or your admins when none is named), and archives done or cancelled work.

An item can have a priority, start and due dates, labels, sub-items, and relations: it blocks another, relates to it, or duplicates it.

**Plan** shows deliverables, each with a due date, and parts, each a stretch of days. Both show how much of their work is done. Work moved on to a later part while still open is counted on the part it left as carried forward, so a slip stays visible. Parts can run side by side, and only neon1 sets them up. A task can be shown as blocked by another item, a constraint such as a fixed window included.

## Options and the proposal

Options are compared on the Needs tab (`#options`). Each shows:

- Its cost, with one-time and recurring amounts apart and a first-year total.
- Its timeline.
- Three scores.
- Any Recommended mark.

An option can also carry:

- neon1's hours.
- Vendor costs.
- Expected purchases.
- The result the client can check.

An option's price is usually an **estimate**: a range of hours at an hourly rate that discovery sets. The client pays for hours worked, each listed under Hours, never past the high end without an approved change, and fewer hours cost less. Unforeseen work or purchases are agreed before they're added. A small, well-defined job may carry a **fixed** price instead: the whole price for the work described, changed only by an approved change. **How this adds up** lists the work line by line with hours, the expected total, and **When you pay**: the deposit before work begins, then an estimate's hours every two weeks, or a fixed price by its milestones or on delivery.

A project has one proposal, issued in numbered revisions:

1. While neon1 shapes the options, the client can read the **draft** but not approve it.
2. **Issue the proposal** to freeze and number a copy. The first 1NEON issued is 0039, so its first revision is **0039-r1**. Each option gets the revision plus a letter, such as **0039-r1-B**.
3. A later change of option, estimate, or scope is issued as the next revision, 0039-r2.

Earlier revisions stay readable, marked "Replaced by a later revision".

**Read the proposal**, under the options (`/1NEON/o/{org}/projects/{KEY}/proposal`), shows discovery, goals, constraints and assumptions, every shared option with what's in and out, a cost table, and what each side will do. **Print or PDF** puts its ID and page number on every page. **Download Word** saves `neon1-{org}-proposal-0039-r1.docx`, and a marked-up copy uploaded to Files prompts "Is this an edited copy of Proposal 0039-r1?"

**Price checks.** Prices are checked when a revision is issued, and hold until the day neon1 sets then: 30 days unless it picks another, up to a year. The proposal names the day. Past it, approval waits until neon1 issues a revision with checked prices. The decision maker can choose **Ask neon1 to refresh**.

**Changes of scope.** A request added after approval asks "Does this change what was approved?" (**Yes, it changes it**, **No**, or **Not sure**). One marked as a change is flagged for, and answered in, the next revision.

## Approving and signing

**Approve this option** is offered only to the project's named **decision maker** (or several, any of whom may approve), or if nobody is named, an **admin of the client organization**. It's never offered to neon1, except in neon1's own organization (N1-0001), where neon1 is the client. Neo never approves for anyone. It points to **Approve this option**.

Approving needs all of these, and 1NEON says which is missing:

1. neon1 has issued the proposal, and the option is in the latest revision and unchanged since.
2. The revision is within its price check.
3. An admin of the client organization has signed neon1's [service agreement](../engagement/service-agreement.md) at an edition that still covers approvals. (Not needed in N1-0001.)

The approval screen restates what's accepted. The approver may add conditions ("only after 6pm"), then types their name as it is on their profile (first and last; an initial for the first is fine) and ticks the consent box: "I agree to sign electronically. My typed name is my signature, and I can ask neon1 for a paper copy at any time."

The decision records the option ID, the approver's name and email, the time, its terms exactly as shown, and the signature (typed name, consent, a SHA-256 fingerprint of the signed terms, and the address and browser). If the option changed after it was opened, the approval is refused for review. It records that the organization agreed to that option's scope, cost, and timeline, as on paper.

Approving also adds the option's expected purchases to Execute, and drafts a deposit invoice for neon1 to check and issue when the price is in numbers: 30% of a fixed price or of an estimate's low end, unless the option states another share. It's due before the work begins, and a fixed price can state what's due if it ends early. Nothing reaches the client until it's issued.

Only a client admin, after confirming it's them, can name or change the decision maker, under People on the Overview. If a decision maker leaves the organization, the organization's admins decide until a new one is named, and the project's activity says so.

**Approval limits.** The decision maker or a client admin can give a sponsor, stakeholder, or tech contact a dollar limit, set beside their name under People. That person can then initial changes and agree purchases up to that amount, and each approval shows whose limit it rests on. Options, the decision, and the handover stay with the decision maker and anyone ticked **Approver**. neon1 never holds a limit, and nobody's limit covers an amount they set.

### Changing the decision

Until any handover step is accepted, the decision maker can choose a different option with **Choose this instead**. The screen says **Change to 0039-r1-C?** and shows what it replaces, what was already invoiced, the hours already logged, and the deposit asked now. A reason is required, and the change is signed like an approval.

- Nothing is billed twice. Money invoiced for the replaced decision counts toward the new one, so its deposit asks only for the difference, or nothing. An unissued deposit draft for the replaced decision is removed.
- Hours already logged count toward the new option's hours, and its high end still caps the total.
- If what was invoiced comes to more than the new option can cost, recording or accepting the handover drafts a credit for the difference.
- The replaced decision stays in Needs, marked "replaced by a later decision", and the new one shows **Why it changed**. Everyone following Decisions and options is told.
- Going back to a replaced option waits until neon1 confirms it in the next revision with checked prices, then it shows **Go back to this option**.
- Once any handover step is accepted, the decision stays.

## The service agreement

neon1's [service agreement](../engagement/service-agreement.md) covers every project with an organization, and anyone can read it at `/1NEON/agreement`. A client admin signs it once at `/1NEON/o/{org}/agreement` (from **Settings** or the notice under the options) with a typed name and the consent box, before the first approval. As they sign, they give the organization's legal name and mailing address, confirm they're authorized to sign for it, and choose about anonymized case studies (yes, decide later, no) and neon1's client list (ask first, yes, no). Nothing is selected for them. An admin can change either choice on the same page. The signature records the edition, a SHA-256 fingerprint of its text, the time, and where it came from, and the signed text can be downloaded. Edition 2.5 or later is signed before the next approval. Approvals made under an earlier edition keep its terms, and an earlier signer's case-study choice stays at decide later until an admin chooses. Changing a choice also asks the admin to confirm they're authorized to make it.

## Purchases, hours, and handover

Accepting a handover can carry a few words about the work. neon1 quotes them, without names, only if the client ticks the box.

**Purchases**, in Execute, start from the approved option's expected purchases. Each shows its estimate, the actual cost and where, who buys it, and its receipt. A bought item without a receipt is flagged.

- **The client buys it,** in the organization's name, and attaches the receipt (**Attach the receipt**).
- **neon1 buys it** only after the decision maker, or someone whose limit covers it, initials that neon1 buys it and is paid back at cost, in the signed approval or later on the purchase. Until then it says "Waiting on the decision maker's initials before neon1 buys it." neon1 attaches the receipt and bills exactly that amount, with no markup.

**Hours** (Execute, `#hours`) are logged by neon1 with date, quarter hours, and what they went to, and the client reads them only. On an estimate, the section shows hours against the range and a bar to the high end. Hours past the high end are listed, not billed. Hours logged at **no charge** (a defect fix, warranty, or goodwill) are on record and count toward neither the bill nor the high end. On a fixed price, hours are a record, not a bill. Issuing an invoice marks the hours it bills ("billed on INV-0039-02"), and a mistake is corrected with a credit. Voiding an invoice frees its hours for the next one.

**Changes.** An editor or admin can ask for a change under **Changes** in Execute. Until neon1 adds its effect on time and cost, it waits on neon1. A change to the agreed time or cost then waits on the decision maker's initials, with reminders like any decision. An approved change isn't in the price until neon1 issues a revised option and it's approved; until then the hours section lists it as not in this price yet.

**Handover acceptance.** Handover steps in Normalize are ticked as they're done, by either side. When all are, the decision maker sees "Every step is done" and chooses **Accept the handover**, with an optional note ("What you checked") and **Sign and accept the handover**, signed like an approval. One signature accepts every remaining step, each keeping its own record. **Check it and accept** accepts a single step early. An accepted step can't be unticked.

**Handover, review, and acceptance are separate records.** When the work is delivered, neon1 chooses **Record handover** with what was handed over. That date starts the 30-day defect period and asks the decision maker to review within 10 business days, by email and on the project. It also drafts the final invoice. Acceptance comes only from the client's signature, never from silence, and a review still open doesn't hold up payment for work properly performed.

**Waiting on the client.** When neon1 can't continue without the client's access, information, or decision, neon1 records what's needed with **Waiting on you**, and the client is told by email. Something more needed later is added to the same list, and the dates still run from the first ask. The project shows when the work may pause (10 business days later) and when the project may end (30 calendar days later, and at least 14 days after neon1 sends **notice of ending**). For an undisputed amount more than 7 days overdue, neon1 first sends **notice to pay**, and may pause the affected work 2 business days later. Ending on written notice records the date the notice was sent, and 1NEON allows it only once 14 days have passed. Each notice, pause, and ending is recorded and told to the client. A pause never touches the client's own systems or data. While work is paused or after it ends, nothing on the project falls late, and an ended project takes no new work. Business days are weekdays that aren't US federal holidays.

## Invoices and paying

Invoices are in Execute (`#billing`), and every issued one is also listed on Files. neon1 makes them, and the client sees them only once issued.

| Type | When |
|---|---|
| Deposit | Drafted at approval: 30% of a fixed price or of an estimate's low end, unless the option states another share. Due when issued, before the work begins |
| Progress | Added by neon1 as work goes. On an estimate: the hours worked so far, less earlier invoices |
| Final | Drafted when neon1 records the handover, or at acceptance if none exists: what's left on a fixed price, or the hours worked (never past the high end) less earlier invoices |
| Purchases at cost | Reimbursement for what neon1 bought, from the receipts |
| Care plan | The monthly fee for ongoing care |
| Credit | Reduces an issued invoice it names. The credited amount isn't billed again, even if that invoice is voided. Unless it's marked as a refund, it's a discount: you pay for the work less your discounts. A refund gives back what was asked above that, with its sales tax. While a bank payment is on its way, only what it won't cover can be credited |

**Issue** numbers an invoice (**INV-0039-01**: the proposal's number, or the project key, and its place in the project), sets a due date (15 days by default), addresses it to the billing contact, or else the member whose email gets invoices, an approver, or a client admin, fixes its contents with a SHA-256 fingerprint, and tells the client by bell and email. Each invoice has its own page (`/1NEON/o/{org}/projects/{KEY}/invoices/{id}`) with lines, sales tax, total, credits, payments, balance due, terms, and how to pay, ready to print or save as a PDF. If the work comes to less than a deposit paid, neon1 refunds the difference as a credit.

An invoice reads as **Draft**, **Open**, **Partly paid**, **Bank payment clearing**, **Disputed with the bank**, **Overdue** (past due with an undisputed balance), **Paid in full**, **Credited**, **Void**, or **Credit**. The business day after an invoice is due, a reminder goes by email unless a saved card or bank account is about to be charged. It's one of the agreement's notices, so turning **Agreements, invoices, and payments** off doesn't stop it.

**Disputing an invoice.** The decision maker, or an admin or editor of your organization, chooses **Dispute part of this invoice**, with the amount and why. neon1 sees it at once and answers on the invoice, with a credit, a corrected invoice, or an explanation, and marks it resolved. When neon1 agrees, the amount comes off in the same answer as a credit, so the invoice and any charge to a saved card or bank account drop to what's left. The invoice shows its **Total**, the amount **In dispute** (held), and the **Balance due**: the balance is what's left to pay, and the only part that can be overdue. The undisputed amount stays due on the original date, and neon1 doesn't pause work only because an amount is genuinely disputed while it's being resolved. If the answer leaves some of the disputed amount owed, that part is due 15 days after the answer. Notice to pay, a pause, and the overdue reminder go by that day for it. An invoice takes one dispute in 1NEON. If you don't agree with the answer, write to neon1 in the project's chat or by email.

- **Online:** **See and pay**, then **Pay**, opens Stripe Checkout, bank transfer (ACH) first and card too. 1NEON never sees card or bank details. A card payment shows as paid at once. A bank payment shows as **bank payment clearing** until the bank clears it in a few business days. Meanwhile **Pay** is gone and nothing counts it overdue, so nobody pays twice. If the bank refuses it, no money moved, and the invoice reopens with the failed payment listed and **Pay again**. Everyone with those notices on is told when a bank payment starts, clears, or fails.
- **Saved card or bank account:** a client admin saves one in **Settings** (or on the agreement page after signing), through Stripe Checkout, after reading and ticking the payment authorization. 1NEON keeps the brand or bank, last four digits, who saved it, when, and the authorization's edition and fingerprint. When a quick fix is accepted, its price is held on the saved card, not taken, and its final invoice is drafted. neon1 reviews it (sales tax, extra hours or purchases the client approved) and issues it, which charges it that day: from the hold when the total fits within it and the hold is under six days old, otherwise the hold is freed and the card charged afresh. A bank account can't be held, so it is charged when the invoice is issued. Either way, it is charged the day of issue only once every handover step is accepted, and that charge is capped at the quoted price (an estimate's high end), the changes initialed since that quote was approved, the neon1 purchases initialed with an amount, and sales tax. A total above that waits three business days like any other invoice. On a quick fix, any invoice but a deposit issued before the fix is accepted isn't charged automatically: it's due on its normal date and paid from the invoice, and once accepted neon1 can choose **Charge**. Deleting the draft frees the hold. Any other invoice except a deposit is due, and charged, three business days after it's issued, and its page and email say so. **Pay another way** before then turns the charge off for that invoice, which is then due 15 days after it was issued, the agreement's payment terms. A disputed amount isn't charged. After neon1's answer, what stays owed is charged on the invoice's charge day, or three business days after the answer when that is later, and the answer says the amount and the day. A card is charged at once. A bank charge shows as clearing like a bank payment. A failed charge is tried once more three business days later, except when the bank needs the client to confirm, or the card or account is expired, closed, lost, or not authorized, and then the invoice is paid another way. Removing the card or account turns off every charge not yet made, and those invoices are due on the same 15 days. neon1 can also choose **Charge** on an issued invoice. One that shows no charge day is charged three business days later, and you're told. After a charge and its retry fail, it isn't run again on the same card or account.
- **By check, Zelle, or wire:** neon1 records it with **Record a payment** on arrival: amount, how it arrived, date, and a check number or confirmation.
- No surcharge for any way of paying.

Issued invoices and payments are permanent. A mistake is fixed with a **credit** or by voiding with a reason (**Void**), both kept on record. An invoice with payments, or one clearing, is credited rather than voided. One whose only payment failed can be voided. A saved card or account isn't charged while a Stripe page is still open for the invoice. When neon1 voids it, records a payment, or credits it, that page is closed too, as long as Stripe can be reached. If the client has just paid there, neon1's change waits until that payment is recorded. An invoice reading that a charge isn't confirmed is being checked with Stripe before anything is charged again. Every signature, issued invoice, and payment is also kept write-protected for seven years.

## Next step

**Next step**, on a project's Overview and NEON view, shows the one thing to do now and who it waits on. A closed project shows **Handed over** or **Closed**, with a quiet **Reopen** for neon1, or for editors of a free account. A client sees **Report a problem** instead, and neon1 reopens the project if there's work to do. The first that applies wins:

1. Client members: an invoice to pay ("Invoice INV-0039-01 is ready", **overdue**, or "didn't go through"), with **See and pay**. An invoice covered by a clearing bank payment isn't listed.
2. neon1: invoice drafts to check (**Check invoices**), records ahead of the board (**Move to {lane}**, also shown to editors in neon1's own organization), a quick fix to quote (**Quote and issue**), then shared options not yet in an issued revision (**Issue the proposal** or **Issue r2**).
3. Options are shared (a quick fix says "Approve the quote"): the approver sees "Choose an option" with **Compare options** (or that estimates are due a price check, or neon1 is preparing the proposal). Everyone else sees "Waiting on {decision maker} to choose an option", with **See options**.
4. Client members: "Send {n} files", with **Upload**.
5. The approver, once every handover step is done: **Review and accept**. Whoever may initial: a change or purchase, with **Review and approve**.
6. Anyone with open items assigned: "Yours to do: {item}", with **Open it**. Others: "Waiting on {decision maker} to approve: {item}", with **See it**.
7. After an option is approved at or before Decide: "Next, move the project to {next lane}" (**Move to** for neon1, and clients read that neon1 moves it).
8. neon1 near Decide: "Add options" when none exist, "Share an option" when none is shared.
9. Otherwise the lane's goal. neon1 reads "To finish {lane}: {done when}" with **Move to {next lane}** (not past Decide without an approval). A client reads that nothing needs them now and, in plain words, what neon1 is doing. A free account is asked to fill in the outline and request a first read from Home.

If nothing applies, it says "Nothing needs doing right now." In neon1's own organization, editors get the move as neon1 does.

## Health

Health has four states:

- **Not assessed** (the start). A client sees no health on Overview until one is set.
- **On track**.
- **At risk**.
- **Off track**.

Only people change it, on the Overview or by posting a status update in Updates, with a health picked.

## Starting a project

**New project** (editors and admins) asks for a name and, if wanted, a short summary. Three menus under them have defaults:

- **Type**: Blank or one of the services. It sets the key (`PRJ`, `FLOW`, and so on) and the starter items.
- **Workflow**: the lanes the project moves along, shown under the four phases. The default comes from the type or the organization.
- **Target date**.

What done looks like is written on the Overview, the real example is the first question in Needs, and measures are added in Observe.

Project types start a project with fitting items:

- Blank (`PRJ`).
- Custom software (`APP`).
- Cloud, DevOps, and AI (`CLD`).
- Modernization (`MOD`).
- Workflow automation (`FLOW`).
- Networks, connected devices, and IoT (`NET`).
- Security readiness and awareness (`SEC`).
- General tech support (`SUP`).
- Quick fix (`FIX`).

Most start with discovery questions, the systems involved, a requirement, and measures or checks. A quick fix is a job of a few hours: one quote, one signature, and one invoice once the fix is accepted and neon1 has reviewed it. Approving it needs a saved card or bank account. Until the fix is accepted, neon1 can grow it into a project of another type (**Grow into a project**): same key, quote, signature, hours, and history, with no hour cap and the full proposal. The signed quote holds until the client approves the next revision. Larger types add a handover checklist:

- Accounts in the client's name.
- Admin access transferred.
- Docs delivered and walked through.
- Users trained.
- Older tools retired or merged.
- neon1's access reduced or removed.

## The Overview tab

Overview shows due dates, latest updates, the summary and outcome, any decision, and a **Kickoff** checklist until it's settled or the first hours are logged. Beside them are **Status** (health, target date, workflow, **Post an update**, **Status report**, and sensitive-data flags), care hours, people, measures with progress, project files, and **Archive**. **People on this project** have roles: engineer, sponsor, decision maker, tech contact, stakeholder, and observer. Roles describe work and never grant access, except that a decision maker may approve.

### Ready for Execute

Until a decision exists, Overview shows **Ready for Execute**: a percent, a bar, and four steps. Everything in it is optional.

| Step | Counts for |
|---|---|
| **Outline** | 10 for each of six parts, up to 60 |
| **First read** | 10, once the project was sent for a first read from Home's Next step, neon1 moved it past its first lane, or an option has been proposed |
| **Options** | 10, once an option is proposed or approved |
| **Decision** | 20, once an option is approved or a decision exists |

It reaches 100% only with a decision (at most 99% before), and then the card goes away. The six outline sections are what it is (the summary), how it works today (the real-example question), what done looks like (the outcome), who and what it touches (another answered discovery question, or a named system), how we'll know it worked (a measure with a baseline), and timing and limits (a target date, a constraint, or a requirement). [What to write](../guides/free-accounts.md#what-to-write) has what counts, a tip for each, and where each goes once work starts.

A part counts with about a dozen characters or more of real words. A starter question with no answer, or a starter item from a template, never counts alone. A project is **outlined** with the first three parts and **fully outlined** with all six. Each missing part links to where to write it, except for viewers. The same percent and parts show on Home's Next step and are what neon1 reads when it assesses a project.
