---
title: "Team Starter"
order: 130
section: artefacts
updated: 2026-10-04
tags:
  - agentic-ai-for-teams
---


**Mainly for:** Engineering teams, and the coaches who run these sessions with them.

## What this is

The framework describes four team modes and six team practices. This artefact turns them into three sessions your team can run. You do not need permission from anyone, because all three depend only on your team's own agreements.

Run them in order, a week or two apart. A coach can facilitate, but a team can run them alone.

## When to use this

Use it when your team is using agents or is about to, and wants to get better at it on purpose.

Do not use it when:

- Agent-authored changes are causing incidents and leadership has lost confidence. That calls for the [Recovery Playbook](/playbooks/agentic-ai-for-teams/artefacts/recovery-playbook/), where these sessions become part of step 3.
- Your organisation does not permit agent use at all. Start with the conversation about whether it should, using [The Core Thesis](/playbooks/agentic-ai-for-teams/core-thesis/).


## Session 1: Name how you work now

**Purpose.** Agree which mode the team is in, which practices it has, and what to try first.

**Suggested time.** About an hour.

**Agenda**

1. Each person describes how they used agents last week. What did they ask agents to do, where did the agent's context come from, and who saw the result before it merged?
2. Place the team in one of the four modes: solo-mediated, shared-context, pair-with-agent, or orchestrated multi-agent. Most teams find they are solo-mediated by default.
3. Go through the six practices from [Maturity Models](/playbooks/agentic-ai-for-teams/maturity-models/) and mark each as in place, partly in place, or missing. Ask for an example each time someone says "in place".
4. Choose the mode you want for your main work stream and one practice to start.
5. Check whether that mode needs anything you cannot provide yourselves, such as CI capacity, merge tooling, a compute budget, or policy clarity. If it does, write it down.

**Output.** Your current mode, the mode you are aiming for, one practice to start, and a short list of infrastructure needs for your engineering leadership. That list is the evidence a leader needs to see that the constraint sits with the organisation.


## Session 2: Learn from agent-authored work

**Purpose.** Run your first retrospective focused on agent-authored work and turn what you find into changes to your specs and shared context.

**Suggested time.** About an hour.

**Before the session.** Each person picks one recent change where an agent did a significant share of the work. Include at least one that went badly.

**Agenda**

1. For each change, ask where the agent helped and where it misled.
2. For each place it misled, ask what the specification or the shared context failed to say. Keep going until you find something written down that should change.
3. Ask whether review caught the problem, and if not, what review was looking at instead.
4. Agree the changes: spec updates, additions to your shared context file, and any new review check.
5. Add "agent-authored work" to your standing retrospective agenda.

**Output.** Concrete updates to specs and shared context, made before the next session, and a standing retrospective item.


## Session 3: Write a specification together

**Purpose.** Practise shared spec authorship on real work, at the precision an agent needs.

**Suggested time.** About ninety minutes.

**Agenda**

1. Pick the next story the team will build. Include whoever holds the domain knowledge, usually the product manager.
2. Run Example Mapping: identify the rules, find examples for each rule, and record the questions you cannot answer yet.
3. Turn the examples into BDD scenarios.
4. Test the result. Could an agent that was not in the room build this correctly from what is written? Where the answer is no, add what is missing.
5. Agree who owns each layer of your specification hierarchy: architectural contracts, BDD scenarios, and TDD tests.

**Output.** A specification for the next story precise enough to hand to an agent, and named owners for each layer.


## After the three sessions

The sessions cover three of the six team practices. The other three usually follow once these are in place.

- **Shared context stewardship.** Session 2 will have changed your shared context file. Name who looks after it, or set up a rotation, and review it in each retrospective.
- **Coordinated agent invocation.** Before you run several agents at once, agree who runs what against which part of the codebase and how parallel work is merged. Check first that your CI can cope with the volume.
- **Apprenticeship pairing.** If your team has juniors, pair them with agents while a senior observes, and make the senior's job explaining the agent's choices.

Treat each change as an experiment, as the sixth principle in [Six Principles for Adoption](/playbooks/agentic-ai-for-teams/adoption-principles/) suggests. Write down what you expect to improve and what must not get worse, choose one measure for each, such as review time, rework, or change failure rate, and look again after two sprints.

## Signs it is working

Look for these within a few weeks.

- Failures lead to spec updates before code is regenerated.
- Review comments discuss intent and boundaries more than style.
- Retrospective items about agent work turn into changes in the shared context.
- Junior engineers take part in specification sessions as well as implementation.
- The team can say which mode it is in, and why.

## Notes for coaches

- Session 1 often shows a team stuck because the organisation lacks something. Take the team's list to leadership. Coaching the team harder will not fix it.
- In session 2, people tend to blame the agent. Keep asking what the specification failed to say until the discussion reaches something the team controls.
- If session 3 produces specs written by one person, run it again. The practice is the shared conversation, and a document written by one person misses it.

## Status

This is a draft. It turns the team practices in the framework into sessions, and it has not yet been tested across teams. The suggested times are estimates. Expect it to change as teams use it, and please share what you learn.
