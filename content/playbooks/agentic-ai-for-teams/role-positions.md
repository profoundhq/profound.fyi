---
title: "Role Positions"
order: 50
updated: 2026-10-04
tags:
  - agentic-ai-for-teams
---


**Mainly for:** Engineering teams and coaches. CTOs should read the sections on junior engineers and quality, which raise decisions only leaders can make.

Agentic AI changes how every role on a team works, and the practice is still emerging. Nobody has yet written the definitive account of how roles change around agentic workflows, the equivalent of Kniberg and Ivarsson's description of Spotify's squads, drawn from what actually worked at scale.

What we can identify are the **forces** acting on each role. These are durable pressures most teams will meet, whatever its tooling, industry, or context. We cannot yet prescribe the structural answers. They will differ between organisations, and teams that copy someone else's role template without running their own experiments will repeat the cargo cult that made "the Spotify Model" a cautionary tale.

This part describes the forces, asks diagnostic questions, and names anti-patterns that are already visible. It does not define target roles. It also does not yet cover engineering managers, SRE, security, or platform roles, each of which agents also affect.

## A thinking tool: amplified, automated, and essential to learning

Under Agentic AI, the work in any role falls into three categories.

- **Amplified by AI.** Work the person still does, faster and with better inputs because agents assist.
- **Automated by AI.** Work the person should let go, because agents do it well enough and their time is better spent elsewhere.
- **Automated but essential to learning.** Work agents handle well that used to develop people. Handing it over is an efficiency gain and a capability risk at the same time.

Map your own roles through this lens instead of adopting a generic list. Most teams miss the third category, and it is where damage builds up unnoticed.

## The specification lifecycle connects the roles

However roles evolve, the specification hierarchy described in [Specification-Driven Development](/playbooks/agentic-ai-for-teams/specification-driven-development/) gives the team its main shared artefact. An artefact nobody owns drifts. As roles change, make sure every stage of the lifecycle has a named owner.

| Stage | Activity | Questions to ask |
| --- | --- | --- |
| **Surface** | Structured conversations, such as Example Mapping, that bring assumptions out through concrete examples | Who starts these? Who has the domain knowledge to challenge assumptions? Do they happen often enough for your agent-assisted pace? |
| **Specify** | Turn shared understanding into executable BDD scenarios and architectural contracts | Who writes each layer? Do the people writing specs understand the domain, or only the tooling? What happens when those are different people? |
| **Implement** | Agents generate code and TDD-level tests against the hierarchy | How much supervision does your team's current capability need? How do you know? |
| **Verify** | Confirm agent output satisfies the specs, with mutation testing and independent tests on critical paths | Who checks that agent-generated tests are not just confirming the agent's own assumptions? Is anyone looking for what the spec did not anticipate? |
| **Evolve** | Update specs when test failures, incidents, or user research reveal gaps | Who owns this? Does it happen, or do specs rot? Is spec drift a standing retrospective question? |

## Forces acting on product management

**The core pressure.** When development speed stops being the constraint, specification quality becomes the bottleneck. How well agents work depends on the product manager's ability to state intent as precise, falsifiable statements about behaviour, as opposed to aspirational narrative.

**The XP comparison.** This resembles XP's on-site customer, at a pace that may be more than any one person can sustain. Whether that comparison holds, or the specification work spreads differently in practice, is still open.

**Diagnostic questions for your team**

- Can your product manager express acceptance criteria as concrete examples with rules and edge cases, or do they write narrative requirements engineers have to interpret?
- An agent cannot ask clarifying questions mid-session. Does the specification hold enough information for the output to be correct? If not, where is the gap?
- Is specification work taking more PM time than you have? If so, do you need more PMs, or should the work be shared differently?
- Are product managers holding up delivery at the specification stage? How would you know?

**Anti-patterns already visible**

- Engineers writing the specs the product manager should own, producing specifications that are technically precise and thin on domain knowledge.
- Product managers still writing aspirational user stories while agents need falsifiable constraints, which adds a translation step that costs time and loses detail.
- Treating specification as a one-off task instead of a continuous practice that changes with production feedback.

## Forces acting on senior engineers

**The core pressure.** If agents write most of the code, a senior engineer's value lies less in implementation skill and more in architectural judgment and specification quality. Review asks whether the system expresses the right intent, at the right boundaries, with the right constraints, more than whether each line is correct.

**The review question.** At agent volume, line-by-line review is neither feasible nor useful. What replaces it is unclear. Spec review is one candidate, on the basis that a correct spec produces correct code. Contract review, which checks that boundaries and invariants hold, is another. Verifying observable behaviour is a third. Your team has to find the mix that suits its context, codebase, and risk.

**Diagnostic questions for your team**

- How much of your seniors' time goes on implementation compared with architecture and specification? How is that changing?
- When you review agent-generated code, what are you actually checking? Is that the best use of review time?
- Can your seniors state system invariants and architectural contracts precisely enough for agents to respect them, or do they live in people's heads where agents cannot reach them?
- Are seniors coaching specification quality across the team, or is that assumed to happen?

**Anti-patterns already visible**

- Seniors spending review time on generated code style instead of structure and intent.
- Architectural decisions staying implicit in seniors' heads instead of becoming contracts that constrain agent output.
- Reviewing agent-generated code as if a person wrote it, instead of developing review practices suited to machine output at scale.

## Forces acting on junior engineers

**The core pressure.** Juniors used to learn by doing the work agents now handle. Writing boilerplate teaches what it is for. Debugging teaches how systems fail. Manual testing teaches how users behave. If agents do all of that, the apprenticeship breaks.

None of this argues against juniors using agents. It means the learning pathway has to be redesigned on purpose.

**The apprenticeship hypothesis.** One candidate is XP-style pairing, where the junior pairs with an agent while a senior observes and coaches. The senior helps the junior understand why the agent made its choices, when to override it, and how to judge its output. The idea has a basis in XP pairing. Whether it works at agentic pace and scale is unproven, so treat it as an experiment with explicit success criteria.

**Diagnostic questions for your team**

- How do your juniors learn today? List the specific activities. Which ones are agents displacing?
- What have you introduced to compensate? If nothing, expect a capability gap to surface later, when today's juniors are expected to work as seniors.
- Can your juniors explain why agent-generated code is structured as it is, or only that it works?
- Do your juniors take part in specification conversations such as Example Mapping and edge-case analysis, or only work with agents at the implementation layer?

**Anti-patterns already visible**

- Treating someone who produces senior-level output with agent help as senior. The output reflects the agent's capability. Seniority is about judgment.
- Juniors accepting agent output uncritically because they lack the experience to evaluate it.
- Removing "junior work" without replacing what it taught.

**The career ladder question.** Agents shorten the time between "cannot code" and "can produce working software." They do not obviously shorten the time it takes to develop judgment, taste, and systems thinking. If so, the path from junior to senior gets longer in what matters while looking shorter in output. Build career progression around judgment, and stop counting output volume as progress.

## Forces acting on quality

**The core pressure.** QA existed as a separate verification function because of a handoff: developers wrote and testers verified. If specifications are precise enough to constrain agents, and agents generate both implementation and tests from them, the standalone verification role dissolves. The quality function survives in other places.

**Three areas where quality expertise stays essential**

*Specification quality.* Someone has to teach teams to write specs that actually constrain agents, thinking in failure modes, boundary conditions, and adversarial inputs. QA professionals already have these skills. The change is applying them to specs before the code exists.

*Eval design.* For non-deterministic systems, someone has to design the evaluation criteria: relevance thresholds, safety constraints, consistency measures, and regression baselines. This sits close to test design and asks a different question, whether the output is acceptable instead of whether it matches.

*Production observability.* Catching what the spec did not anticipate shifts from pre-deployment testing to production monitoring. Production quality signals feed back into spec updates.

**The likely trajectory.** In Team Topologies terms this is a change from an embedded function to an enabling one. An enabling team's natural course is to make itself unnecessary as other teams absorb the capability. Independent verification on critical paths, described in Specification-Driven Development, may be the part that stays, because its value depends on sitting outside the team. Saying so openly respects QA professionals more than offering "coach" as a permanent role while privately treating it as temporary.

**Diagnostic questions for your team**

- Who owns edge-case thinking on your team? Is it a named responsibility or an assumption?
- Is anyone independently validating agent-generated tests, or do they only confirm the agent's assumptions?
- Do you have evaluation criteria for non-deterministic output? Who designed them?
- Where does production quality feedback enter your specification lifecycle? If it does not, your specs are decaying.

## Forces acting on design

**The core pressure.** Agents can produce design artefacts at volume and keep a design system consistent across hundreds of screens better than people can. The designer's contribution changes from making things look right to defining what right looks like.

**The specification gap.** A BDD scenario says "when the user submits the form, the system confirms the booking." It says nothing about whether the confirmation feels reassuring, whether the error state can be recovered from without anxiety, or whether the flow fits the user's mental model. Design specifications (interaction patterns, design tokens, accessibility constraints, and annotated prototypes) form a parallel layer in the spec hierarchy that agents need as much as behavioural specs. Teams that specify behaviour and leave experience unspecified get software that works and that nobody wants to use.

**Service design is a separate force.** Service design is closer to organisation design than to visual design. It deals with systems of human behaviour, institutional constraints, and journeys across channels. Agents make this work more human.

**Diagnostic questions for your team**

- Do your agents get design specifications alongside behavioural ones? If not, what governs the experience quality of the interfaces they generate?
- Is your design system expressed as tokens and constraints agents can consume, or as guidelines that need human interpretation?
- Who judges design coherence across agent-generated artefacts?

## What this asks of you

Use this part to diagnose your own situation. It is not a blueprint. The forces are durable and the structural answers are unknown, so the right response is experiment.

**CTOs and engineering leaders.** Two decisions sit with you. Review career progression so that it rewards judgment instead of output volume. Decide openly what happens to quality roles, and tell the people in them.

**Engineering teams.** Map your own roles through the three categories, paying most attention to work that is automated but essential to learning. Work through the diagnostic questions and give every stage of the specification lifecycle a named owner.

**Coaches.** Run the change as experiments using the Improvement Kata: set a target condition for role capability, understand the current condition, find the obstacles, and test small changes. Write up what you learn. The accounts that eventually describe how roles work in agentic teams will come from practitioners doing exactly this.
