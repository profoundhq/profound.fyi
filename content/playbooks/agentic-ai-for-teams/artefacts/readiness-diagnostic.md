---
title: "Readiness Diagnostic"
order: 105
section: artefacts
updated: 2026-10-08
tags:
  - agentic-ai-for-teams
---


**Mainly for:** Coaches who run it, CTOs and engineering leaders who sponsor it and act on it, and engineering teams who take part.

## What this is

The readiness diagnostic answers three questions before an organisation gives agents more autonomy.

1. Where does the organisation actually stand on the three dimensions of [Maturity Models](/playbooks/agentic-ai-for-teams/maturity-models/)?
2. What is the binding constraint in its delivery system, the place where faster code generation would make things worse?
3. Which controls are in place, which are missing, and which gaps matter most for the next stage?

It is the first step of [The Adoption Sequence](/playbooks/agentic-ai-for-teams/adoption-sequence/) carried out across an organisation. Its findings feed the [Underwriting Pack](/playbooks/agentic-ai-for-teams/artefacts/underwriting-pack/), set priorities for the guardrail work in step 2, and give each team a starting point for the [Team Starter](/playbooks/agentic-ai-for-teams/artefacts/team-starter/).

## When to use this

Use it when an organisation is about to adopt agents, is partway through adoption and wants to extend agent autonomy, or needs to report AI delivery risk to a board for the first time.

Do not use it when:

- Agent-authored changes are already causing incidents and leadership has lost confidence. Stabilise first, then diagnose what broke, using the [Recovery Playbook](/playbooks/agentic-ai-for-teams/artefacts/recovery-playbook/). That diagnostic looks for damage. Its step 2 borrows lenses 3 and 4 from this one to look for gaps as well.
- Leadership wants a score to announce. The diagnostic produces evidence and decisions. If the sponsor wants a number for a slide, have that conversation before you start.
- A single team wants to improve its own practice. The Team Starter is lighter and needs no sponsor.

## The evidence rule

[Maturity Models](/playbooks/agentic-ai-for-teams/maturity-models/) notes that organisations often believe they are further along than they are. A diagnostic built on self-assessment will reproduce that gap, so this one runs on a single rule.

**A control counts as in place only if someone can show it working on a real change from the last month.** "We have observability" is a claim. A dashboard that traced last week's incident to the change that caused it is evidence. If nobody can show it, record it as a gap. If nobody knows, record that too, because not knowing is itself a finding about visibility.

The rule will feel harsh. Apply it anyway. The Underwriting Pack depends on it, because a board pack built on claims will fall apart the first time someone asks a follow-up question.

## Who takes part

- **Sponsor.** A CTO or head of engineering who commissions the diagnostic, opens doors, and commits to hearing the findings in full.
- **Facilitator.** A coach, internal or external, who runs the sessions, applies the evidence rule, and writes the report.
- **Teams.** Two to four teams chosen to represent the range of work, including at least one that is struggling. Choosing only the best teams produces a flattering and useless result.
- **Specialists.** Whoever owns the pipeline and platform, security, data protection, and, in regulated organisations, compliance. Most of the agentic safety lens depends on them.

## The six lenses

Work through all six. Each lens has questions, the evidence that answers them, and what to record. The lenses follow the framework, so each one points to the part that explains why it matters.

### Lens 1: Scope

*Why it matters:* [Scoping the Problem](/playbooks/agentic-ai-for-teams/scoping-the-problem/). The three types of Agentic AI need different controls, and mixing them up leads to too much caution or too little.

**Questions**

- Which agent activity is in scope: developer tooling, business process agents, customer-facing autonomous systems, or a mix?
- For each type in scope, who owns the decision to use it?
- Is any customer-facing autonomy running on controls designed for internal tooling?

**Evidence.** A list of agent use in the organisation today, including unsanctioned use. Ask teams directly what they use, and check procurement and expense records for personal subscriptions.

**Record.** The types in scope, the owner of each, and any mismatch between type and controls.

### Lens 2: Flow and constraint

*Why it matters:* [Maturity Models](/playbooks/agentic-ai-for-teams/maturity-models/) explains why speeding up code generation in front of an unrelieved constraint makes delivery worse.

**Questions**

- With each team, map one representative piece of work from idea to production. Where does it wait, and for how long?
- If code arrived twice as fast tomorrow, where would it queue? Review, testing, integration, deployment approval, and production learning are the usual places.
- What are the four DORA metrics today: deployment frequency, lead time for changes, change failure rate, and time to restore service?
- Where does toil sit today? Toil is manual, repetitive work that produces nothing lasting, such as hand-run releases, environment fixes, flaky test reruns, and repeated support queries. How many hours a week does each team spend on it?
- What does the organisation spend on agent tooling and inference today, including personal subscriptions people expense, and who pays?

**Evidence.** Value stream maps drawn with the teams, and DORA figures taken from pipeline and incident data. For toil, use time in queue, rework, and manual steps visible on the map, plus ticket and on-call data. Use surveys only to support those. For cost, use invoices and expense records. If any of these are not measured, record that as a finding.

**Record.** The binding constraint for each team, and for the organisation if one constraint is shared. A DORA baseline, a toil baseline, and a cost baseline, with gaps marked. The toil baseline is the starting point for any business case, because toil cannot be measured after adoption alone.

### Lens 3: Engineering controls

*Why it matters:* [The Adoption Sequence](/playbooks/agentic-ai-for-teams/adoption-sequence/), step 2. These controls are what make the transition from supervised to trusted safe.

**Questions and evidence**

| Control | Question | Evidence to ask for |
| --- | --- | --- |
| Test coverage on critical paths | Which paths would cause the most harm if wrong, and would a defect there be caught before production? | The list of critical paths, coverage on each, and a recent defect the tests caught |
| Pipeline gating | Can a change reach production if its tests fail? | Pipeline configuration, and a recent failed build that was blocked |
| Observability | Could you trace last month's incident to the change that caused it? | The incident record and the trace |
| Change provenance | Can you tell from the data whether a change was agent-assisted, and by which agent? | Commit metadata or session logs for a recent change |
| API contracts | Are interfaces between services documented, versioned, and tested? | Contract definitions and a contract test run |
| Behavioural standard | For a critical path, who wrote the standard the tests check against, and could the agent that wrote the code have changed it? | The authorship history of the scenarios, contracts, or requirements behind a recent agent-assisted change |
| Rollback | How long does it take to undo a bad deployment? | The most recent rollback and its duration |

Set your own threshold for critical-path coverage, write it down, and explain it. The framework does not prescribe a number, because the right one depends on the code and the risk.

**Map the gates.** Ask the team to fill in one row for each point where a change is checked: at the start of an engagement on inherited code, on commit, on pull request, before production, and in production. A map makes gaps visible that a list of tools hides.

| Checkpoint | What is checked | Checked by | Who wrote the standard it checks against | Independent of the code it checks? |
| --- | --- | --- | --- | --- |
| On pull request (example) | Unit and end-to-end tests, accessibility, performance budget, human review | Machine for tests and budgets, a named senior engineer for review | The agent that wrote the change wrote the unit tests. Product and engineering wrote the end-to-end journeys | Unit tests no. Journeys yes |

Fill in "checked by" as a machine, a named person, or "only where agreed". A check that runs only where agreed is not a default, so count it as a gap unless the agreement exists for this system. The last column is the one teams most often leave blank. Tool-checkable qualities such as types, linting, accessibility rules, and secrets are usually well covered. Whether the software does what it should usually rests on tests written inside the same loop as the code. See [Verifying the verifier](/playbooks/agentic-ai-for-teams/specification-driven-development/).

**Record.** Each control as evidenced, partly evidenced, or gap, with the evidence named, and the completed gate map.

### Lens 4: Agentic safety

*Why it matters:* [The Adoption Sequence](/playbooks/agentic-ai-for-teams/adoption-sequence/), step 2. These are organisational decisions, and each one needs an owner.

| Decision | Question | Evidence to ask for |
| --- | --- | --- |
| Sandboxing | What can an agent touch, and what happens if it acts wrongly? | The sandboxing policy, or the permissions agents actually run with |
| Data boundaries | Which code and data may be sent to which inference providers, on what terms? | Provider agreements and the policy that applies them |
| Provider resilience | What happens to delivery if the inference provider goes down? | A decision on failover, or a record that it has not been made |
| Untrusted input | Which agents process external input, and what stands between that input and the agent? | A list of such agents and their validation |
| Shadow IT | Is there a managed option good enough that people do not need their own? | Usage of the managed option compared with what teams reported in lens 1 |
| Audit trail | Could you reconstruct what an agent did, with what input, after an incident? | A reconstruction of a recent agent session |
| Model and configuration changes | When a provider updates a model, or a team changes its agent configuration, what checks run before agents work at the same autonomy again? | The record of the last model change and what was checked |
| Dependencies and secrets | What stops an agent adding an unvetted package or committing a secret? | Dependency and secret scanning results on recent agent-assisted changes |
| Shared context write-back | Does agent output get written back into context that later agents read, and can you tell agent-written entries from human-written ones? | A sample of shared context entries with their provenance, and the last entry someone retired as wrong |
| Licensing and ownership | Who has decided the organisation's position on the licensing and ownership of generated code? | The decision and its owner, usually legal |

**Record.** Each decision as made and owned, made without an owner, or not made.

### Lens 5: Teams and individuals

*Why it matters:* [Maturity Models](/playbooks/agentic-ai-for-teams/maturity-models/). Team capability is bounded by organisational infrastructure, and individual capability running ahead of both is a risk.

**Questions, for each participating team**

- Which mode is the team in: solo-mediated, shared-context, pair-with-agent, or orchestrated multi-agent? Is that a choice or a default?
- Which of the six team practices are in place? Apply the evidence rule here too. A retrospective item on agent work, or a spec written by the team together, counts. An intention does not.
- Where do individuals sit on the eleven stages, I1 to I11? Ask each person anonymously and look at the spread. If anyone works in the autonomous or orchestrated tiers (I7 and above) while the team lacks the practices that support that work, record it as a team finding without naming them.
- Does the mode the team wants need infrastructure it cannot provide for itself?

**Specification health.** For one service per team, can the team produce its contracts and BDD scenarios? When the last incident happened, did a spec change follow?

**Record.** Each team's mode, practices, individual spread, specification health, and infrastructure needs.

### Lens 6: Management and governance

*Why it matters:* [The Management Question](/playbooks/agentic-ai-for-teams/management-question/). Transparency created by agents is used for learning or for control, and governance without engineering behind it is theatre.

**Questions**

- What is agent telemetry used for today, and what has the organisation said it will never be used for?
- Has any agent data appeared in a performance conversation?
- Does AI governance policy describe controls the engineering evidence in lenses 3 and 4 can actually support?
- When an agent-assisted change caused a problem, who was held responsible, and what happened next?

**Evidence.** Policy documents set beside the lens 3 and 4 findings, and interviews with team members held without managers present.

**Record.** Any gap between stated and practised management culture, and any policy that the engineering controls cannot enforce.

## Placing the organisation

Use the findings to place the organisation on the three dimensions. The evidence rule decides the placement.

**Organisational stage.** An organisation is at the highest stage whose controls are all evidenced. One missing control holds it at the stage below.

| Stage | What must be evidenced to claim it |
| --- | --- |
| O1: minimal or no AI | Nothing. This is the starting point. |
| O2: supervised AI assistant | Agents in use with human approval on every action. A published policy on agent use. Code review and CI applied to agent-assisted changes. |
| O3: trusted AI partner | All of O2, plus critical-path coverage at your stated threshold, pipeline gating on test results, observability that can trace an incident to its change, change provenance, and made-and-owned decisions on sandboxing, data boundaries, and audit trail. |
| O4 and above | All of O3, plus governance of agent-to-agent interaction, a compute budget, and a working specification lifecycle. Record these as the visible horizon. |

**Team mode and practices.** Record each team separately. An average across teams hides the finding that matters most.

**Individual spread.** Record the range within each team, without names.

**Finding the gap.** Then ask the three-part question from Maturity Models. If individuals are ahead of their teams, the investment is team practice. If a team wants a mode the organisation cannot support, the investment is infrastructure. If the organisation is ahead of both, the investment is enablement.

## What it produces

A report of no more than a few pages, written for the sponsor and shared with the teams who took part.

1. **Position.** The organisation's stage, each team's mode, and the individual spread, with evidence.
2. **Binding constraint and baselines.** Where faster code generation would make delivery worse, and why. The DORA, toil, and cost baselines.
3. **Controls and gaps.** Every control from lenses 3 and 4 as evidenced, partly evidenced, or gap.
4. **Team findings.** For each team, its mode, practices, specification health, and infrastructure needs.
5. **Culture and governance findings.** From lens 6.
6. **Recommendations, by audience.** Three to five for leadership, focused on the binding constraint and the gaps that hold the organisation at its current stage. For each team, the practice to start and the Team Starter session to begin with. For coaches, where enablement effort should go first.

### How it feeds the Underwriting Pack

| Underwriting Pack section | Comes from |
| --- | --- |
| Position | The placement on three dimensions |
| Controls and gaps | Lenses 3 and 4 |
| Risk register | Gaps from lenses 1, 3, and 4, translated into operational, financial, regulatory, and reputational risk. Spend from lens 2 feeds financial exposure. |
| Escalation policy | The scope from lens 1 and the decisions from lens 4 |
| Measurement commitment | The DORA, toil, and cost baselines from lens 2 and the gaps you commit to closing |

## Running it

A suggested sequence for one engineering organisation. The durations are estimates and have not been tested.

1. **Agree terms with the sponsor.** Scope, participating teams, the evidence rule, and a commitment to hear the full findings. About a week, mostly waiting for diaries.
2. **Gather evidence.** Lenses 1, 3, and 4 with the specialists, and DORA figures from pipeline and incident data. One to two weeks.
3. **Team sessions.** Lenses 2 and 5 with each team, about half a day each. Lens 6 interviews alongside.
4. **Synthesis.** Place the organisation, find the constraint, and draft the report. Check every finding has named evidence.
5. **Play back.** Present the full report to the sponsor first, then to the teams. Agree owners for each leadership recommendation before you leave the room.

## Notes for each audience

**CTOs and engineering leaders.** Expect the result to place you lower than you hoped. Most of the value is in that gap. Resist the urge to soften findings before they reach your board. Decide the owners for recommendations in the playback, while the evidence is fresh.

**Engineering teams.** This is an assessment of the system you work in. It is not a performance review. The facilitator should agree with you how team findings will be shared, and individual stage data stays anonymous.

**Coaches.** Apply the evidence rule consistently, including to the sponsor's claims. Watch for findings that turn generic, such as "communication could improve", which usually means the questions stopped at the first answer. If you are internal, agree in writing at the start that the full report goes to the sponsor unedited.

## Signs it was done well

- Every finding names its evidence.
- At least one finding surprised the sponsor.
- Teams recognise their own findings as accurate.
- Leadership recommendations have owners and dates within a week of the playback.
- The Underwriting Pack can be filled from the report without a second round of evidence gathering.

## Common failures

- **Self-assessment by another name.** Questionnaires answered by managers without evidence. The result will overstate maturity, just as self-assessment usually does.
- **Ranking teams.** Using team findings to compare or judge teams. Teams will hide problems next time.
- **Scoring theatre.** Turning placement into a single number. The value is in the specific gaps, and a number hides them.
- **Diagnosing without a sponsor.** Findings with nobody committed to acting on them damage trust in the next diagnostic.

## Status

This is a draft. It brings together the questions the framework already asks, and adds the evidence rule and the placement table. It has not yet been run across several engagements. The stage criteria, durations, and team counts are working estimates. Expect it to change with use, and please share what you learn.
