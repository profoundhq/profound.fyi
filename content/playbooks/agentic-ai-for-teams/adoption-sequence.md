---
title: "The Adoption Sequence"
order: 40
updated: 2026-10-08
tags:
  - agentic-ai-for-teams
---


**Mainly for:** CTOs and coaches. The paragraphs marked "At the team level" are for engineering teams.

Adoption should be sequenced deliberately instead of left to emerge. The sequence below adapts Bryan Finster's work on delivery improvement to Agentic AI adoption.

## Step 1: Clarify the work

Before introducing any agentic tooling, work out what the team actually does and how work flows through its system. Use value stream mapping to expose handoffs, unclear ownership, missing tests, undocumented contracts, and hidden dependencies.

This step does two jobs. It creates the baseline for judging whether agents help. Without it, you cannot tell "we feel faster" from "we deliver more value." It also surfaces the gaps in delivery discipline that must close before agents can be trusted with autonomy.

The assessment can be light. One value stream mapping session with the team, following a representative piece of work from idea to production, will surface enough. The output is a shared picture of where work gets stuck, where quality is at risk, and where practice has gaps.

**At the team level,** the same conversation names the team's current mode (solo-mediated, shared-context, pair-with-agent, or orchestrated multi-agent) and the practices it has or lacks. If work stalls in code review because agent-authored pull requests are reviewed line by line, the team lacks agent-aware code review. If everyone runs their own agent with no shared context, the team is solo-mediated by default. Naming these is the first step towards deciding whether the current mode and practices suit the work.

## Step 2: Harden the guardrails

Close the gaps from step 1 before introducing agentic tooling at scale. What to invest in depends on what the mapping found, and usually falls into two categories: engineering foundations and agentic safety.

### Engineering foundations

**Test coverage.** Coverage of critical paths good enough that incorrect agent code is caught before production. A coverage percentage is beside the point. These tests are the safety net that makes agent autonomy possible.

**CI/CD maturity.** Continuous integration that runs on every change, deployment pipelines that gate on test results, and the ability to deploy often and roll back quickly. Without these, agent-produced code has no safe route to production.

**Observability.** The ability to see what production is doing, detect anomalies, and trace problems to their source. At volume, some agent code will have subtle problems that tests miss. Observability is the second safety net.

**API contracts.** Clear, documented, versioned interfaces between services. Agents working across service boundaries need explicit contracts, and undocumented APIs break quickly at agent speed.

### Agentic safety

As agents gain autonomy, a second category of guardrail becomes essential. These are organisational decisions. Someone has to own the policy as well as the tooling.

**Sandboxing.** Agents that execute code, run tests, or touch infrastructure should run in sandboxed environments with bounded permissions. Products such as Daytona and Runloop provide container-based isolation. The organisational question is what an agent can touch and how far the damage spreads if it acts wrongly. Without an explicit decision, the agent gets whatever permissions the developer has, which for an agent running with skipped permissions means everything the developer can reach.

**Data leak prevention.** Code sent to an inference provider leaves the organisation's control. Enterprise tiers usually come with data handling agreements. Free tiers and personal accounts may not, and some providers train on free-tier inputs. The guardrail is a decision about which data may leave, through which providers, and on what contractual terms. Security and compliance own it.

**Inference provider resilience.** The inference provider is a single point of failure. If it goes down, agent-assisted work stops. During the try stage that is an inconvenience. During scale and optimise it is a delivery risk. Decide whether you need automated failover between providers, and how that fits your data handling and contract constraints. The twelve-factor principle of treating backing services as attached resources applies directly. A workflow coupled to one provider has a reliability problem.

**Prompt injection and adversarial inputs.** Agents that process external inputs, such as user data, uploaded files, or third-party API responses, can be manipulated by inputs crafted to override their instructions. This is a real risk. The guardrail is knowing which agents handle untrusted input and what validation sits between that input and the agent's context. Runtime policy frameworks, such as AWS Bedrock AgentCore policies or equivalents, constrain agent behaviour whatever the input.

**Shadow IT.** If the organisation does not provide managed agentic tooling, developers will find their own. Unsanctioned free-tier and personal-account use brings three risks: code sent to providers without data handling agreements, inputs used for model training, and an organisation that cannot audit or manage what it does not know about. Banning all use is unenforceable. The workable guardrail is a managed option good enough that nobody needs the unsanctioned one. The risk peaks during the scale stage of rollout, when broad access decisions are made.

**Model and configuration changes.** When a provider updates a model, or a team changes its agent configuration, agent behaviour changes. Treat it like a dependency upgrade. Decide what has to be checked, such as evals, a sample of recent tasks, or mutation scores, before agents work at the same autonomy again.

**Dependencies and secrets.** Agents add packages and handle credentials. Dependency scanning and secret scanning should run on every change, and the organisation should decide whether agents may add new dependencies without review.

**Licensing and ownership.** Someone has to decide the organisation's position on the licensing and ownership of generated code, and whether provider terms cover it. That decision usually sits with legal. The engineering guardrail is making sure it has been made and that teams know it.

**Audit and provenance.** Agent actions should leave durable records of what was invoked, with what inputs, producing what outputs, and changing what. Governance, incident investigation, and compliance reporting all depend on this. How much detail you need depends on regulatory context and risk appetite. Not every team needs the same tracing, but the level should be decided explicitly.

### Guardrails as trust infrastructure

Both kinds of guardrail are what make trust possible. The transition from O2 to O3 in the [maturity model](/playbooks/agentic-ai-for-teams/maturity-models/) depends on exactly this investment. An organisation that cannot state its sandboxing policy, data handling boundaries, and provider resilience position should not be giving agents unsupervised autonomy, however capable its developers are.

This step often feels like a delay, because teams want the new tools now. Without it, agents amplify whatever is already broken, and now with network access, code execution, and external API calls.

**At the team level,** while the organisation hardens its guardrails, the team can establish the practices that rest on its own agreements. Shared spec authorship, agent-aware code review, and retrospectives covering agent-authored work are available at any organisational stage, and they build the capability step 3 will start to exercise. Our working hypothesis is that running this in parallel with organisational hardening shortens the time to useful adoption considerably. We have not measured how much.

## Step 3: Ease delivery

Introduce agentic tooling in bounded, low-risk contexts with clear success criteria. Start with the least consequential code in the best-tested part of the system, and let the team build experience before widening the scope.

Measure whether the introduction changes flow metrics: cycle time, deployment frequency, change failure rate, and time to restore. If it helps, expand. If it does not, find out why before expanding.

Treat each expansion of agent scope as a hypothesis: "giving agents autonomy over X will improve Y without degrading Z." Measure, learn, and adjust.

**At the team level,** this is where the team deliberately leaves solo-mediated mode. The choice between shared-context and pair-with-agent depends on the work, the team's mix of experience, and the infrastructure now available. These bounded contexts are also where team practices first meet real conditions. A team that agreed in principle to shared spec authorship finds out whether it can sustain it under deadline pressure.

## Step 4: Accelerate

As confidence in the guardrails grows and the team becomes fluent with agents, widen agent autonomy step by step. The progression follows the individual stages: from manual approvals to skipped permissions, from one agent to several, and from IDE to terminal.

At the same time, start adapting roles and practices to the new pace. The forces on roles described in [Role Positions](/playbooks/agentic-ai-for-teams/role-positions/) become practical here. The principle throughout is to use AI to get to good before using it to go fast.

**At the team level,** acceleration is where orchestrated multi-agent work becomes viable, provided the team has the practices and the organisation has the infrastructure. If either is missing, the team will fall back to less demanding modes or fail visibly under load. This is where the bounding relationship from Maturity Models matters most. A team orchestrating multiple agents in an organisation below O3 will produce coordination failures that look like team dysfunction and are actually infrastructure shortfalls.

## The organisational rollout: try, scale, optimise

The four steps above describe the engineering readiness pathway, the technical and practice investment that makes Agentic AI safe and productive. Organisations also follow a rollout pathway in parallel, driven by procurement, cost, governance, and political will.

These pathways are independent. An organisation can be far along the rollout (everyone has an agentic subscription) and stalled on readiness (nobody has test coverage). Most adoption dysfunction lives in the gap between them.

### Try: one team, bounded scope

The organisation picks one team, ideally one with strong engineering foundations, and gives it agentic tooling. The aim is learning. The questions are mostly organisational. What policies do we need? What does procurement involve? What happens to our security position? How do we account for the cost?

Try corresponds to the clarify and harden steps. It should not end until the team has the tests, CI/CD, and observability that make agent autonomy safe. Organisations that rush past try because one team's output looked impressive skip the readiness sequence and pay for it at scale.

**Exit criteria.** The team can say what worked, what did not, and what the organisation must invest in before more teams adopt. The guardrails are evidenced. Cost per unit of work is measured. The measurement covers the team rather than individuals and runs long enough for novelty to wear off. Two to three months after adoption is a working estimate. A baseline taken before adoption makes the comparison possible.

### Scale: broad access, managed expansion

The organisation gives every developer and team agentic subscriptions. This is a procurement and infrastructure decision. Cost becomes real at this point, because inference at scale is a material expense and prices can rise. In the engagements we have seen, cost is often what stalls adoption politically even when it works technically, so plan for it.

The risk is that access outpaces readiness. Teams that skipped try get the same tools without the learning or the guardrails. Step 2 should be a gate for each team, repeated per team, instead of a one-off exercise for the organisation. Otherwise scale produces a split organisation: a few teams working safely and productively and many producing agent-authored code without the controls to catch problems.

**Shadow IT risk** peaks here. If the organisation does not provide managed access, developers will source their own, with the consequences described under agentic safety. Managed provisioning is partly a security decision.

**Exit criteria.** Every team using agents has met the guardrail requirements. Cost is tracked per team and per workstream. Managed provisioning has addressed shadow IT. Teams that are not ready have access to enablement as well as tooling.

### Optimise: precision, cost control, safety

Once broad adoption and guardrails are in place, the focus turns to optimisation. That means lowering token costs, improving agent precision through better specifications and context, hardening safety and governance, and building the tooling that makes agents effective for this codebase and domain. That tooling layer includes agents.md files, composable skills frameworks (Jesse Vincent's Superpowers is a widely used example), custom agents, and shared prompt libraries. It encodes the team's engineering standards and domain knowledge into the agent's working context. Without it, every session starts from nothing.

This is where [specification-driven development](/playbooks/agentic-ai-for-teams/specification-driven-development/) pays off most. Better specs mean fewer wasted tokens, fewer iterations, and more predictable output. Organisations that skipped specification work during try and scale find they are optimising the wrong layer.

Agentic safety also becomes pressing here. During try, a safety failure is contained within one team. During scale, organisational governance controls contain it. During optimise, the organisation is deciding deliberately how much autonomy to grant, to which agents, and where, and those decisions need policy as well as engineering controls.

**Cost and quality.** Token spend has a failure on each side. Tokenmaxxing treats consumption as productivity and buys cost without value. Token frugality starves exploration and pushes people to personal accounts. The useful question is where extra spend stops producing meaningfully better output for your work, and answering it takes measurement. Track spend per change that reaches production alongside DORA metrics and toil, and see [Open Questions](/playbooks/agentic-ai-for-teams/open-questions/) for why neither consumption nor frugality is a target.

### How the two pathways interact

| Rollout stage | Readiness requirement | Failure mode if readiness is missing |
| --- | --- | --- |
| **Try** | Clarify and harden for one team | Impressive demos and no reusable learning. The organisation scales on enthusiasm instead of evidence. |
| **Scale** | Harden for every team, including those that skipped try | Split adoption. Some teams are safe and productive and others ship unguarded agent code. Incidents in unprepared teams erode confidence in the whole approach. |
| **Optimise** | Specification-driven practice, measurement of outcomes, toil, and cost, and operational governance | Optimisation cuts tokens without improving outcomes. Safety hardening reacts to incidents instead of following policy. |

The most common organisational failure is treating the rollout as the adoption strategy and assuming readiness will follow. It does not follow on its own. Readiness takes deliberate investment at every rollout stage. Clarify, harden, ease, and accelerate describe that investment, and try, scale, and optimise describe the organisational context it happens in.

## When adoption has already gone wrong: the remediation sequence

The sequence above assumes an organisation that has not yet introduced Agentic AI at scale. Some engagements start after it has. Agent output has flooded delivery, the downstream problems DORA's findings lead you to expect have appeared, and leadership wants a way out that does not require admitting the original adoption was premature.

The remediation sequence inverts the adoption sequence in four steps. Treat it as provisional until it has been tested across several engagements.

### Stabilise before you diagnose

Teams in this state are usually firefighting instead of delivering. The first step is to reduce the rate of agent-generated change entering production until the backlog of quality problems is under control. Measuring and reorganising come later. This is a WIP limit applied to agents. People will resist on productivity grounds ("we need to ship faster"), but throughput through a constrained system rises when arrival rate falls. The organisation is already paying for the constraint. The choice is whether it pays as a visible slowdown or as hidden quality debt.

### Diagnose what broke

The standard [Readiness Diagnostic](/playbooks/agentic-ai-for-teams/artefacts/readiness-diagnostic/) asks what an organisation lacks before adoption. The remediation diagnostic asks what broke during it. It examines four things: which delivery metrics degraded and when, which team practices agent workflows displaced, what organisational learning was lost because an agent did the work, and where specification debt has built up in agent-authored code with no human-authored specification behind it.

### Restore the feedback loops before the tooling

After a failed adoption, the most effective step is usually to reduce agent autonomy, instead of adding guardrails around it. Return from autonomous operation to supervised assistance for a while. In the maturity model this is a return from O3 to O2, and it is the engineering equivalent of rolling back a bad deployment: revert first, diagnose second, redeploy third. Once the feedback loops acceleration cut are working again, with humans seeing agent output, incidents producing learning, and specifications accumulating, selective re-acceleration becomes possible.

At the team level, the parallel step is usually from orchestrated multi-agent back to shared-context, or even solo-mediated, for a period. Pair-with-agent with a senior observing is the exception, because it is already supervised and helps rebuild understanding. This lets the team rebuild the shared understanding that acceleration wore away. We expect teams that try to restore feedback loops without stepping back to a simpler mode to struggle, because the volume of agent work keeps overwhelming the repair.

### Re-adopt selectively, on evidence

Finally, reintroduce agent autonomy on the evidence-gated basis the standard sequence prescribes. The organisation has now lived through the failure, so the case for gating on evidence no longer needs abstract persuasion. That is the one advantage of engaging after a failed adoption.

Remediation is a route back to the readiness from which productive adoption becomes possible. Organisations that try to fix a failed adoption with more sophisticated tooling risk making things worse. Those that reduce autonomy for a while, restore their feedback loops, and re-adopt on evidence can recover both capability and confidence.

The [Recovery Playbook](/playbooks/agentic-ai-for-teams/artefacts/recovery-playbook/) expands this sequence into named interventions, time-boxes, and entry and exit criteria, along with common resistance patterns.

## What this asks of you

**CTOs and engineering leaders.** Make step 2 a gate that every team passes, and plan for inference cost before you scale access. Build the business case on toil, measured before and after, and refuse token leaderboards and token quotas alike. If rollout is ahead of readiness in your organisation, the remediation sequence and the [Recovery Playbook](/playbooks/agentic-ai-for-teams/artefacts/recovery-playbook/) are the route back.

**Engineering teams.** Map your own value stream as step 1 describes, and agree your team practices while the organisation hardens its guardrails. You do not need to wait for permission to improve how you specify, review, and learn.

**Coaches.** Run the [Readiness Diagnostic](/playbooks/agentic-ai-for-teams/artefacts/readiness-diagnostic/), which carries step 1 across a whole organisation. Facilitate the value stream mapping and keep the two pathways in view. The most common failure you will see is rollout running ahead of readiness. Name it early, with evidence from the mapping.
