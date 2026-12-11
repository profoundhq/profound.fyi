---
title: "Maturity Models"
order: 30
updated: 2026-10-04
tags:
  - agentic-ai-for-teams
---


**Mainly for:** CTOs, engineering teams, and coaches. Each of the three dimensions has a primary reader. Leaders own organisational maturity, teams own their modes and practices, and individuals own their own stage, often with a coach's help.

Agentic AI adoption happens at three levels that interact without being the same thing: the individual practitioner, the team, and the organisation. A highly capable developer using agents in an immature organisation is a liability. A mature organisation with inexperienced developers is an opportunity. The team sits between the two. Most of the practical work of adoption happens there, and many failures that look individual or organisational turn out to be team failures.

To keep the two scales apart, the framework writes individual stages as I1 to I11 and organisational stages as O1 to O8. Team modes have names and no numbers.

The individual stages are adapted from Steve Yegge's "Evolution of the Programmer" and Daniel Jones's "11 Stages of Agentic Coding" and reframed for organisational readiness. The team level is descriptive rather than progressive, in the same spirit as Team Topologies' team types and interaction modes.

## Individual adoption: eleven stages

Developers adopt agentic tooling through increasing trust and autonomy. Not everyone follows the sequence in order, but the stages are recognisable.

The eleven stages run from non-agentic tool use to building custom orchestration systems. I1 to I3 are pre-agentic. The developer controls the AI directly and it takes no autonomous action. I4 is where agency begins. The AI proposes multi-step actions and the developer starts to supervise as well as author. The distinction matters. Developers working at I1 to I3 are using AI-assisted development, and the challenges, risks, and requirements change in kind from I4 onward.

**I1: Copy and paste from a chat app.** The developer uses ChatGPT, Claude, or similar as an external reference and copies snippets into the editor. The AI replaces a search engine.

**I2: AI code completions.** The developer accepts or rejects line-level suggestions from Copilot or similar. The AI works inside the editor with no agency.

**I3: Non-agentic IDE features.** Inline chat, code explanation, and refactoring suggestions. The AI sees more than the current line, takes no autonomous action, and the developer drives every interaction.

**I4: Agentic IDE, narrow pane, manual approvals.** An agent works in a sidebar or secondary pane. It can propose changes across files, and every action needs explicit approval. The developer's own code stays the main focus.

**I5: Agentic IDE, agent as main focus, manual approvals.** The agent occupies the main working area. The developer reviews and approves proposed changes instead of writing code directly, and keeps a veto over every step.

**I6: Terminal agent, manual approvals.** The developer switches from IDE-based to terminal-based agents such as Claude Code. The agent works across the whole project, and manual approvals still gate every action.

**I7: Terminal agent, skip permissions.** The developer lets the agent act autonomously within the project and reviews output instead of approving each step. This is the first stage where engineering discipline is non-negotiable. Without strong tests, CI/CD, and observability it is reckless.

**I8: Multiple terminal agents, skip permissions.** The developer runs several agents at once across different parts of the codebase or different tasks, and coordinates between them.

**I9: Background agents with notification.** Agents run independently and report results. The developer no longer watches continuously, so guardrails have to be dependable.

**I10: Using a software factory.** The developer works inside a structured multi-agent framework where specialised agents handle different phases of the lifecycle. Humans check in between phases and execution within each phase is autonomous.

**I11: Building software factories.** The developer designs and builds custom orchestration systems. Steve Yegge's Gas Town is a working public example.

### Tiers

The eleven stages group into five tiers. The first is pre-agentic and the other four describe deepening agency.

**Pre-agentic (I1 to I3).** The developer does all the work and the AI offers suggestions, completions, and explanations. Nothing is delegated. Most developers and organisations work here, and it needs few of the guardrails later tiers demand. Calling it agentic adoption is premature, and its organisational risks are correspondingly lower.

**Supervised agentic (I4 to I6).** The AI proposes autonomous actions, such as changes across many files or project-wide refactors, and a human approves each one. Trust grows inside explicit approval gates. Engineering foundations start to matter here, because a carelessly approved proposal can affect far more than one line.

**Autonomous agentic (I7 and I8).** The developer delegates execution and reviews output. This needs real confidence in the guardrails. For many developers and teams it is the most consequential transition, because the organisation's engineering maturity becomes the limit on safe adoption.

**Orchestrated agentic (I9 and I10).** The developer directs several agents, by hand or through pre-built tooling, and spends their time on direction, evaluation, and exceptions.

**System-building (I11).** The developer builds the orchestration layer itself for their own context.

### The critical transition

The most important transition runs from supervised to autonomous, from manual approvals to skipped permissions. Many individuals stall here, and most organisations should focus their enablement effort here.

Skipping permissions safely needs three things: test coverage that catches agent errors before production, CI/CD that gates deployment on those tests, and observability that detects what tests miss. Without all three, skipping permissions is gambling. With all three, it is a reasonable extension of trust based on engineering evidence.

## Team level: modes and practices

Teams have properties that individuals and organisations lack. A team of capable developers can still fail if it has not worked out how to coordinate agent use, share context, or run retrospectives on agent-authored work. A less experienced team with strong team practices can outperform a stronger one that works as a loose group of individuals.

The team level deliberately has no stage ladder. Teams do not mature in a straight line the way individuals progress through stages, and a capable team may work in different modes for different kinds of work. The framing is descriptive.

### Team agentic modes

Four modes describe how a team relates to its agents. A team may use different modes for different work streams, and switching mode is a choice. It is not an achievement.

**Solo-mediated.** Each person runs their own agent. The team coordinates through pull requests, standups, and code review, and there is no shared agent context. Any team can work this way, the coordination overhead is familiar, and the organisational requirements are minimal.

**Shared-context.** The team maintains a shared substrate for its agents: a shared CLAUDE.md or equivalent, the spec hierarchy, a prompt library, and architectural context. People still invoke agents individually, and the agents work from a common base that reflects the team's understanding. The team has to agree what belongs in the shared context and keep it current.

**Pair-with-agent.** The agent joins pair programming as a third party. Two humans and an agent, or a junior with an agent under a senior's eye, become the unit of work. This is the XP response to the apprenticeship problem described in [Role Positions](/playbooks/agentic-ai-for-teams/role-positions/), named here as a team mode. It suits teams with mixed experience.

**Orchestrated multi-agent.** The team runs several agents in parallel against a shared spec hierarchy, with explicit coordination: work partitioning, merge protocols, shared state, and review queues. The team spends most of its time orchestrating agents and reviewing output. This is the mode most constrained by organisational infrastructure.

### Team agentic practices

Six practices describe good team-level agentic work. The list is not exhaustive, and the practices apply across modes.

**Shared spec authorship.** The team writes its specification hierarchy (OpenAPI contracts, BDD scenarios, and TDD tests) together, and no individual owns it. Its quality reflects what the team agrees.

**Agent-aware code review.** Review concentrates on spec adherence, architectural coherence, and system-level consequences. Reviewers ask whether the change expresses the right intent before asking whether the code is correct.

**Retrospectives covering agent-authored work.** The team's improvement cycle includes agent-assisted outcomes. Where did agents help? Where did they mislead? What should change in the specs, prompts, or shared context? This is how individual agent interactions become team learning.

**Coordinated agent invocation.** The team agrees when and how agents run: who runs what against which part of the codebase, how parallel work is merged, and how conflicts are resolved. Without these agreements, orchestrated multi-agent work turns into conflicting branches and overwritten changes.

**Shared context stewardship.** Someone, or a rotating role, maintains the shared agent context. CLAUDE.md files, prompt libraries, spec fragments, and architectural decision records are treated as first-class team artefacts.

**Apprenticeship pairing.** Juniors pair with agents while a senior observes. The senior helps the junior understand why the agent made its choices, when to override it, and how to evaluate its output. This is how judgment passes on now that agents have taken over the boilerplate and routine debugging that used to teach it.

## Organisational maturity: eight stages

Individual stages track how a developer relates to agents and team modes describe how a team coordinates. Organisational maturity tracks whether the organisation can support that adoption and benefit from it.

O1 is pre-agentic. At O2, agents are in use but every action needs human approval, the organisational counterpart of the supervised tier. O3 is where agents first act autonomously within a bounded scope. Governance, safety, and readiness needs differ at each step.

**O1: Minimal or no AI.** Autocomplete and occasional chat questions. AI is a novelty, and the organisation has no stance on its use.

**O2: Supervised AI assistant.** Agents are in use and every action needs human approval. Friction is high and trust is limited. Any policies on AI use are mainly restrictive.

**O3: Trusted AI partner.** Permissions are relaxed. Agents work autonomously within a bounded scope and humans review output instead of each step. The organisation has started building guardrails that create trust as well as restrict use.

**O4: AI-first workflow.** Agents do most of the work in specific domains. People review changes, set direction, and assure quality, and organisational processes start to adapt to agent-speed output.

**O5: Single autonomous agent.** An agent runs end to end with full autonomy in a bounded domain, with or without human review. This needs strong guardrails, observability, and clear escalation paths.

**O6: Multi-agent parallel.** Several agents run concurrently across workstreams. Teams coordinate agent output instead of doing the work directly. Governance has to cover agent-to-agent interaction as well as human-to-agent interaction.

**O7: Agent fleet management.** Ten or more agents, coordinated by hand. The organisation reaches the limits of human orchestration, and governance, observability, and coordination become capabilities in their own right.

**O8: Custom orchestration.** The organisation builds its own orchestration layers. Agents manage agents, and the operating model is redesigned around AI-native workflows.

### The critical stall

In our experience, most organisations believe they are at O3 or O4 when the evidence puts them at O1 or O2. This is an observation from engagements, not a measured result. Where it holds, the gap is itself diagnostic. Organisations that overestimate their maturity usually lack the measurement to know where they are.

The critical stall sits between O2 and O3, from supervised to trusted. Crossing it takes engineering evidence (tests, observability, and deployment controls) that most organisations lack. The work is mainly engineering enablement.

It follows the same pattern as the shift from manual change advisory boards to automated change approval. In both cases the organisation replaces human judgment as the gate with engineering evidence as the gate, and trusts the pipeline to say whether a change is safe. DORA's research found that high performers using peer review and automated pipelines in place of CABs achieved better change failure rates. O2 organisations require approval for every agent action for the same reason low performers require a CAB for every deployment. They lack the controls that would make the approval unnecessary. The investment goes into building those controls, the tests, observability, and deployment gates that make the human gate redundant.

Theory of Constraints gives a second reason why the transition from O2 to O3 matters so much. Eliyahu Goldratt showed that improving any step other than the binding constraint does not raise throughput, and can lower it by pushing more work into the bottleneck. Code generation is rarely the binding constraint in software delivery. Testing, review, integration, deployment approval, and production learning usually are. Accelerating code generation upstream of those constraints raises the arrival rate at each of them. Queues lengthen, batches grow, and quality leaks. This is a plausible mechanism behind DORA's amplifier finding: AI speeds up a step that was never the constraint, and every real constraint gets worse. The [Readiness Diagnostic](/playbooks/agentic-ai-for-teams/artefacts/readiness-diagnostic/) exists for this reason. Before adding agents to a delivery system, find and relieve its binding constraints. Otherwise we expect the intervention to do active harm, and the harm to grow with use.

## How the three dimensions interact

The first interaction is between individual and organisational stage. An I8 developer in an O2 organisation is a liability, because they work faster than the organisation's guardrails can support. An I2 developer in an O5 organisation is an opportunity, because the infrastructure exists to support their growth.

Adding the team dimension shows two further interactions and one bounding relationship.

**Teams mediate between individuals and the organisation.** A team of I6 developers in an O4 organisation can choose any of solo-mediated, shared-context, or pair-with-agent, provided it has built its own practices. The same people in the same organisation, working as individuals without team agreements, will fall back to solo-mediated and use less of the capability available to them. We expect this failure to be common. Organisations that invest in infrastructure without investing in team coordination get less adoption than their infrastructure would allow.

The reverse case also happens. An I11 developer running a custom orchestrator such as Gas Town inside an O2 organisation produces far more code than team review and deployment controls can absorb. Here individual capability outruns organisational containment. Our expectation is that the code will reach production faster than incidents can produce learning, and the organisation will spend the next quarter cleaning up.

**Organisational infrastructure bounds team capability.** Some modes and practices are open to any team whose organisation permits agent use at all. Solo-mediated and shared-context modes fall in this group, as do agent-aware code review and retrospectives on agent-authored work. Orchestrated multi-agent mode needs infrastructure a team cannot provide for itself: CI capacity, merge tooling, observability, a compute budget for parallel sessions, and clear policy on what agents may do. Coordinated invocation needs CI that can handle the volume. Shared context stewardship needs clarity on what belongs in the shared context and who owns it.

Put plainly, modes and practices that depend on infrastructure the team cannot provide are bounded by organisational maturity. Those that rest on the team's own agreements are not. A team can adopt shared spec authorship at any organisational stage. It cannot run orchestrated multi-agent work at O2.

This matters because it predicts a misdiagnosis. A team that tries orchestrated multi-agent work in an O2 organisation will fail, and the failure will look like "the team can't coordinate." The cause is missing infrastructure. Coaching or reorganising the team will not fix it, and the organisation has to reach O3 before the mode is available at all.

**The diagnostic question has three parts.** Where is the gap? If individuals are ahead of the team's modes and practices, invest in team coaching and explicit agreements. If the team is at the limit of its current mode and wants a more demanding one, check the organisational infrastructure supports it before investing in team capability. If the organisation is ahead of both, invest in enablement and team practices before adding infrastructure the team will not yet use.

## What this asks of you

**CTOs and engineering leaders.** Place your organisation on the eight organisational stages using evidence, such as test coverage on critical paths, pipeline gating, and observability, and set aside how far along it feels. If you are at O2, your next investment is the engineering controls that make O3 safe. More tooling will not help yet.

**Engineering teams.** Name the mode you are working in today and check yourselves against the six practices. Three of them depend only on your own agreements: shared spec authorship, agent-aware code review, and retrospectives on agent-authored work. You can start those this week, whatever stage the organisation is at. The [Team Starter](/playbooks/agentic-ai-for-teams/artefacts/team-starter/) gives you sessions to run.

**Coaches.** Use the three-part diagnostic question before choosing an intervention. When a team struggles to coordinate agents, check whether the organisation has the infrastructure that team's chosen mode needs. Coaching cannot fix an infrastructure shortfall, and leaders need to hear that from you.
