---
title: "Six Principles for Adoption"
order: 70
updated: 2026-10-04
tags:
  - agentic-ai-for-teams
---


**Mainly for:** Everyone. The principles are how the three groups divide the work.

These principles apply to technology adoption in general. Here they are sharpened for Agentic AI.

## 1. Solve the sharpest constraint

Do not adopt technology broadly. Find the most painful bottleneck in your value stream and aim the technology at it. If you cannot name the constraint, you are not ready to adopt anything. You are shopping.

This is the value stream mapping step in the [adoption sequence](/playbooks/agentic-ai-for-teams/adoption-sequence/). Ask what is blocking flow right now and whether this technology would relieve it. "Where could we use AI?" is the wrong starting question.

## 2. Own your interfaces, and let implementations change

Define the contracts between your systems, teams, and capabilities, and make them the stable centre. Let the technology behind them be swapped.

For Agentic AI, that means not coupling your workflows to one model or vendor. Define what you need at the API boundary (inputs, outputs, quality thresholds, and latency) and treat the model behind it as replaceable. This is twelve-factor thinking applied to AI. Dependencies are explicit and backing services are attached resources.

The principle connects to [specification-driven development](/playbooks/agentic-ai-for-teams/specification-driven-development/). OpenAPI specifications, integration contracts, and architectural decision records form the top of the specification hierarchy, and they are also the interfaces you own. When agents write code that crosses service boundaries, these contracts prevent integration drift, and contract testing tools check agent code against them automatically. One artefact does two jobs: it governs agent behaviour and it defines system boundaries.

Pinned contracts are not the only valid pattern. Agents increasingly discover tools at runtime, which sits closer to hypermedia (HATEOAS) than to a fixed specification. The two can be layered. Grab's published agent platform pins protobuf contracts at the transport boundary and allows runtime tool discovery above it. That is a design precedent, and it does not show that layering works in general. The principle holds at whichever boundary you pin. Own it, version it, and keep the implementation behind it replaceable.

## 3. Structure for flow

Design your work, data, and processes so that systems and capabilities which do not exist yet can use them. That means investing in clean data pipelines, well-defined domain events, and explicit knowledge structures before investing in tools.

An organisation structured for flow can adopt the next generation of AI tooling without restructuring. One optimised for today's tools pays to re-adopt every time the landscape changes.

## 4. Sense and classify instead of predicting

Build feedback loops that detect what is happening, in place of dashboards that forecast what might. Measure DORA metrics, cognitive load, team satisfaction, and flow efficiency, and use them to classify where you are and decide what to do next.

Prediction assumes stability, and Agentic AI is changing too fast for forecasts to hold. Sensing and classifying let you respond to what is actually happening.

## 5. Put decisions where the knowledge is

The people closest to the work should decide how agents are used in it. A central AI strategy that prescribes tools, permissions, and practices for every team will be wrong for most of them. Teams differ in maturity, risk, domain complexity, and readiness. Make adoption decisions at team level, within guardrails set by the organisation.

The knowledge usually sits with the team. Teams know their codebase, their domain, and the failures their work is prone to. They are also the unit that can choose which agentic mode and practices suit their current work. A central function that makes that choice for them loses the context that made the choice worth making.

The organisation's role is to set the guardrails: minimum test coverage, required observability, mandatory quality gates, and governance requirements. Within them, teams decide how and when to extend agent use, which mode to work in, and which practices to emphasise.

## 6. Adopt as an experiment

Treat every adoption step as a hypothesis, for example "We believe giving this team terminal agents with skipped permissions will reduce cycle time by 20% without increasing change failure rate." Measure whether it worked, and reverse it if it did not.

This counters adoption as rollout, where someone decides "we are adopting X" and pushes it to every team on a timeline regardless of readiness or fit. Adopting by experiment respects context, produces evidence, and builds real organisational learning.

## What this asks of you

The fifth principle sets out the division of labour the whole framework relies on.

**CTOs and engineering leaders** set the guardrails and provide the infrastructure. Keep the guardrails few, explicit, and evidenced, and resist prescribing tools and practices for every team.

**Engineering teams** decide within those guardrails. Write each change to how you use agents as a hypothesis, measure it, and reverse it if it does not work.

**Coaches** build the capability that lets both happen. Help leaders find the sharpest constraint, and help teams write hypotheses they can actually test.
