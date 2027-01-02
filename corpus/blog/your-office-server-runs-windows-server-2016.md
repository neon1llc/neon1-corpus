---
id: blog-your-office-server-runs-windows-server-2016
title: "Your office server runs Windows Server 2016. What now?"
summary: "January 12, 2027 is the end of Microsoft's regular updates, and there are four ways forward."
short:
  - "Microsoft set January 12, 2027 for the last regular security update to Windows Server 2016. The server runs on, but new holes stay open."
  - "First ask what the server still does. Files and email can often move to a service you already pay for."
  - "[If you can't finish in time](#if-you-need-more-time), cut it off from the internet and set a date."
type: post
topic: office
status: adopted
updated: 2027-01-02
created: 2026-12-29
about_on: 2027-01-05
about: "A week before Windows Server 2016 support ends"
covers: "October to November 2025"
byline: "Pradeep Tathineni"
edition: "1.3"
consumers: [chat, blog, ai]
pdf: false
audience: "Owners and managers of small offices with their own server"
related: [case-two-offices-off-local-servers, guides-backups-you-can-trust, guides-changing-it-providers]
---

# Your office server runs Windows Server 2016. What now?

January 12, 2027 is the day Microsoft [ends regular support](https://techcommunity.microsoft.com/t5/windows-it-pro-blog/plan-for-windows-server-2016-and-windows-10-2016-ltsb-end-of/ba-p/4496136) for Windows Server 2016. A server left as it is starts up the next morning and opens the same files, which makes it easy to miss that anything has changed. The change is that no more regular security fixes come after that day, so a hole discovered in February 2027 is still there in June, and anyone can read about it.

To check whether this is you, sign in on the server, press the Windows key and R together, type this, and press Enter:

```text
winver
```

If you only see a command window, type this instead:

```text
systeminfo
```

If you'd rather not touch it, ask whoever looks after it for the version and the edition.

## Ask what it still does

A server bought in 2016 may have started out with five jobs, and some of them have probably moved elsewhere since. Before anyone prices a replacement, list what it does today:

- **Shared files.** These can often move to storage that comes with the email service you already pay for.
- **One important program,** such as accounting, dispatch, or practice management. Ask its maker which Windows versions it supports, and whether there's an online version.
- **The database behind that program.** If it's SQL Server 2016, its regular support [ended on July 14, 2026](https://learn.microsoft.com/en-us/lifecycle/products/sql-server-2016).
- **Staff sign-ins.** If people sign in to their computers through this server, plan that part first, because everything else depends on it.
- **Printers, scanners, and backups** that send things to it. They're easy to forget until they stop.

## Four ways forward

| Choice | When it fits | What to know |
|---|---|---|
| Move the work to online services | It mostly holds files, or your program has an online version | A monthly cost, and you depend on your internet connection |
| Upgrade the server you have | The machine is healthy and your program supports the new version | You need [a new license](https://learn.microsoft.com/en-us/windows-server/get-started/upgrade-overview) for the server and [new access licenses](https://www.microsoft.com/licensing/guidance/Windows-Server-2025) for the people who use it, unless yours have active Software Assurance, plus a full backup you've tested and time offline. Microsoft advises against this for a server that handles staff sign-ins |
| Move to a new server, in the office or rented in the cloud | The machine is old, or your program has to stay as it is | The most work, often with the same new licenses, and the easiest to undo, since the old one stays until you're happy |
| Pay Microsoft for more updates | You need time to finish one of the others | [Up to three years](https://learn.microsoft.com/en-us/lifecycle/faq/extended-security-updates) of security fixes only, with conditions |

Check the conditions on that last one before you count on it, because they rule out more offices than you might expect. It covers the Standard and Datacenter editions, so an Essentials server can't get it. A server in your office also needs an active Software Assurance plan or a subscription license, and so do the access licenses for the people who use it. And while moving to Microsoft's cloud made the extra updates free for older versions, for 2016 [you pay there too](https://learn.microsoft.com/en-us/lifecycle/faq/extended-security-updates).

Considering how much of a 2016 server's work may already have moved elsewhere, my recommendation for most small offices is to shrink the job first, by putting files and email on a service that someone else keeps updated, and then to decide what to do with whatever program remains. Your own program or internet connection may reasonably point you to another row of the table.

## What a careful move looks like

In October and November 2025, I worked with an automotive business whose [two offices shared two local servers](../case-studies/two-offices-off-local-servers.md). The application, the database, and the files all moved to AWS, and the application didn't need rewriting. The order of the work suits an office of any size:

1. **List everything first.** Their technical lead knew the servers best, so he led the inventory of what ran where and what depended on it.
2. **Measure before you buy.** The new machines were sized from what the old ones really used.
3. **Copy the data early.** It was in place before the day of the switch, so that day had less left to go wrong.
4. **Keep a way back.** The old setup stayed ready until both offices signed off.
5. **Write it down.** The person who runs it now has the drawing and the steps.

## If you need more time

If a server stays in use after January 12, 2027, I would treat that as a temporary arrangement and reduce its contact with the outside world. The UK's National Cyber Security Centre has [a guide for this](https://www.ncsc.gov.uk/collection/device-security-guidance/managing-deployed-devices/obsolete-products), and it says plainly that the only complete fix is to stop using the old product. Until then:

- [ ] Install the January 2027 update, the last regular one.
- [ ] Turn off any way to reach the server from outside the office.
- [ ] Block web browsing and email on the server itself.
- [ ] Limit which computers and people can connect to it.
- [ ] Keep a backup the server can't reach, and [restore a file from it](../guides/backups-you-can-trust.md#do-a-test-restore).
- [ ] Put a date on the calendar for the server to be gone, and a name beside it.

## What to ask whoever looks after it

1. Which edition is it, and what still depends on it?
2. Which of those jobs could move to something we already pay for?
3. When did we last restore something from its backup?
4. If the move goes badly on the day, how do we get back?

If nobody can answer the first one, I would suggest starting with that inventory. It is work I do for small offices, along with the move itself, although anyone who knows your setup well can begin it. The first [30-minute call](https://calendly.com/book-neon1/initial) is free.

## Sources

- [Plan for Windows Server 2016 and Windows 10 2016 LTSB end of support](https://techcommunity.microsoft.com/t5/windows-it-pro-blog/plan-for-windows-server-2016-and-windows-10-2016-ltsb-end-of/ba-p/4496136), Microsoft, February 2026: the January 12, 2027, date and what stops.
- [Extended Security Updates FAQ](https://learn.microsoft.com/en-us/lifecycle/faq/extended-security-updates), Microsoft, updated December 23, 2026: which editions qualify, the license conditions, the end date of January 8, 2030, and that Windows Server 2016 updates are paid in Azure.
- [Plan your Windows Server upgrade](https://learn.microsoft.com/en-us/windows-server/get-started/upgrade-overview), Microsoft: the upgrade methods, and the separate license each needs.
- [Perform an in-place upgrade of Windows Server](https://learn.microsoft.com/en-us/windows-server/get-started/perform-in-place-upgrade), Microsoft: the tested backup, the time offline, and the advice against upgrading a sign-in server this way.
- [Windows Server 2025 licensing guidance](https://www.microsoft.com/licensing/guidance/Windows-Server-2025), Microsoft: access licenses don't cover a newer server version.
- [SQL Server 2016](https://learn.microsoft.com/en-us/lifecycle/products/sql-server-2016), Microsoft: the end of its regular support.
- [Obsolete products](https://www.ncsc.gov.uk/collection/device-security-guidance/managing-deployed-devices/obsolete-products), UK National Cyber Security Centre: reducing the risk of a system that no longer gets updates.
- [Two-site server migration](../case-studies/two-offices-off-local-servers.md), neon1: the move described here.
