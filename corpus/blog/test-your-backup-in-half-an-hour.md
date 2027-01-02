---
id: blog-test-your-backup-in-half-an-hour
title: "Test your backup in half an hour"
summary: "A drill for one quiet morning: get a file back from your backup, and write down what was hard."
short:
  - "Most small businesses have backups. Far fewer have tested one."
  - "Ask someone other than the IT person to get back one file, one folder, and one email."
  - "[Run the drill](#the-drill) with a timer, and keep the page you write."
type: post
topic: office
status: adopted
updated: 2027-01-01
created: 2026-12-29
about_on: 2026-10-02
about: "Cybersecurity Awareness Month"
byline: "Pradeep Tathineni"
edition: "1.2"
consumers: [chat, blog, ai]
pdf: false
audience: "Owners and managers of small offices"
related: [guides-backups-you-can-trust, forms-incident-and-restore, blog-mfa-in-a-small-office]
---

# Test your backup in half an hour

It's 9:10 on a Monday, and the client folder is empty. Somebody says, "It's fine, we have backups," and then everyone looks at everyone else, because nobody in the room has ever got a file back from one.

In a 2026 survey of 1,000 small and midsize business leaders, [88 percent had backups](https://www.secureworld.io/industry-news/cybersecurity-awareness-month-2026) and 61 percent had tested them. Almost as many, 59 percent, said they were highly confident they could recover quickly from a day or more offline.

With the gap between those first two figures in mind, I would not take any backup on faith, and happily you can find out which group you're in before lunch.

## Before you start

Pick a morning when nobody has a deadline, and give the drill to someone who didn't set up the backup. If your IT person turns out to be the only one who can do it, you've already found the first problem.

Your real files are not at risk, because you're only copying things out into a new folder called `restore test`, and the only thing you delete is one test email.

## The drill

Start a timer.

1. **Find the way in, five minutes.** Where is the backup, and who has the password? Check the date of the last one that worked. If it's from March, stop here and make a phone call.
2. **One file, five minutes.** Choose a document someone changed last week. Restore last Tuesday's version into the test folder and open it.
3. **One folder, ten minutes.** Choose something that matters, such as a client's whole file. Count what came back, and open three things at random.
4. **One email, five minutes.** Have someone send themselves a test message, delete it, delete that one message from the trash, and try to get it back. Plenty of offices learn here that their backup never included email.
5. **Write it down, five minutes.** Use the page below while it's still annoying.

## What the drill finds

- **The backup is really sync.** Dropbox, OneDrive, and Google Drive copy your mistakes everywhere, quickly. They keep old versions for a while, so look up how long.
- **The password is on the computer that broke.** Put it in your password manager, and make sure two people can reach that.
- **The one program that matters isn't in it.** Accounting and practice software often keep their data somewhere a folder backup misses. Ask the maker where.
- **It works, and it takes nine hours.** That may be fine. Decide it now, while nobody's waiting.
- **Every copy is plugged in.** Ransomware goes looking for backups. Keep one it can't reach, like a drive in a drawer or a service that won't let anyone erase old copies.

The usual rule covers most of this: [three copies, on two kinds of storage, with one away from the building](https://www.cisa.gov/back-business-data). The US cybersecurity agency also says to schedule recovery tests, which is the part people skip.

## The page to keep

```text
Restore test, [date]

Run by:
Where the backup is, and who has the password:
Date of the last good backup:
File: back in ___ minutes. Folder: ___ minutes. Email: ___ minutes, or not included.
What confused us:
What we'll fix, who, and by when:
Next test:
```

Print it, since on the day you need it the computer it's saved on may be the one that's down.

I recommend putting the next test on the calendar for three months from now and giving it to a different person, so that within a year four people in your office can know how to get your work back. A busier or smaller office may choose another rhythm, provided the date is written down.

[Backups you can trust](../guides/backups-you-can-trust.md) helps you decide what to back up in the first place, and the [incident and restore form](../forms/incident-and-restore.md) is a fuller version of the page above.

## Sources

- [Cybersecurity Awareness Month 2026](https://www.secureworld.io/industry-news/cybersecurity-awareness-month-2026), SecureWorld, October 2, 2026: the survey's figures on backups, testing, and confidence.
- [2026 Small Business Cybersecurity Awareness & Practices Survey](https://www.staysafeonline.org/articles/2026-small-business-cybersecurity-awareness-practices-survey), National Cybersecurity Alliance with CISA, August 2026: who was asked.
- [Back up business data](https://www.cisa.gov/back-business-data), US Cybersecurity and Infrastructure Security Agency: the three-copy rule, and testing on a schedule.
