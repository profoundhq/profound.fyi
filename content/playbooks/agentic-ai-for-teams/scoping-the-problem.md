---
title: "Scoping the Problem"
order: 20
updated: 2026-10-04
tags:
  - agentic-ai-for-teams
---


**Mainly for:** CTOs and coaches.

## Three types of Agentic AI

Most organisations talk about Agentic AI as though it were one thing. There are at least three distinct problem spaces, each with its own risks, governance needs, and readiness prerequisites.

**Developer tooling agents** speed up code production. Examples include Cursor, Claude Code, and GitHub Copilot. Readiness depends on code quality, test coverage, CI/CD maturity, and clear architectural boundaries. The risk is mostly internal. Bad code produced faster is still bad code, and it only harms customers if weak deployment practices let it reach production.

**Business process agents** speed up operations. Examples include workflow automation, document processing, and internal decision support. Readiness depends on well-defined processes, clear data ownership, and explicit business rules. The risk is operational. An agent that processes invoices incorrectly creates financial exposure, and one that routes customer cases poorly causes service failures.

**Customer-facing autonomous systems** act for the organisation in direct contact with customers or other external parties. Examples include autonomous customer support, automated decision-making, and recommendation engines running without human review. Readiness depends on governance, observability, regulatory clarity, and dependable fallbacks. The risk is reputational and regulatory. A bad decision made on the organisation's behalf can have legal, financial, and trust consequences that are hard to reverse.

These categories are different problem spaces rather than points on a scale. Each needs different capabilities, governance, and risk appetite. Running them as one initiative tends to fail in one of two directions. Over-caution applies production governance to internal experiments and kills adoption through friction. Under-caution deploys customer-facing autonomy without adequate guardrails and takes on risk that should have been managed.

Most organisations asking about "Agentic AI dev teams" mean the first category. This framework focuses there and notes implications for the other two where relevant.

## The "tooling adoption" misconception

Organisations that ask for help "setting up Agentic AI dev teams" nearly always describe a tooling problem. They want to equip existing teams with agentic tools and make them more productive.

That framing is understandable and incomplete. It treats Agentic AI as an addition to existing ways of working. In practice it changes how every role on the team works, how quality is assured, how learning happens, and how decisions get made. The tools are what people see. The capability change underneath is where the work is.

Tooling is also absorbing more of the technical execution layer. IDE-based agents commoditise code generation. Frameworks such as nWave commoditise the structure of a spec-driven workflow. Platforms such as re:cinq's Lore are starting to commoditise fragments of governance, including approval gates, cost attribution, audit trails, and escalation loops, by building them into infrastructure. These observations come from the platforms' published architecture and have not been independently tested. Even so, a framework that treats tooling and organisation as separate concerns will date quickly.

What tooling does not provide is the organisational layer that makes these pieces coherent. That layer includes the readiness diagnosis that decides whether a given feature is appropriate at all, the apprenticeship redesign that keeps judgment alive as agents absorb execution, the management culture that decides whether audit trails serve learning or surveillance, and the translation that lets engineering decisions be reported to a board as managed risk. This framework works at that layer. The tools underneath can be replaced. The organisational structure around them has to be built.

In most cases, what presents as tooling adoption turns out to be team capability development that happens to involve new tools.

## What this asks of you

**CTOs and engineering leaders.** Sort each AI initiative into one of the three types and govern each type on its own terms. A developer tooling pilot should not inherit the controls a customer-facing system needs, and a customer-facing system should never run on a pilot's controls.

**Engineering teams.** If adoption reaches you as a tool rollout, ask what support comes with it for changing how you work. Tools without that support tend to land as extra load.

**Coaches.** When a request arrives framed as tooling adoption, scope it as capability development before you agree the work. The rest of this framework gives you the language for that conversation.
