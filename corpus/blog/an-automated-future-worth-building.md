---
id: blog-an-automated-future-worth-building
title: "An automated future worth building"
summary: "I want automation to give people more control over their lives, not take decisions out of their hands."
type: post
topic: whats-and-whys
status: draft
updated: 2026-12-08
created: 2026-12-08
edition: "0.1"
consumers: [blog, ai]
pdf: false
audience: "People building, buying, or affected by automation and AI systems"
---

# An automated future worth building

I like the idea of a future in which a small business can operate without spending half the day transferring information between systems. I would like to see a person spend less time filling in forms, waiting on hold, or trying to find the right document.

A lot of that work can be automated without artificial intelligence. Some of it needs AI to deal with language, images, or information that does not fit neatly into a database.

What matters to me is what happens to the people using those systems. I want to know what the automation can do, who it answers to, and what happens when it gets something wrong.

## Start with the work

Consider a small office that receives appointment requests by email. Staff members read each message, check the calendar, and enter the details into another system.

I would first document that process. Some steps can be handled with ordinary software. A calendar can check whether a time is available without asking a language model. AI might help interpret an informal request, but the scheduling system should still enforce its own rules.

I would give staff a way to review a request that the system cannot interpret. I would also test for duplicate messages, conflicting appointments, and interrupted connections. An automated process must account for what happens when the expected sequence does not occur.

## Give the system boundaries

I would treat an automated worker as another identity on the network. It needs its own credentials, a defined set of permissions, and a record of its actions.

A program that prepares invoices does not need permission to transfer money. A document assistant does not need access to every file a business owns. A program that reads email should not be able to execute instructions found in an email without independent authorization.

That last example matters because the content a system reads may come from someone trying to manipulate it. I would separate the information it receives from the instructions it is authorized to follow.

For actions with serious consequences, I would require approval from a person with the authority to make that decision. I would set limits on spending and repeated actions, test the recovery process, and provide a way to stop the automation.

The [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework) gives organizations a way to identify, measure, and manage AI risks. Its generative AI profile includes risks related to information security, privacy, and inaccurate generated content. I find it useful as a reference when deciding what a particular system needs to be tested against.

## Keep answers grounded in evidence

If an assistant answers questions about a company's policies, I want to see which documents support the answer.

Those documents need to stay current. I would account for new and revised material, changes in access permissions, and the removal of obsolete information. If an answer cannot be supported by an authorized source, the assistant should say so.

A citation by itself proves little. The source might exist but say something different from what the assistant claims. I would test whether the cited passage supports the answer, including cases where two sources disagree.

For an automated system that takes actions, I would go further. I want to know which input caused an action, which checks were performed, and whether the action can be reversed.

## Keep a person in the process where it counts

I am comfortable with software sorting a collection of documents or suggesting a draft. I am much less comfortable with it deciding who gets a job, medical care, housing, or financial assistance.

The consequences of an error are different. A person affected by such a decision should have a meaningful way to understand it, correct inaccurate information, and challenge the outcome. Human review needs enough time, information, and authority to change the decision.

The [OECD AI Principles](https://oecd.ai/en/ai-principles) address human rights, fairness, transparency, security, and accountability. Those principles have practical consequences for a business. Before collecting information, I would ask why it is needed, whether less information would suffice, and how long it should be kept.

## Share the benefits

I would like the benefits of automation to extend to people who cannot afford enterprise software or a team of engineers.

Part of making that possible is keeping systems understandable and reasonably priced. I would consider existing equipment, open standards, and lower-cost tools before adding another subscription. I would document enough of the work that another person can maintain it.

Accessibility matters here. I would test interfaces with a keyboard and assistive technology, provide clear instructions, and offer alternatives for people who cannot use the primary interface. The [Web Content Accessibility Guidelines](https://www.w3.org/TR/WCAG22/) are one place to start.

I also want to consider the people whose jobs change as a result. Before automating a task, I would ask the people doing it what they would rather spend their time on. I would include training in the plan and discuss how the time saved will be used.

I do not expect every automation to benefit everyone equally. I do think the distribution of its benefits, costs, and risks is a decision worth discussing before building it.

When I look at a system that takes work off someone's hands, I want to know what that person gained. It might be time with a customer, an earlier end to the workday, or the ability to learn something new. Those are outcomes I would like to build toward.

## Sources

- [AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework), NIST: identifying, assessing, and managing risks throughout an AI system's lifecycle.
- [Artificial Intelligence Risk Management Framework: Generative Artificial Intelligence Profile](https://doi.org/10.6028/NIST.AI.600-1), NIST (July 2024): risks and practices specific to generative AI.
- [OECD AI Principles](https://oecd.ai/en/ai-principles), OECD: human rights, inclusion, transparency, safety, security, and accountability.
- [Web Content Accessibility Guidelines 2.2](https://www.w3.org/TR/WCAG22/), W3C: requirements for making web content accessible.
- [Working with open standards](https://www.gov.uk/service-manual/technology/working-with-open-standards), UK Government Digital Service: interoperability and reducing dependence on specific suppliers.
