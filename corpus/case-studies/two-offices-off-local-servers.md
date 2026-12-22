---
id: case-two-offices-off-local-servers
title: "Two-site infrastructure migration"
summary: "The app, database, and files lived on two local servers both offices used."
type: case-study
status: adopted
client: automotive business
area: migration
kind: neon1
role: "As neon1"
when: "2025"
updated: 2026-11-19
created: 2026-11-06
edition: "1.5"
consumers: [site, chat, knowledge, ai]
pdf: true
key: migration
order: 4
stat_key: "Phased infrastructure migration"
stat: "· client technical owner"
short_problem: "The app, database, and files lived on two local servers both offices used."
short_work: "Moved them to AWS with their technical lead, linked over a VPN."
short_results: "Migration checks are described by the author; underlying records are not published."
short_after: "Change more only when the data says so."
origin: "neon1-site src/app/public/index.html#case-migration"
---

# Two-site infrastructure migration

## The problem

An automotive business ran its application, database, and files on two local servers, and both locations had to keep working through the move. Their technical lead knew the servers best.

## The work

He led the inventory and dependency discovery. I owned the AWS design, sizing, and migration plan.

- An isolated VPC built with Terraform, EC2 for the application, RDS for the database, and S3 for files that suit object storage.
- Site-to-Site VPN connects both offices, with separate access paths for the app, the database, and management.
- Sized from measured CPU, memory, database, and storage use, not the old hardware.
- Data was seeded ahead, and the cutover kept a fallback until both offices signed off.

## The results

This is an author-reported implementation account. The checks below describe the reported project work, not an independent assurance review.

| Check                              | Result                           |
|------------------------------------|----------------------------------|
| Daily business tasks, both offices | Passed from each location        |
| Records and files after migration  | Reconciled against the originals |
| Backup and restore                 | Tested with the technical lead   |
| Application changes needed         | None                             |

## After handover

The technical lead runs it, with architecture, access, backup, restore, and monitoring written down. Containers or a bigger platform come only if measured reliability, capacity, or cost makes the case.
