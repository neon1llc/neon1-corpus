# Knowledge Center gaps

Questions a small-business owner (a 1NEON client) or a parent (a Bright family) would ask that the corpus doesn't answer, ranked, as of 2026-12-23 on `content-clean`. The top 10 are drafted in this branch. This file is a working list, not a corpus document, so nothing exports it. Delete it once the gaps are settled.

## How the gaps were found

1. **Prior art for the questions.** The [SCORE checklist of questions to ask an IT consultant](https://www.score.org/resource/checklist-questions-ask-it-consultant) (expertise, staff, process, cost, contracts and insurance, emergencies, references), the [Outschool prospective parent FAQ](https://support.outschool.com/en/articles/4321090-prospective-parent-faq) and its [learner safety and privacy](https://support.outschool.com/en/articles/2612466-learner-safety-and-privacy) and [refund policies](https://support.outschool.com/en/articles/4626920-refund-policies) articles, and Wyzant's [student payment policies](https://support.wyzant.com/hc/en-us/articles/208804826-Student-Payment-Policies) for cancellations and missed lessons.
2. **The product's own flows.** Bright's API and screens on `dev` (`docs/api.md`: the room, session requests, cancelling, the hours ledger, the family page) and 1NEON's help, for what a parent or owner meets first.
3. **A search of the corpus** for each question's words (for example insurance, background check, reschedule, cancel, commission, references, grade, device) across every adopted document outside the standards, which only the `ai` bundle carries. A question counts as a gap when no document a reader or Neo sees answers it.

Not counted: questions the policies or the agreement already answer, even if no FAQ repeats them, such as recording, who sees a child's messages, ending a project, liability limits, and data deletion.

Three unmerged drafts on `draft/bright-learner-practices` (a guardian notice, a safe-participation guide, and a learner privacy policy) touch gaps 1, 2, and 5. They're older than the current Bright wording and not on `content-clean`, so the gaps stand.

## The list

| # | Question | Who asks | Drafted | Where | Needs from Pradeep |
|---|---|---|---|---|---|
| 1 | Is the tutor background-checked? | Parent | Yes, below | This file | Whether a check is done, by whom, and when. None is on record |
| 2 | Can I sit in on my child's session? | Parent | Yes | `corpus/faq/bright.md` | |
| 3 | What does tutoring cost? | Parent | Yes, without a price | `corpus/faq/bright.md` | The price or how it's set, and how it's paid, to add to the answer |
| 4 | What if Pradeep is unavailable partway through? | Owner | Yes | `corpus/faq/working-with-neon1.md` | |
| 5 | How do I move or cancel a session? | Parent | Yes, without terms | `corpus/faq/bright.md` | Notice needed, and any charge for a late cancellation or a missed session, to add to the answer |
| 6 | How long is a session, and when? | Parent | Yes, without hours | `corpus/faq/bright.md` | Which hours hold: Bright's draft tutor page says weekdays 6 to 9 PM, neon1's pages say Friday 6pm to 8pm. The one-hour length and Queens come from that same draft page |
| 7 | Do you carry professional liability insurance? | Owner | Yes, below | This file | Whether neon1 carries it, what kind, and whether a certificate is available |
| 8 | What does my child need? | Parent | Yes | `corpus/faq/bright.md` | |
| 9 | Do you earn anything from what you recommend? | Owner | Yes | `corpus/faq/working-with-neon1.md` | |
| 10 | What grade levels are the courses for? | Parent | Yes | `corpus/faq/bright.md` | Confirm the bands, still marked draft for review in Bright's `docs/course-levels.md` |
| 11 | Can I add more than one child? | Parent | No | | Answerable from Bright's family page |
| 12 | When does Bright open? | Parent | No | | A date or a condition. The product page says only that it isn't open |
| 13 | Can we talk to past clients as references? | Owner | No | | Whether neon1 offers references. Case studies are published only with permission |
| 14 | Will you sign our NDA? | Owner | No | | Whether neon1 signs a client's own NDA. The agreement has its own confidentiality terms |
| 15 | Can you work alongside our current IT provider? | Owner | No | | neon1's position. The partner responsibilities sheet covers shared work in part |
| 16 | Does Bright count for school credit? | Parent | No | | Whether any credit or record applies. Bright skips certificates on purpose |
| 17 | My child has a learning difference. Will Bright work for them? | Parent | No | | What to promise. Reading and display settings exist, read aloud is planned |
| 18 | Can my child print worksheets or study offline? | Parent | No | | Worksheets print on `dev`, offline is planned. Wait until offline ships |
| 19 | What changes when my child turns 13? | Parent | No | | Bright updates the age group on the birthday, but what that changes for consent and access isn't written |
| 20 | Can you help us answer a cyber insurance questionnaire? | Owner | No | | Whether it's offered, and as which kind of work |
| 21 | Can I pay for tutoring from an FSA or an education savings account? | Parent | No | | Whether any applies |

Ranked by how often the prior art puts the question first, and how much a wrong or missing answer costs the reader: safety and money first, then how sessions run, then fit.

## Why some answers wait here

On `content-clean`, `tools/export.mjs` exports drafts as well as adopted documents, so anything in `corpus/` reaches the site, Neo, and the Knowledge Center. An answer that needs a fact the repositories don't give waits in this file, with a blank to fill, rather than shipping with a placeholder. `corpus/faq/bright.md` is a draft and holds only what Bright's `dev` code and docs support.

## Drafted here: background check

Once filled in, this goes first in `corpus/faq/bright.md`. Don't publish it without the first sentence.

```markdown
## Is the tutor background-checked?

____ (whether a check is done, by whom, and when). You also see what the tutor does. A parent of a learner under 18 sees every message, session, assignment, and recap, and can sit in on any session. Bright has no private channel between the tutor and a learner under 18, and nothing is recorded.
```

## Drafted here: insurance

This answer needs a fact the repositories don't give, so it waits here instead of in the FAQ. Once filled in, it goes in `corpus/faq/working-with-neon1.md` after "How do you treat our data and accounts?".

```markdown
## Do you carry insurance?

____ (yes or no, and the kind: professional liability, also called errors and omissions, and cyber liability). A certificate of insurance is ____ on request. Work with personal or health data starts only once the right agreements and insurance are in place, and the service agreement limits neon1's liability to the fees for the project.
```
