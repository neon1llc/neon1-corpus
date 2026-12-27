# Legal copy changes for review

Every substantive change in the "harder pass" to the legal pages, so a lawyer can review it. The aim was to say each obligation, right, deadline, number, and defined term once, without weakening any protection. Nothing was added. The terms of use and privacy policy mirror `apps/web/src/legal/` in the 1NEON repo, so any change accepted here also needs making there.

All six policy pages now read "Last updated November 20, 2026" and carry that date and a new edition, because their text changed.

## templates/services-agreement.md, section 5 (November 25, 2026), for lawyer review

- Removed deemed acceptance: work was accepted if nothing was heard within five business days of the demonstration. Acceptance is now only what the client records, in 1NEON or in writing, and silence never counts.
- The five-business-day deadline for reporting a failed check is removed with it.
- Effect to review: the balance (section 3) and the 30-day defect period (section 6) start only at recorded acceptance, so a client who doesn't respond holds both open. Consider what, if anything, protects payment then.
- templates/proposal.md and examples/proposal-options.md now say the same.
- Not changed: the service agreement clients sign in 1NEON (engagement/service-agreement.md). Check that it matches.

## engagement/service-agreement.md, edition 2.3 (November 24, 2026), for lawyer review

New terms, not yet reviewed by a lawyer:

- "Case studies": permission for anonymized case studies, blog posts, and examples, chosen at signing (yes, decide later, no). 1NEON preselects yes; all three show with equal weight beside the signature. Review the preselected default, the meaning of "anonymized," and whether permission needs its own acknowledgment.
- "Using your name": ask first (preselected), yes, or no.
- Either choice can change anytime, going forward, with takedown on request from places neon1 controls.
- "Confidentiality" now excludes what these choices allow.
- Edition 2.1 signatures stay valid for approvals. Their case-study choice is treated as decide later, never as yes.
- templates/services-agreement.md section 9 carries the same choices, with yes and ask first pre-marked on the blank form.
- Also review: past anonymized case studies rest on the case-study clause in the earlier signed contracts.

## policies/terms.md (Terms of use)

- Removed "The short version" bullets. They restated the body and added no term.
- Header note on what changed shortened. It no longer repeats the suspended-account rule, which stays in section 3.
- Section 3, "Quiet accounts": the 7-day, 21-day, and 30-day figures now live only in the privacy policy's retention table, and the terms refer to that schedule. The commitments in the terms are unchanged: check-in and final notice before deletion, deletion of the account, projects, and files, no deletion while working together or when I've said I'm keeping it, and **Keep it** extends the date once. If you want the numbers in both places, restore them.
- Section 3, "Who can sign up": "the code sent to it confirms it's yours" became "which the emailed code confirms". Same meaning.
- Section 5: "whenever they like" removed twice. Same rights.

## policies/privacy.md (Privacy and data policy)

- Removed "The short version". It restated the body.
- Retention figures now appear only in "How long I keep it": Neo's 14-day logs, Neo's 10-minute fingerprints, the contact-form counter's one-day life, the unfinished authenticator setup's 10 minutes, the unconfirmed sign-up's one day, the 7, 14, and 21 day check-ins, the 35-day backups, and the 90-day file copies. The earlier sections describe what is collected and refer to the table. A few table rows were merged (trashed projects into projects and files, unconfirmed sign-ups and sign-up counters into one row, with their one-day and two-day periods kept), and the table gained one cell on check-ins. The 10-minute limit on an unfinished authenticator setup, previously stated only in the portal section, now has its own table row.
- "Information copied from your systems" is deleted when the project ends: the statement now lives only in the table, and the "Work on your own systems" bullet no longer repeats it.
- Emails kept as correspondence: the retention statement now lives only in the table.
- "Deleting your data" refers to the schedule instead of repeating 35 and 90 days. The seven-year write-protection stays.
- Cookies section shortened. The cookie notice remains the full statement, and the commitment to ask consent before optional cookies stays.
- Message frequency, STOP and HELP, and the no-sale commitment for mobile numbers are kept, with shorter wording.
- "No security is perfect" removed. It was a disclaimer, not a commitment.
- "Never sell, rent, or advertise" moved from the removed short version into the retention intro, so the commitment still appears (it also remains under "How I use it").

## policies/cookies.md

- Removed the duplicate `neon1.rain` row in the portal table (the same item is in the website table).
- Intro and consent-banner wording shortened. The list of cookies, purposes, and durations is unchanged apart from that row.
- The two older theme keys are still listed, with shorter wording.

## policies/security.md (Security disclosure)

- Removed "The short version". The safe-harbor promise appears once, under "In return".
- "What happens next" merged with the reply-timing statement and the no-bounty statement. Timing (a few days), credit, and the no-bounty statement are unchanged.

## policies/ai-use.md

- "Where I use it" shortened. The sentence on code review no longer mentions branch protections at version 1.0.0.
- Removed "Many projects don't need your data in an AI tool at all", a statement of practice, not a commitment. The written-approval rules for confidential information and for health information are unchanged.

## policies/accessibility.md

- Opening sentence shortened. No commitment changed.

## engagement/service-agreement.md

- Punctuation only: two semicolons in "Paying" became full stops. No wording or meaning changed.

## templates/services-agreement.md

- Removed the warning note's "written to be read, not to be clever" and the closing slogan.
- Shortened the 1NEON-signing note: it no longer lists the blanks' contents, which are in the service agreement.

## templates/business-associate-agreement.md

- Shortened the opening warning note. No clause changed.

## Not changed

The service agreement's clauses, the BAA's clauses, and the care plan's clauses. Each states obligations once already.


## Chat with Pradeep (not yet in the policies; for the lawyer list)

The chat is live in 1NEON on dev, and none of the policy pages mention it. Terms of use (conduct) and the privacy policy should say: chat messages are kept with the organization's records and everyone in the organization sees them except one marked private, which only the author and neon1 see; a member can edit their own message and the earlier text is kept for neon1; a network address is hashed and counted for limits only; and neon1 may flag, mute, or ban someone from chat, and mutes automatically after repeated refused messages. The cookie notice lists the browser storage chat uses (a draft, and whether the launcher already showed its label). The portal's own copies of these pages carry the same change.

## Pricing clauses, November 23, 2026 (for the lawyer list)

The pricing wording changed in the service agreement and its template, so these need review.

- **engagement/service-agreement.md, "Paying" (agreement text edition 2.0 to 2.1).** "An option's price is either fixed or an estimate" became "A proposal prices the work as an estimate that discovery sets, billed for the hours I work, at the rate it states." The cap stays: the total never passes the estimate's high end unless you approve a change first. New: "Unforeseen work or purchases are agreed with you before I add them." New: "When a proposal states a fixed price, for a small, well-defined job, that price is the whole price for the work described." Deposit, refund, payment methods, and late-payment terms are unchanged. A signature records the edition and a hash of the text, so clients sign edition 2.1 again before their next approval.
- **templates/services-agreement.md, section 3, item 1.** "A fixed fee for the work described, or an estimate ... up to a stated ceiling" became an estimate that discovery sets, up to a stated high end, with unforeseen work or purchases agreed first, and a fixed fee allowed for a small, well-defined job. "Ceiling" became "high end".
- **templates/proposal.md and examples/proposal.md.** The price row reads "Estimate for the work above (low to high end)" in place of "Fixed fee". The example's deposit is credited against the final invoice.
- **Not a clause change:** the agreement's summary bullet, the pricing page, and the 1NEON help describe the same model.


## policies/privacy.md and company/monitoring.md (December 27, 2026)

- Privacy policy edition 5.0 names the four optional website choices and their retention periods, updates the regional starts, and states the text and event limits in the monitoring release.
- Added the first live edition of the monitoring page, covering the four site choices, their retention, regional behavior, and related privacy limits.
- Both state that a paste is noted, never its text, and that approximate location means country, region, and city.
- Cookie notice edition 2.1 lists the new saved items and says when each ends. The privacy policy and cookie notice open with their "Last updated" date again.
