---
id: product-aws-clip
title: AWS CLIP
summary: "AWS CLI Plus: account guards and approval checks around the AWS CLI, for people who juggle several AWS profiles."
type: page
consumers: [site, chat, knowledge, ai]
pdf: false
stage: "public, first release"
origin: "neon1-site src/app/public/index.html#work; aws-clip public release v0.1.4 and README"
status: adopted
updated: 2026-11-19
created: 2026-09-13
edition: "1.6"
---

# AWS CLIP

*Public release · v0.1.4*

**AWS CLI Plus.** Account guards and approval checks around the AWS CLI. It wraps selected AWS CLI invocations. AWS handles credentials and requests; IAM and organizational policies enforce authorization. Calling AWS directly bypasses the wrapper.

- **Available now:** the [code](https://github.com/neon1llc/aws-clip) is public under the MIT license and runs from source. It's a pre-v1 release series, so commands and settings may still change before v1.0.
- **Who it helps:** people who work across several AWS profiles and want to see which account they're in, and confirm before anything risky runs.

## What it does

- **Shows where you are.** It reports the profile, Region, and the account and role AWS says you're signed in as, and it never prints credential values.
- **Asks before risky commands.** Before a command runs, it shows the target profile and Region, the service and operation, and how its policy rules classify it. Its previews and plans list option names and leave argument values out, because they can hold sensitive data. Anything that isn't a known read, or that returns credentials or secrets, needs your confirmation.
- **Guards production accounts.** A profile can be bound to the account it must resolve to. If it resolves to a different account, the command is refused, and a confirmation can't override that.

For example, `aws-clip --profile production exec -- ec2 terminate-instances ...` shows the target and `ec2:terminate-instances`, then waits for a yes. If the production profile is bound to an account and resolves to another one, it stops.

## Current limits

- **AWS output isn't filtered.** What the AWS CLI prints, on screen or in logs, can contain sensitive service data. Protect it as you would plain AWS CLI output.
- **Account checks depend on how it's used.** Reviewed workflows always check your identity with AWS before the first step. A single command checks the account only when the profile is bound to an account, a policy lists allowed accounts, or you pass `--approve-account`. Otherwise it runs without that check.
- **Classification goes by operation name**, not by what an argument value would do. IAM, service control policies, and your own change process still decide what's allowed.

## Next step

Install steps and the full list of safety limits are in the [README](https://github.com/neon1llc/aws-clip/blob/v0.1.4/README.md).
