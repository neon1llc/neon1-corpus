---
id: product-deploy-ops
title: DeployOps
summary: "Deploy pipelines with checks, approvals, and rollback: a local developer preview, not production-supported."
type: page
consumers: [site, chat, knowledge, ai]
pdf: false
stage: "local developer preview, not production-supported"
origin: "neon1-site src/app/public/index.html#work"
status: adopted
updated: 2026-11-19
created: 2026-11-03
edition: "1.8"
---

# DeployOps

*Public release · v0.14.3 · local developer preview, not production-supported*

**Deploy pipelines with checks, approvals, and rollback.** The code is on [GitHub](https://github.com/neon1llc/deploy-ops) under the Apache-2.0 license.

- **Who it's for:** engineers evaluating local deployment plans, adapter execution, and release evidence alongside an existing delivery system. It does not replace GitHub Actions, GitOps, cloud IAM, or an operational change process.
- **What it does:** builds, deploys, releases only the app when only the app changed, promotes between stages, runs an HTTP check, and rolls back.

## Reported validation and version limits

The following summarizes earlier repository reports, not a new cloud qualification. Match the [release documentation](https://github.com/neon1llc/deploy-ops/tree/v0.14.3) to the version you install; development source can be ahead of the published release.

- **On your machine:** build, deploy, app-only release, promotion, and an HTTP check run end to end, in the demo and in CI. Rollback has local tests. Docker Compose and a kind Kubernetes cluster were also checked. Windows isn't qualified.
- **AWS:** run live for CloudFormation create, update, and deletion of a private S3 bucket it owns, and for delivery to an existing ECS Fargate service, including an app-only image update. Not yet run live: a public HTTP check, publishing an image, a CDK stack, or a Terraform or OpenTofu apply.
- **Azure:** run live for Bicep and ARM provisioning and a Container Apps image update, with revision health and logs. There's no ingress HTTP check yet, and DeployOps can't delete ARM resources itself.
- **Google Cloud:** Cloud Run has passed only command fixtures and offline validation. Nothing has been deployed live.

## Try the demo

The demo needs Python 3 and no cloud account. From a clone of the repository:

```sh
python3 -m venv .venv && source .venv/bin/activate && python -m pip install -r requirements-dev.txt -e .
deploy-ops demo ../deploy-ops-demo
```

## Current limits

Commands and settings may change before a stable release.

## Next step

If you need deploy pipelines for production now, that work is part of [cloud and AI engineering](../engagement/index.md), done as a project with the tools you already use. [Get in touch](../engagement/contact.md) to talk it through.
