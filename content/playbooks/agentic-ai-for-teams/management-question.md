---
title: "The Management Question"
order: 60
updated: 2026-10-04
tags:
  - agentic-ai-for-teams
---


**Mainly for:** CTOs and engineering leaders. Coaches will find it useful when management culture is the obstacle.

Agentic AI does not change which management philosophy is right. It makes it much harder to claim one while practising another.

## Theory X and Theory Y as a forcing function

McGregor's Theory X assumes people are inherently lazy, need control, and will not take initiative unsupervised. Theory Y assumes people are self-motivated, seek responsibility, and do well with autonomy. Most knowledge-work organisations say they practise Theory Y. Many practise Theory X under the names of accountability frameworks, performance management, and transparency initiatives.

Agentic AI exposes the gap. Instrument everything an agent does, every call, decision, and output, and you have also instrumented the people working alongside it. The transparency that makes AI auditable makes human work measurable in ways that feed Theory X instincts.

So the question is whether your management culture can handle the transparency Agentic AI creates without sliding into surveillance and control.

If you already practised genuine Theory Y, with real autonomy, a focus on outcomes, and trust, Agentic AI extends it. The team becomes more capable, the manager concentrates on removing obstacles and setting direction, and the transparency serves learning.

If you practised Theory X under a Theory Y label, Agentic AI gives you better surveillance tools and exposes the contradiction. The manager can now see how much each developer produces, what the agents are doing, and where time goes. The temptation to use that data for control is strong, and developers will feel it.

The same dynamic plays out within teams. A team using shared-context or orchestrated multi-agent modes makes its internal coordination more visible than solo work does. Whether team members use that visibility to learn from each other or to watch each other is a question of team culture, and it usually mirrors the organisation's. The organisation sets the conditions, and teams decide the day-to-day practice.

## Governance without engineering foundations is performative

You cannot govern what you cannot observe. Most AI governance frameworks assume engineering capabilities many organisations lack: observability, contract-driven design, automated testing, and deployment controls. Without them, governance is policy without enforcement, a document describing how things should work in an organisation that cannot check whether they do.

Governance and engineering enablement therefore have to advance together. Governance that outpaces engineering produces compliance theatre. Engineering that outpaces governance produces unmanaged risk.

These are the governance capabilities that matter for Agentic AI in development teams.

**Observability of agent actions.** What did the agent do, what code did it produce, and what decisions did it make? If you cannot answer after the fact, you cannot govern agent use.

**Contract-driven design.** Clear, versioned, enforced interfaces between services. Agents without explicit contracts find and exploit implicit assumptions in ways that are hard to detect and expensive to fix.

**Automated quality gates.** Tests, linting, security scanning, and deployment controls that stop bad agent code before production. They have to be automated, because agents produce more code than people can review. They run on every change regardless of who or what wrote it. The pipeline checks quality and ignores authorship.

**Audit trails.** Who asked the agent to do what, when, and with what result? The purpose is to trace a production problem to its origin, whether that was a human decision or an agent action. At minimum, every commit should record whether an agent assisted and which one. Git commit metadata can carry this without changing anyone's workflow. Regulated environments may need more, such as the full agent session log linked to the resulting commits and available to compliance. After an incident the question is what happened and why. Who was slacking is the wrong question, and audit trails built to answer it will damage the culture they are meant to support.

## Governance maturity tracks organisational maturity

An organisation at O2 (supervised AI assistant) needs little governance beyond a published agent-use policy, its existing code review, and CI. From O3 (trusted AI partner), it needs observability of agent actions, automated quality gates, and audit trails. By O5 (single autonomous agent), it needs all of the capabilities above. Match governance investment to the autonomy you grant agents. Over-governing early adoption creates friction that kills experimentation, and under-governing advanced adoption leaves risk unmanaged.

## What this asks of you

**CTOs and engineering leaders.** Before you collect agent audit data, decide and publish what it will be used for and what it will never be used for. Match governance to the autonomy you actually grant, and build the engineering controls before you write the policy.

**Engineering teams.** If agent telemetry starts appearing in performance conversations, raise it. The framework is clear that audit trails exist for tracing incidents, and a team that feels watched will stop reporting agent failures.

**Coaches.** Use the Theory X and Theory Y question to bring the gap between stated and practised management culture into the open. It is usually easier to discuss through agent telemetry than head on.
