---
title: "Underwriting Pack"
order: 110
section: artefacts
updated: 2026-10-04
tags:
  - agentic-ai-for-teams
---


**Mainly for:** CTOs and engineering leaders, and the coaches who help them prepare it.

## What this is

The underwriting pack is the document an engineering leader hands to a board, audit committee, executive risk function, or investor when AI adoption has become a strategic conversation rather than a tactical one. It translates the framework's findings into categories governance audiences already use.

It is deliberately short, designed to be read in fifteen minutes. A long pack gets skimmed. The pack points to detailed evidence instead of containing it.

It is also deliberately templated. The same structure with different evidence produces a pack for any engagement. That matters because the pack is a standing instrument for reporting engineering risk to governance every quarter, and a pack that cannot be produced quarterly cannot be maintained.

## Design principles

**Lead with the headline.** The first page answers the board's question. Are we safe to continue, and if not, what should we do? Everything else supports that answer.

**Translate instead of restating.** Engineering terms (change failure rate, deployment frequency, test coverage, and observability maturity) are translated into governance categories (operational continuity, financial exposure, regulatory exposure, and reputational exposure). The evidence stays technically accurate and the presentation becomes readable by a board.

**Show evidence.** Every claim in the pack cites specific, named evidence the reader can inspect. "Test coverage is 34% on critical paths" is evidence. "Our testing is mature" is an assertion, and boards see through assertions quickly.

**Make escalation obvious.** Write the escalation policy as a change-approval matrix, because boards already know how to read one. A new format at the point of escalation makes the pack harder to use.

**Commit to what you will report.** The measurement commitment names specific metrics, thresholds, and cadence. A vague promise to "monitor the situation" is worse than none, because it signals that nobody takes measurement seriously yet.


## Worked example

*This example shows a completed pack for a hypothetical engineering organisation, Acme Financial, a retail bank partway through adoption. Names, dates, and numbers are illustrative. The structure is what a real pack would use.*

### 1. Position

As of Q4 2026, Acme Financial's retail banking engineering organisation is at **organisational stage O2** on the three-dimensional maturity model. Of the three teams assessed in the Readiness Diagnostic, two work in shared-context mode and one in solo-mediated mode. Individual stages range from I3 to I7, and most developers are at I5 or I6.

**What this means in plain terms.** Most developers use agentic tools competently, with manual approval on every action. Two teams share context for their agents, such as a shared CLAUDE.md and shared specifications. The third has not yet agreed team practices. The organisation still requires human approval for every agent action, and the engineering controls that would make reduced approval safe are not yet in place.

**The gap.** Individual and team capability are ahead of organisational readiness. Developers could work with more autonomy, but the organisation's controls cannot yet support it safely. The binding constraint on value from AI investment is organisational. The one team in solo-mediated mode is a separate, team-level gap.

**The target for this review period.** Reach O3 (trusted AI partner, autonomous within a bounded scope) by the end of Q2 2027. That will let teams extend agent autonomy on low-risk work streams.

### 2. Controls and gaps

**Controls currently in place, each shown working on a recent change:**

- Code review is mandatory for every change, human or agent-assisted.
- CI runs on every commit to main branches.
- A manual approval gate applies to every deployment to production.
- Basic observability covers production services (uptime, error rates, and latency).
- An agent-use policy is published and acknowledged by all developers.

**Controls required for O3 and not yet in place:**

- **Test coverage on critical paths at Acme's threshold.** Acme has set 70% line coverage on critical paths, chosen after reviewing where recent defects escaped. Current: 34% on the payments service, 52% on customer data, and 71% on reporting. *Gap: payments and customer data are below the threshold, so agent-assisted changes there cannot yet be trusted to CI gating alone.*
- **A deployment pipeline that gates on test results.** Current: CI runs, but deployment is approved by hand whatever the CI outcome. *Gap: the pipeline cannot enforce what the tests catch.*
- **Observability that can trace an incident to its change.** Current: observability covers service health, not where changes came from. *Gap: production data cannot show whether a failure began in agent-assisted code.*
- **An audit trail linking commits to agent sessions.** Current: commit metadata does not record agent involvement. *Gap: after an incident, we could not reconstruct what an agent did or why.*

**Controls required for O4 (visible horizon):** policy on agent-to-agent interaction, compute budget governance, and a working specification lifecycle. Not addressed in this review period.

### 3. Risk register

Each risk is expressed in a category governance already uses, with its current exposure and the mitigation in progress.

**Operational continuity.**
*Risk:* An agent-assisted change reaches production with a defect that affects a customer-facing service.
*Current exposure:* Medium. Manual approval on every deployment reduces the likelihood, but nothing detects the problem once the code is in production.
*Mitigation in progress:* Test coverage uplift on critical paths (target Q1 2027) and pipeline test gating (target Q2 2027).

**Financial exposure: defects.**
*Risk:* Agent-assisted changes to calculation or settlement logic produce incorrect monetary outcomes.
*Current exposure:* Medium-low. Reconciliation controls on the payments service would detect aggregate discrepancies within 24 hours, but individual transaction errors could reach customers first.
*Mitigation in progress:* Agents are not permitted on payment-path changes. This policy stays in force for the review period regardless of other progress.

**Financial exposure: spend.**
*Risk:* Spending on agent tooling and inference grows faster than the value it produces.
*Current exposure:* Low-medium. Spend is £18,000 a month across the organisation and tracked per team. Value is not yet measured, because the toil baseline was only taken this quarter.
*Mitigation in progress:* The toil and cost measures in section 5. No team is set token targets in either direction.

**Regulatory exposure.**
*Risk:* Agent use in systems under regulatory oversight, such as customer data and credit decisions, produces outcomes that cannot be explained to regulators.
*Current exposure:* Medium. At O2, a named person approves every agent action, so someone is accountable for each change. Reconstructing what the agent did is not yet possible, because commits do not record agent involvement.
*Mitigation in progress:* The audit trail (target Q2 2027) is required before O3 operation is permitted in regulated code paths. Regulated code stays at O2 until the audit trail has been independently checked.

**Reputational exposure.**
*Risk:* A public incident is attributed, correctly or not, to AI-driven change, and customer trust suffers.
*Current exposure:* Low. No public incident has been attributed to AI. Public sensitivity to AI-related incidents is rising.
*Mitigation in progress:* The incident response process now includes an assessment of agent involvement before customer communications are drafted.

### 4. Escalation policy

Agent activity is classified into four tiers, each with its own approval requirements. The matrix mirrors the change approval process Acme already uses for other changes, with extra gates where warranted.

| Tier | Activity | Approval required | Example |
| --- | --- | --- | --- |
| A | Agent-assisted work on non-production code, internal tools, and documentation | Self-approval by the developer | Generating test data, writing documentation, scaffolding new internal services |
| B | Agent-assisted work on production code in non-regulated paths | Peer review and standard CI gates | Adding features to the internal admin interface, refactoring build tooling |
| C | Agent-assisted work on production code in regulated paths (customer data, regulatory reporting, and analytics) | Peer review, tech lead approval, standard CI gates, and an audit trail entry | Changing customer-data query logic, updating reporting calculations |
| D | Agent-assisted work on financial-path code (payments, settlement, and balances) | **Not permitted at the current stage.** Escalates to the head of engineering case by case. | Any change to payment processing, settlement, or balance calculation |

**Escalation triggers.** Any of the following raises a piece of work by one tier: agent reasoning that cannot be explained in review, novel architectural implications, impact across services, a regulated code path not previously tagged, or a change of model or agent configuration since the work was last reviewed.

**Review cadence.** The policy is reviewed quarterly. The next review is at the end of Q1 2027, aligned with the test coverage milestone. If the coverage and pipeline gating milestones are met, tier C may be simplified.

### 5. Measurement commitment

These measures are reported to the board at the end of each quarter. Crossing an *amber* threshold triggers a discussion at the next board meeting. Crossing a *red* threshold pauses any expansion of agent autonomy pending review.

**Delivery metrics (DORA).**

| Metric | Current (Q4 2026) | Target (Q2 2027) | Amber | Red |
| --- | --- | --- | --- | --- |
| Deployment frequency (retail banking) | 3.2/week | 5/week | <2/week | <1/week |
| Lead time for changes | 4.8 days | 3 days | >7 days | >10 days |
| Change failure rate | 9.1% | <7% | >12% | >18% |
| Time to restore service | 3.4 hours | <2 hours | >6 hours | >12 hours |

**AI-specific metrics.**

| Metric | Current | Target | Amber | Red |
| --- | --- | --- | --- | --- |
| % of commits with agent-provenance metadata | 0% | 100% | <80% | <50% |
| % of incidents where agent involvement can be determined from data | Not measured | 100% | <90% | <70% |
| Critical path test coverage (payments) | 34% | 70% | <60% | <40% |
| Critical path test coverage (customer data) | 52% | 70% | <60% | <40% |

**Toil and cost.** Toil is measured before and after each extension of agent use, on both sides: toil removed and toil created.

| Metric | Current | Target | Amber | Red |
| --- | --- | --- | --- | --- |
| Engineer hours per week on manual release and environment work | 140 | 90 | >150 | >170 |
| Median review time per change | 6 hours | 6 hours or less | >9 hours | >12 hours |
| Agent and inference spend per change reaching production | £14 | Tracked, no target | Rising two quarters running | Rising faster than deployment frequency |

**Organisational metrics.**

- Team cognitive load (quarterly survey, all engineering teams): direction of change reported, with any team showing an increase flagged for review.
- Engineer retention in teams using agents, compared with the organisation's baseline. A gap greater than 5 percentage points is flagged for review.

**What will not be measured.** Lines of code, commits per developer, agent invocations per day, tokens consumed per person, or any other volume measure. No token leaderboards and no token quotas for individuals. These are not reported in any forum, including internal engineering management, because they reward behaviour that damages the capabilities this programme depends on.


## Template

The following is the blank template. Copy this into your engagement, populate with the evidence you have, and mark gaps explicitly.

### 1. Position

As of [period], [organisation or unit] is at **organisational stage O[n]**. [For each team assessed, its mode.] [The range of individual stages, I[n] to I[n].]

**What this means in plain terms.** [Two or three sentences translating the stages into what the organisation can and cannot currently do.]

**The gap.** [Identify which dimension is the binding constraint. State whether investment should focus on individual, team, or organisational capability.]

**The target for this review period.** [Specific, time-bounded target. Typically one stage of progress on the constraining dimension.]

### 2. Controls and gaps

**Controls currently in place:**

- [Named control, with evidence it is in place. Use a check mark only if independently verifiable.]
- [Repeat for every material control.]

**Controls required for [next stage] but not yet in place:**

- **[Control name].** Current: [specific measurement]. *Gap: [one-sentence explanation of what this specifically allows or prevents].*
- [Repeat for every gap.]

**Controls required for [stage beyond next] (visible horizon):** [brief list, not addressed in this review period.]

### 3. Risk register

**Operational continuity.**
*Risk:* [Specific, concrete risk.]
*Current exposure:* [High/Medium/Low, with one-sentence justification.]
*Mitigation in progress:* [Named mitigation with target date, or explicit statement that none is in progress.]

**Financial exposure.** [Same structure. Cover both defects and spend.]

**Regulatory exposure.** [Same structure.]

**Reputational exposure.** [Same structure.]

*Optional additional categories depending on sector: safety (healthcare, transportation, industrial), data protection (any regulated personal data), strategic (competitive or market-position risk from AI failures).*

### 4. Escalation policy

| Tier | Activity | Approval required | Example |
| --- | --- | --- | --- |
| A | [Lowest-risk agent activity] | [Self-approval or minimal gate] | [Concrete example] |
| B | [Medium-risk agent activity] | [Peer review + CI gates] | [Concrete example] |
| C | [High-risk agent activity] | [Additional approval + audit] | [Concrete example] |
| D | [Highest-risk or not-yet-permitted] | [Explicit escalation or prohibition] | [Concrete example] |

**Escalation triggers.** [Specific signals that raise a piece of work by a tier.]

**Review cadence.** [When this matrix is next reviewed, and what would cause an out-of-cycle review.]

### 5. Measurement commitment

**Delivery metrics (DORA).**

| Metric | Current | Target | Amber | Red |
| --- | --- | --- | --- | --- |
| Deployment frequency |  |  |  |  |
| Lead time for changes |  |  |  |  |
| Change failure rate |  |  |  |  |
| Time to restore service |  |  |  |  |

**AI-specific metrics.** [Specific to this engagement. Usually provenance, traceability, and coverage metrics.]

**Toil and cost.** [Toil measured before and after each extension of agent use, counting toil removed and toil created. Spend per change reaching production. No individual token targets in either direction.]

**Organisational metrics.** [Cognitive load, retention, and at least one culture signal.]

**What will not be measured.** [Explicit exclusion list. Minimum: volume measures, including tokens consumed per person.]


## Notes on using the pack

**Populate it with evidence the organisation already has.** The pack reformats information that already exists in CI dashboards, incident reports, survey results, and policy documents. It does not need a new measurement programme. If the organisation cannot populate it from existing sources, that is itself a finding, because the diagnostic has exposed a visibility gap.

**Do not fill gaps with aspiration.** An empty cell is honest. A target presented as a current value destroys the pack's credibility with governance audiences for good. If a metric is not measured, say so, and commit to measuring it by a specific date if that is appropriate.

**Refresh it every quarter.** The pack is a standing instrument. A pack seen once is easily forgotten, and the organisation loses the rhythm of AI risk reporting. We suggest quarterly as the least frequent cadence at which it stays meaningful.

**Expect the escalation matrix to be the most contested section.** Boards respond strongly to clear escalation because they understand it, and they may push for tighter matrices than engineering leaders think necessary. Negotiating the matrix is part of the engagement.

**The pack depends on evidence from the [Readiness Diagnostic](/playbooks/agentic-ai-for-teams/artefacts/readiness-diagnostic/).** You cannot populate it until the diagnostic is done. During a recovery, steps 1 and 2 of the [Recovery Playbook](/playbooks/agentic-ai-for-teams/artefacts/recovery-playbook/) provide the evidence instead. If a client asks for the pack without the diagnostic, the honest answer is that its contents would be invented. The pack communicates the diagnostic's evidence.


## Related

- [Maturity Models](/playbooks/agentic-ai-for-teams/maturity-models/), Part 3 of the framework, defines the model the position section uses.
- [The Management Question](/playbooks/agentic-ai-for-teams/management-question/), Part 7, sets out the governance framing the risk register translates.
- [Open Questions](/playbooks/agentic-ai-for-teams/open-questions/), Part 9, is where the underwriting pack was committed as a development priority.
- The [Recovery Playbook](/playbooks/agentic-ai-for-teams/artefacts/recovery-playbook/) runs alongside the pack when an engagement starts in crisis.
