---
title: "Open Questions"
order: 80
updated: 2026-10-08
tags:
  - agentic-ai-for-teams
---


**Mainly for:** Everyone, and especially coaches and teams running experiments that could answer these questions.

A credible framework says what it does not yet know. The questions below are open. The framework has positions on most of them, and those positions are hypotheses.

## Does Agentic AI change team topology?

Team Topologies organises teams as stream-aligned, platform, enabling, and complicated-subsystem. The question is whether Agentic AI changes the best arrangement.

One hypothesis runs as follows. If agents can do the work a platform team's API does, platform teams shrink or change focus. If agents take boilerplate off a stream-aligned team, its cognitive load drops and it can own a broader domain. If agents embody practices that enabling teams used to teach, enabling teams coach instead of teaching.

The counter-hypothesis is that agents add cognitive load of their own (learning to work with them, reviewing their output, and managing their configuration) that offsets the savings. Team boundaries should still follow human cognitive load. Agents change what that load consists of, and may not change how much of it there is.

The team modes in [Maturity Models](/playbooks/agentic-ai-for-teams/maturity-models/) complicate this further. Solo-mediated, shared-context, pair-with-agent, and orchestrated multi-agent cut across the Team Topologies team types. A stream-aligned team and a complicated-subsystem team might both pair with agents, for different reasons and with different practices. Is team mode a design variable independent of team type, or do the two constrain each other? Orchestrated multi-agent work may not suit complicated-subsystem teams, for instance, if coordinating agents around specialist knowledge costs more than the parallelism saves.

This needs investigating in real engagements.

## Does Agentic AI change cognitive load boundaries?

Team Topologies applies cognitive load theory to argue that teams should own domains small enough to hold in their heads. If agents can hold more context than people, do the boundaries change?

Possibly. The relevant load may be understanding the domain, users, stakeholders, and constraints more than understanding the code. Agents help with the code and much less with the rest. If domain complexity limits team scope, agents leave the boundaries where they are.

## Does Agentic AI change interaction modes?

Team Topologies defines three interaction modes: collaboration, X-as-a-service, and facilitating. If agents mediate between teams, for example one team's agent calling another team's API, does the mode change?

This connects to contract-driven design. With explicit, versioned contracts, agents can handle X-as-a-service interactions on their own. Collaboration and facilitating depend on human judgment about context, politics, and relationships, and probably stay between people.

## What happens to the junior pipeline across the industry?

[Role Positions](/playbooks/agentic-ai-for-teams/role-positions/) looks at apprenticeship within one team or organisation. The industry-level question is larger. If every organisation cuts junior learning opportunities at the same time, where will the next generation of senior engineers come from? No single organisation can solve this collective action problem, and every organisation should know it exists.

## Can spec evolution capture tacit knowledge?

[Specification-Driven Development](/playbooks/agentic-ai-for-teams/specification-driven-development/) positions the specification hierarchy as the team's memory, the durable record of domain understanding that outlives individual agent sessions. Specifications capture explicit knowledge. Tacit knowledge, the intuition from experience, the sense that something is about to go wrong, and judgment that cannot be reduced to rules, is by definition not in them.

Can spec evolution gradually encode tacit knowledge by surfacing the assumptions behind decisions as they are made? Or is there a residue that only ever lives in human judgment? The answer matters most in healthcare, finance, and safety-critical systems, where the gap between explicit and tacit knowledge can separate a safe decision from a catastrophic one.

## Does requirements independence make test-authorship independence unnecessary?

If the top two layers of the hierarchy are human-written and pinned, and every implementation is scored against them, it may matter less whether the same agent writes both tests and code. If so, the hierarchy simplifies. If not, independent test authorship stays a separate condition. Adrian Cockcroft's retort experiments suggest the first route is workable. They do not settle the question, and it needs testing in practice.

## Are executable exemplars a distinct artefact type?

Teams sometimes keep a spike as a reference implementation that agents copy from. It is neither a declarative contract nor a test. It may be a fourth kind of artefact in the hierarchy, or it may be a fragile stand-in for a specification nobody wrote.

Some published playbooks go further and treat generated prototype code as the design specification itself. The framework argues against this (a position). Code that serves as its own specification leaves nothing independent to check it against, so every later change can only be compared with what the code already does. Whatever the answer to this question, an exemplar sits beside the declarative layers and does not replace them.

## How do you measure whether adoption is working?

This is harder than it looks, because the evidence base is weak and the obvious metrics mislead.

### The evidence problem

Most published studies of AI-assisted development come from two places: LLM providers measuring their own products, and early adopters reporting on their own decisions. Both have obvious incentives. Provider-funded studies consistently report gains. Independent studies and practitioner reports are mixed, with some showing small improvements, some no change, and some quality losses that cancel out the speed gains. Check who owns the measuring instrument as well as who ran the study. A vendor measuring its own product with a measurement platform it owns is grading itself, however careful the method. Even the strongest broad evidence, such as DORA's 2025 report, rests mostly on self-reported survey data and comes from an organisation linked to a tooling vendor.

The framework takes no position on whether Agentic AI speeds up delivery in general, because that question is too broad to answer usefully. The useful question is narrower: is it improving delivery outcomes for this team, in this context, on these foundations? Answering it takes local measurement. Industry benchmarks cannot answer it.

### What to measure

**DORA metrics** are the starting point: deployment frequency, lead time for changes, change failure rate, and time to restore service. They are team-level, outcome-based, and well validated. Agentic AI may change what they mean. Deployment frequency might rise sharply while change failure rate also rises, because the team runs more experiments, or because agent code introduces subtle defects faster than review can catch them. Whether that trade is acceptable depends on risk appetite and how fast feedback arrives. Read the four metrics together as a system.

**Pair every speed figure with a quality figure.** Never report a gain in throughput or cycle time without the change failure rate or revert rate for the same period and the same work. A speed figure on its own cannot distinguish faster delivery from faster accumulation of defects. Watch the denominator as well. If agents split work into smaller tickets or pull requests, cycle time falls and throughput rises with nothing delivered sooner. Compare like with like, or measure lead time from idea to production instead.

**Cognitive load,** and whether it is shifting as well as falling. Agents may reduce implementation load while raising review, specification, or coordination load. A team that reports lower load overall and cannot explain what its agents are doing has swapped visible load for hidden risk.

**Specification health.** Are specs accumulating knowledge or decaying? Do incidents produce spec updates? Is the lifecycle running, or has it withered because agents cope well enough without precise specs most of the time? Specification health is an early indicator of whether the team is building durable capability or quietly accumulating debt.

**Toil, on both sides.** Toil is manual, repetitive work that produces nothing lasting, such as hand-run releases, environment fixes, flaky test reruns, and repeated support queries. Reducing it is the strongest basis for a business case, and it is easy to measure badly. Agents can remove implementation toil and create review, triage, and spec-maintenance toil, so count both. Take a baseline before adoption, because toil cannot be measured after the fact. Prefer time in queue, rework, and ticket data to surveys. Finally, say what the reclaimed time is for. Freed time becomes value only when it goes to work that matters, and a business case that leaves this unsaid will be read as a plan to cut headcount.

**Psychological safety around agent failures.** Can the team raise problems with agent output without blame? If agent defects are pinned on whoever invoked the agent, people will stop reporting them and the organisation will lose its learning signal.

### What not to measure

**Lines of code, commit counts, or any volume metric.** These are vanity metrics anywhere, and actively misleading when an agent can write thousands of lines in minutes. Merged pull requests per engineer belongs here when it is a target. A mandate to raise it will usually succeed whether or not delivery improves, so the number alone cannot show which happened.

**Token consumption, in either direction.** Token spend is a cost concern. High spend might mean waste, such as poor specs that need many iterations, or investment, such as thorough exploration of a hard problem. Low spend might mean efficiency or under-use. Spend alone cannot tell you which.

Two opposite failures follow from treating it as more than a cost.

*Tokenmaxxing* treats token consumption as a sign of productivity, sometimes with leaderboards that rank people by usage. The term spread during 2026. It rewards running more agents, writing longer prompts, and automating for the sake of consumption, and it produces cost without value. It is Goodhart's law applied to agents.

*Token frugality* treats spend as the thing to minimise, through budgets, quotas, or pressure to use smaller models. It starves exploration, pushes people towards personal accounts outside the organisation's data agreements, and can make the cost per token look good while the cost per working change rises.

Both manage an input instead of an outcome. Track spend per change that reaches production, alongside DORA and toil, and set no individual token targets in either direction.

**Agent-provenance percentage of commits.** The share of commits written or largely generated by agents is appealing and contested. One view is that it shows how the codebase is being produced, which helps target risk assessment and review. The other is that developers are responsible for every commit however it was produced, that agent assistance is autocomplete at a larger scale, and that tracking provenance creates a false distinction that weakens accountability.

Both views have merit. The framework's current position is that provenance is useful as a diagnostic input for understanding how the codebase is produced, and misleading as a performance metric, because a higher or lower share is not better or worse in itself. If you track it, use it for risk, such as directing review effort towards agent code in critical paths, and keep it off productivity dashboards.

### The deeper measurement question

Are you measuring agent productivity or team capability? They differ. A team producing more code with agents while understanding less of its system has become less capable, however good the output metrics look. Track both: output metrics such as DORA, and capability indicators such as specification quality, how cognitive load is distributed, apprenticeship health, and whether feedback loops are intact.

Team-level measurement is where the framework's diagnostics are strongest, because most dysfunction shows up at team level first. One developer's agent productivity can look excellent while the team's integration quality falls, review queues grow, and specification debt mounts. Measuring only individuals misses the system effects that decide whether adoption works.

## What does board-level communication of AI delivery risk look like?

The maturity model and adoption sequence produce outputs engineering leaders can read. Boards, audit committees, and investors need something else. In regulated sectors, and anywhere AI adoption is a board-reported strategic initiative, that translation is essential.

The framework's answer is an underwriting pack, a short, standard document that expresses AI delivery risk in terms governance functions already use. Its working hypothesis is that the pack needs five parts. The first states the organisation's position on the three-dimensional maturity model, with evidence. The second lists the engineering controls in place at that stage and the gaps against the controls the next stage requires. The third is a risk register in familiar categories (operational, financial, reputational, and regulatory) translated from the engineering failure modes the framework identifies. The fourth is an escalation policy setting out which kinds of agent activity need which level of human approval, modelled on the change-approval matrices boards already know. The fifth is a measurement commitment naming the delivery, toil, and cost measures reported to the board each quarter and the thresholds that trigger review.

The [Readiness Diagnostic](/playbooks/agentic-ai-for-teams/artefacts/readiness-diagnostic/) is designed to produce the pack's evidence as a by-product, so no separate engagement is needed. During a recovery, the [Recovery Playbook](/playbooks/agentic-ai-for-teams/artefacts/recovery-playbook/) produces it instead. The open question is whether that holds in practice.

The [Underwriting Pack](/playbooks/agentic-ai-for-teams/artefacts/underwriting-pack/) is a first version with a template, a worked example, and usage notes. Whether its structure holds across engagements in different regulatory contexts stays open until it has been used in the field.

A related question, raised by the second wave of agentic tooling, is what remains uncommoditised. The framework's earlier position was that tooling commoditises technical execution and that differentiation lives in the organisational layer. That needs sharpening. Platforms such as re:cinq's Lore now ship basic forms of governance: per-repository approval gates that let teams refuse agent activity, per-call cost attribution by task type and repository, audit trails written to durable storage, and bounded escalation loops that hand over to a person when agent self-correction fails. These descriptions come from the platform's published architecture and have not been independently tested. If they hold, governance fragments are now built into infrastructure, and treating governance as entirely outside the tooling layer is no longer accurate.

What remains uncommoditised is governance as a coherent system. That covers the link between engineering controls and DORA-based delivery metrics, the apprenticeship redesign that keeps judgment alive as agents absorb execution, the Theory X and Y diagnosis that decides whether an organisation can use its audit trails for learning, and the board-facing translation the underwriting pack provides. A platform can ship an approval gate. It cannot ship the conversation that produces the policy the gate enforces, the readiness assessment that makes the policy fit the organisation's actual maturity, or the framing that lets the board read the policy as risk management. Tooling now provides governance building blocks, and they only become coherent inside an organisational structure that someone has to build. That is the work this framework addresses, and the underwriting pack is one of the ways it becomes legible outside engineering.

## Who owns the agent platform?

Sandboxing, provider failover, shared context servers, compute budgets, and audit storage are shared infrastructure. In Team Topologies terms they look like platform work, and DORA's 2025 research links quality internal platforms to better results from AI. The framework does not yet say whether an existing platform team should own them, whether they need a new team, or whether some belong with security. Organisations are answering this now, mostly by default.

## What does agentic adoption mean for legacy code?

The framework assumes teams can write specifications and tests before agents work on the code. Most organisations have large codebases with neither, and that is often where leaders most want agents to help. Characterisation tests that record current behaviour before any change are one likely starting point. Whether agents can safely help write those tests, given the verification problems in Specification-Driven Development, is open.

## How should organisations talk to their people about agents and jobs?

Boards may read agent adoption as a chance to reduce headcount, and engineers may fear the same. The framework argues for redesigning apprenticeship and spending reclaimed time on more valuable work, but it does not yet say how leaders should handle the conversation, what to commit to, or how hiring plans should change. Leaders face this question before almost any other.

## Does any of this hold in the field?

The framework's artefacts, including the Underwriting Pack and the Recovery Playbook, are drafted from the framework's own logic and from adjacent practice. None has yet been used across several independent engagements. Its numbers, time-boxes, and sequences are working estimates until that happens, and the framework will change as field evidence arrives.

## What this asks of you

These questions will be answered in practice by the people doing the work. If you are a leader, team, or coach whose experience bears on any of them, please share what you find through profound.fyi. Findings that contradict the framework are the most useful kind.
