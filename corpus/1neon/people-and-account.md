---
id: 1neon-guide-account
title: "1NEON guide: sign-in, confirming it's you, notifications, and texts"
summary: "How people get into 1NEON, why admin actions ask to confirm it's you, the three second steps, notifications, texts, and what to do when something is lost."
type: guide
status: adopted
updated: 2027-01-01
created: 2026-11-10
edition: "1.31"
consumers: [portal, ai]
audience: "People signed in to 1NEON, and Neo inside it"
pdf: false
order: 4
origin: "neon1-1NEON apps/api/src (auth, factors, me, notifications) and apps/web/src/pages/Me.tsx"
---

# 1NEON guide: sign-in, confirming it's you, notifications, and texts

## Getting in

People join by invitation or by making their own free account. An admin of the organization, or neon1, invites a person by email, and they open the link and enter their email. When sign-up is open, someone new chooses **Create an account** on the sign-in screen and gives:

- An email, their name (one name is fine), which describes them best, and their organization's name (not asked of an individual, optional for **Something else**).
- Optionally, a website or public page, a city and state (a state alone, or a place outside the US), and how they found neon1.

Each field is checked as it's filled in. The email's domain must take mail and the address can't be blocked, temporary, or on a list of malicious domains (the form says which, and offers a review), a website must look like a web address (it's never visited), and a US city is spelled properly when it's on the public places list and kept as typed when it isn't.

Either way, people sign in with an 8-digit code sent to their email (valid a few minutes, in the browser that asked), or with a passkey once added. **remember me** keeps you signed in for up to 30 days. A sign-in nobody uses ends after 14 days, or 4 hours without **remember me**, and an open page nobody touches doesn't count as use. There are no passwords. The first sign-in offers a one-minute welcome tour.

A free account holds:

- Up to 3 projects.
- 50 open items in a project (finished ones don't count).
- 10 files, 25 MB each, 50 MB in all.
- You and up to two more editors, plus up to five viewers.

A free account can sign the service agreement, approve an option neon1 shares, agree to a purchase, initial a change, and accept a handover. Quotes, proposals, invoices, and payments open once neon1 converts it to a client account. A client account takes files up to 100 MB: documents, pictures, audio, video, data files, and archives, but no programs or scripts (a zip file is fine). The first read, the call, and deletion timing are in [How 1NEON accounts work](../guides/free-accounts.md). **Keep it 30 more days** (once) and **Download a copy** are on Home's **Your account**.

An email address can't be changed on the profile. An admin invites the new address and deactivates the old one.

## Confirming it's you

Admin actions need a recent second-step confirmation, so a stolen email account isn't enough. They include:

- Inviting people.
- Changing access or deactivating someone.
- Changing workflows and lanes.
- Naming a decision maker.
- Deleting someone else's comment or file.

1NEON asks "Confirm it's you" and offers the person's second steps. Once confirmed, it doesn't ask again for 12 hours in that sign-in.

Approvals, signing the agreement, and payment changes need a confirmation from the last 10 minutes: your passkey, or an emailed code if you have none. So does a free account's invite.

neon1 keeps access while work is under way. Once every project is closed or archived, an admin can remove it from neon1's row in People, and give it back.

The second steps are added on the profile under **Two-step verification** (`/1NEON/me#security`):

- **Passkey:** face, fingerprint, or device PIN. Phishing-resistant, and offered first at sign-in once added.
- **Authenticator app:** **Set up**, scan the code with Google Authenticator, Microsoft Authenticator, 1Password, Authy, or similar, and type its 6-digit code.
- **Text-message codes,** once a mobile number is verified for texts.

A second one is a backup. If one is lost:

1. Confirm with another.
2. Remove the lost one.
3. Add a new one.

If all are lost, email hello@neon1.tech from the account's address. neon1 confirms who it is by calling a number already on record (never one from the email), plus another admin's written OK if the organization has one. Then the lost methods are removed and dated, and the person is emailed to add a new one. Email codes still sign you in meanwhile. Admin actions wait, and with a passkey so do approvals, signatures, and payment changes.

## Notifications and texts

The bell glows when something new happens. Each person chooses per group on the profile whether it also reaches them by email, text, or neither:

| Group | What counts | Email by default |
|---|---|---|
| Files, People and access, Decisions and options, Agreements, invoices, and payments, Workflow and lanes, Project messages, Assigned to you | Uploads and removals, invites and access changes, options proposed or approved, agreements, invoices, and payments (money sent back included), projects created or moved or trashed, messages in a project's Updates, work someone assigns you (only you hear of it) | Yes |
| Comments, Updates and items, Sign-ins and file opens | Comments, status updates and other items, someone signing in or opening a file | No |

A client's bell keeps to what they act on or want on record: becoming a client and signing the agreement show as one welcome, a run of lane moves as the latest, and an invoice since paid as its payment. Option edits before a proposal and neon1's logged time stay on the project. When a delivered project closes, the client's people get a closing email with what was delivered and a link to review neon1 on Google, in place of the move's notice.

The service agreement's written notices always come by email. A free account also gets **Outline tips** by email, about 3 and 7 days after the last change.

To turn on texts:

1. Add a mobile number on the profile.
2. Agree to texts and save.
3. Reply YES to the setup text, or choose **Text me a code** and type it.

Each text says what happened, where, and who did it, with a short link that opens the item after sign-in. Amounts, message text, and files never go by text. Test organizations never text neon1. Reply STOP to turn them off. To turn them back on, reply START, then agree again. Changing the number turns texts and text codes off until the new one is confirmed.

## Your data and urgent problems

Invoices and payments are in each project's Execute phase. An admin can **Download everything** from Settings, under Your data. What the zip holds, and when it ends in -partial.zip, is in the [1NEON help](../faq/1neon-help.md). On the profile (`/1NEON/me#session`), **Your data** downloads a person's own profile, devices, sign-ins, messages, and activity as one JSON file, and **Delete your account** sends neon1 the request. neon1 answers by email within 30 days, and nothing is deleted before then. Data is kept as the record of the work unless the organization asks for deletion.

For an emergency, contact the provider responsible first: neon1 isn't an emergency service. Report a security problem in the portal to security@neon1.tech.
