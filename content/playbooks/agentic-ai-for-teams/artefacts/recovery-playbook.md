---
title: "Recovery Playbook"
order: 120
section: artefacts
updated: 2026-10-04
tags:
  - agentic-ai-for-teams
---


**Mainly for:** Coaches and engineering leaders running a recovery. Engineering teams will recognise their part in step 3.

## When to use this

This playbook covers one situation. The organisation has already introduced Agentic AI at scale, downstream problems have appeared, and the engagement is about getting out of the hole.

Use it when all of the following are true.

- Agent-authored code is in production across several services.
- At least one of these has happened: DORA metrics have visibly degraded since adoption, incidents have been traced to agent-authored changes, or engineering leadership has lost confidence in the adoption's direction.
- The organisation wants to recover. It is not asking to stop using AI altogether.
- Leadership supports reducing agent autonomy for a while. Without that support the playbook cannot run.

Do not use it in these cases.

- Adoption is going well, just more slowly than hoped. That calls for tuning.
- The organisation wants to abandon AI adoption. This playbook leads back to productive adoption and is no help in managing a retreat.
- The engineering leader wants the playbook run and the CTO or equivalent does not support reducing agent autonomy. The political precondition is missing, and the engagement first has to build that support.

If none of this matches, use the standard [adoption sequence](/playbooks/agentic-ai-for-teams/adoption-sequence/).

## If you are an internal coach

This playbook assumes an outside consultant who can make leadership support a condition of starting. An internal coach, or an enabling team, rarely has that standing. The precondition still holds, because recovery cannot work without agreement to reduce agent autonomy, but you will usually have to earn it.

- **Bring evidence first.** Run axis 1 of the step 2 diagnostic informally: DORA metrics before adoption compared with now. A clear before-and-after is the strongest case you can put to a CTO.
- **Find a sponsor.** You need someone with the authority to pause agent expansion. Without one, the playbook cannot start, and pushing ahead will cost you credibility you need later.
- **Start smaller if you must.** If leadership will not stabilise the whole organisation, propose it for one area with a clear end date and measures. Results there can make the case for the rest.

This adaptation is a hypothesis. It has not been tested.

## Total time-box

Our working estimate is **eight to twelve weeks** for steps 1 to 3 and the first re-adoption in an engineering organisation of up to about 200 engineers, and twelve to twenty weeks for larger ones. Re-adoption across the remaining teams then continues for several quarters, and recovery is complete only when step 4's exit criteria are met. These figures come from adjacent delivery improvement practice. Nobody has yet observed them across recovery engagements. Attempts to finish in under eight weeks are likely to skip stabilisation, which risks a fragile result that regresses within a quarter, or to skimp on diagnosis, which risks a plan that treats symptoms.

The time-box will feel longer than the urgency suggests. Recovering under pressure repeats the pattern that caused the problem.


## Step 1: Stabilise

**Entry criteria.** Agent-authored code is in production across several services, and at least one of these applies: DORA degradation, incidents traced to agent work, or explicit leadership concern.

**Estimated duration.** One to two weeks.

**Objective.** Reduce the rate at which agent-generated change reaches production until the existing quality backlog can be worked down. This is a work-in-progress limit. Measuring and reorganising come later.

**Interventions**

*Reduce agent autonomy across all teams.* Return from the current organisational stage, often O3 or O4, to O2, where every agent action needs approval. Hold this for the whole of stabilisation. People will resist ("we need to ship faster"). Answer with Theory of Constraints: throughput through a constrained system rises when arrival rate falls. The organisation is already paying for the constraint, and the choice is whether it pays as a visible slowdown or as hidden quality debt.

*Freeze expansion of agent use.* No new teams, repositories, or autonomy tiers during stabilisation. Exceptions go to the head of engineering with written justification.

*Publish the stabilisation timeline.* Engineering leadership announces the step, how long it should last, and what will end it. Quietly reducing autonomy damages trust and invites workarounds. People tolerate a visible pause with a named end date.

*Set up an incident-reduction cell.* A small cross-team group, usually three to five people, with authority to put fixes for agent-attributable production issues ahead of feature work. The cell exists only for this step. Its job is to clear the immediate backlog, and it should not become a permanent structure.

**Common resistance and responses**

*"This will kill our velocity."* Velocity is already damaged and shows up as incidents instead of throughput. Making that visible is the point.

*"We've invested in these tools and this reverses it."* The investment was in capability. Stabilisation protects the conditions that capability needs.

*"Our competitors are racing ahead."* The best broad evidence available, DORA's 2025 report, describes AI as amplifying existing dysfunction as well as strength. It falls short of proof, and it is still a better guide than competitors' announcements. Competitors racing ahead on weak foundations are building up the debt you are paying down.

**Evidence of completion.** Go to step 2 when all of these hold.

- Every team has worked with agent autonomy at O2 or below for at least one full sprint.
- The incident-reduction cell reports the agent-attributable backlog shrinking week on week for two consecutive weeks.
- For at least one week, agent-related incidents have been resolved faster than new ones arrived.

**What failure looks like.** If these criteria are still unmet after three weeks, the hole is deeper than the playbook assumes. Escalate. The engagement may need service-level remediation before recovery can continue.

**Handoff to step 2.** Step 2 starts when the criteria are met and the backlog is under control, trending down and no longer growing even if not empty.


## Step 2: Diagnose

**Entry criteria.** Stabilisation is complete, the agent-attributable backlog is under control, and leadership is engaged in what comes next.

**Estimated duration.** Two to three weeks.

**Objective.** Find out what specifically broke during adoption. The standard [Readiness Diagnostic](/playbooks/agentic-ai-for-teams/artefacts/readiness-diagnostic/) asks what an organisation lacks before adoption. This one asks what existed before AI and is now damaged.

**Interventions**

*Run a four-axis diagnostic.* Collect specific evidence on each axis. Impressions are not enough.

**Axis 1: Which delivery metrics degraded, and when.** Compare DORA metrics before adoption with today. The pattern of decline matters. A gradual decline suggests eroding capability. A sharp one suggests a specific trigger, such as a new tool, a policy change, or a restructure.

**Axis 2: Which team practices were displaced.** Interview team leads and senior engineers. What did teams used to do that they no longer do? Common answers: code review became perfunctory when volume exceeded capacity, retrospectives stopped covering agent-authored work, prompts replaced specifications, and pairing stopped because "the agent is the pair."

**Axis 3: What organisational learning was lost.** This is the hardest axis to measure directly. Proxies include whether the number of architectural decision records has fallen, whether post-incident reviews still produce durable artefacts, and whether the team can explain why its designs are as they are or only how to change them. Lost learning keeps producing symptoms long after the acute incidents are resolved.

**Axis 4: Where specification debt has built up.** For each service or major code area, can the team produce the specifications (OpenAPI, BDD scenarios, and architectural contracts) that should govern agent work there? The gap between where specs should exist and where they do is specification debt. Services with heavy debt will keep causing problems under agent work whatever else recovery fixes.

*Review controls.* Use lenses 3 and 4 of the [Readiness Diagnostic](/playbooks/agentic-ai-for-teams/artefacts/readiness-diagnostic/) to record which engineering controls and agentic safety decisions are in place. The four axes find damage, and this review finds gaps. Both feed the board report.

*Produce the first Underwriting Pack.* Build an [Underwriting Pack](/playbooks/agentic-ai-for-teams/artefacts/underwriting-pack/) from the step 1 and step 2 evidence. During a recovery, this takes the place of the Readiness Diagnostic as the pack's source.

*Write a diagnostic report.* Cover all four axes with concrete evidence, and end with three to five prioritised findings, each with a named owner. The report hands over to step 3.

*Present the full diagnostic to leadership.* Leadership sometimes asks for the comfortable version. Present the evidence as it is.

**Common resistance and responses**

*"We don't have time for a three-week diagnostic."* Without it, recovery treats symptoms and you risk repeating it. Three weeks is likely to be the cheaper option.

*"We already know what's wrong."* Often true in outline and rarely true in the detail needed to design interventions. Collect the evidence anyway, because the interventions come from the detail.

*"Can we skip axis 3? It's soft."* Axis 3 is the hardest and the most important. Our expectation is that organisations that skip it recover their DORA metrics without recovering capability, and then relapse.

**Evidence of completion.** Go to step 3 when all of these hold.

- The diagnostic report covers all four axes and the controls review, and names prioritised findings.
- The first Underwriting Pack is ready for the board.
- Leadership has reviewed the findings and accepted them, or formally disputed them, which is also useful.
- Each priority finding has a named owner.

**What failure looks like.** Generic findings ("communication could be better", "we need more testing") mean the diagnostic has failed. Findings have to be specific to be actionable. If the diagnostic keeps producing generic findings, sharpen the interview protocol. Usually the interviewers are accepting first answers.

**Handoff to step 3.** Step 3 starts when leadership has accepted the diagnostic and owners are named.


## Step 3: Restore

**Entry criteria.** The diagnostic is complete and accepted, and priority findings have owners.

**Estimated duration.** Three to five weeks.

**Objective.** Restore the feedback loops and team practices that acceleration wore away. This is mainly team capability work, supported by organisational infrastructure work.

**Interventions.** These depend on the diagnostic. The most common are listed in the order they are usually tackled.

*Restore spec authorship as a team practice.* Each team with specification debt rebuilds the specifications for its services from the existing code and recent behavioural decisions. This is often painful, because the team discovers it does not fully understand its own service. That discovery is the point. Until a team can state the spec, it cannot supervise agent work against it.

*Restore retrospectives on agent-authored work.* Add agent-authored work as a standing retrospective item. What worked, what misled, and what should change in the shared context or the spec? This is how individual agent interactions become team learning. Without it, the team keeps meeting the same classes of problem.

*Restore substantive code review.* Line-by-line review will never scale. Review should concentrate on spec adherence, architectural coherence, and system-level consequences. Teams often need coaching here, and senior engineers can demonstrate good review in pairing sessions. A policy statement will not produce the practice. People have to learn it.

*Restore pair-with-agent for knowledge transfer.* Where juniors joined during the accelerated period and missed the traditional apprenticeship, pair them with agents while seniors observe. This invests in the next generation of senior engineers, and skipping it lets the damage build.

*Start on the top organisational infrastructure finding.* If the diagnostic found an infrastructure gap, often critical-path test coverage, pipeline test gating, or observability, begin closing it. This usually takes several quarters. Step 3 only needs to start it.

*Hold agent autonomy at O2.* Every team stays supervised throughout this step. Refuse pressure to restore autonomy before practices are restored. Relaxation belongs to step 4.

**Common resistance and responses**

*"We're spending too long on internal work and not delivering features."* True, and that is what recovery costs. The alternative is feature delivery at the accelerated, broken pace that caused the incidents.

*"Spec reconstruction feels like academic make-work."* It will, until a team catches a defect during reconstruction that would otherwise have reached production. We expect the first such catch within the first few weeks of this step, and attitudes tend to change after it.

*"Junior developers are bored."* Juniors paired with agents under senior observation are learning. Juniors running agents alone get bored and pick up bad habits. The senior's presence makes the difference.

**Evidence of completion.** Go to step 4 when all of these hold.

- Every team with specification debt has written specs for at least the critical paths of its services.
- Every team's retrospectives have covered agent-authored work for at least two full cycles.
- Code review has visibly changed. Samples reviewed by engineering leadership focus on spec and architecture rather than line-by-line detail.
- Every junior hired during the accelerated period has apprenticeship pairing in place.
- The top infrastructure finding has a time-bound delivery plan and a named owner.

**What failure looks like.** Step 3 overruns by more than two weeks with no sign of behaviour changing. The usual cause is interventions performed as compliance instead of adopted as capability. The honest conversation then is whether the team can recover or needs leadership changes.

**Handoff to step 4.** Step 4 starts when team practices have visibly changed in behaviour as well as in policy.


## Step 4: Re-adopt

**Entry criteria.** Team practices are restored, infrastructure work is under way, and leadership is ready to reintroduce agent autonomy selectively.

**Estimated duration.** Two to three weeks to start, then two to four quarters as re-adoption continues.

**Objective.** Reintroduce agent autonomy on the evidence-gated basis the standard adoption sequence prescribes. The organisation has now lived through the failure, so the case for gating on evidence no longer needs abstract persuasion.

**Interventions**

*Choose the first re-adoption candidate.* A team, service, or kind of work that has restored practices (step 3 criteria met at team level), low risk (not financial, regulated, or safety-critical), and volunteers. The first re-adoption is a demonstration.

*Write the re-adoption hypothesis down.* "We believe that allowing team [X] to work in [mode] on [work stream] will improve [metric] without degrading [metric]." Measure it and review it after two sprints.

*Review the first re-adoption closely.* Engineering leadership reviews progress weekly for the first month. This is the test of whether recovery worked, and close attention surfaces problems quickly.

*If it succeeds, expand deliberately.* Add a second team, then a third, each with its own hypothesis and measurement. Let the rate at which infrastructure gaps close set the pace, whatever the appetite for agent use.

*Hand over to the standard adoption sequence.* Recovery is complete once three to five teams have re-adopted successfully and the organisation has reached O3. The engagement then ends or continues as standard adoption work for the remaining teams.

**Common resistance and responses**

*"Can we go faster now that we've done the work?"* Perhaps. Let the data decide. Recovery happened because intuition about readiness was wrong last time.

*"The first re-adoption is cautious to the point of ceremony."* The caution is deliberate. Later re-adoptions should go faster because the first one set the pattern.

*"Other teams are frustrated at waiting."* That frustration is reasonable. Teams re-adopt in the order of their step 3 readiness, regardless of tenure or politics.

**Evidence of completion.** Recovery is complete when all of these hold.

- Three to five teams have re-adopted without their DORA metrics regressing.
- The organisation has reached at least O3.
- Re-adopted teams have had no agent-attributable incidents for at least a quarter.
- The Underwriting Pack first produced in step 2 shows clear improvement on the measured gaps.

**What failure looks like.** The original symptoms return within the first two cycles of re-adoption. The usual diagnosis is that steps 1 to 3 were performed as theatre and the organisation did not absorb what had to change. Return to step 1 with a shorter stabilisation, a more demanding diagnostic, and an honest leadership conversation about whether recovery is possible without structural change.


## Running the playbook with the underwriting pack

The playbook produces the evidence the [Underwriting Pack](/playbooks/agentic-ai-for-teams/artefacts/underwriting-pack/) reports.

- Stabilisation in step 1 produces the current exposure assessment in the risk register.
- The controls review in step 2 fills the controls and gaps section, and the four axes add the damage findings to the risk register.
- Restoration work in step 3 appears as mitigation in progress against each risk.
- Re-adoption measurement in step 4 fills the measurement commitment.

Running them as one instrument saves duplicated effort. The board sees one pack, engineering leaders work one playbook, and the pack reports the playbook's evidence.


## Notes on using the playbook

**The playbook is the engagement plan.** Clients sometimes want it folded into a larger transformation programme. Resist this. The playbook has specific entry criteria and a specific exit, and embedding it in a broader programme tends to blur the first and postpone the second.

**Leadership commitment is a precondition.** Do not start step 1 without explicit leadership support for reducing agent autonomy. If that support is uncertain, the engagement starts with political and educational work before the playbook proper.

**Treat time-boxes as minimums.** Engagements that finish well inside the ranges have probably cut a corner. Those that overrun often reveal a deeper structural issue. The ranges are estimates, so an early or late finish also tells you something about the estimate.

**Recovery may not be one-off.** We expect some organisations to recover and then slide back. The standing review in step 4 is the early warning for a second recovery cycle. Treat the first year after recovery as maintaining it.

**Provisional status.** This playbook is drafted from the logic of the remediation sequence and checked against adjacent practice in delivery improvement and crisis response. It has not yet been tested across several independent engagements. Treat its specifics as defensible hypotheses and expect them to change with use.


## Related

- [The Adoption Sequence](/playbooks/agentic-ai-for-teams/adoption-sequence/), Part 4 of the framework, sets out the remediation sequence this playbook puts into practice.
- [Maturity Models](/playbooks/agentic-ai-for-teams/maturity-models/), Part 3, defines the stages and modes the playbook uses.
- The [Underwriting Pack](/playbooks/agentic-ai-for-teams/artefacts/underwriting-pack/) is the governance instrument that runs alongside this playbook.
