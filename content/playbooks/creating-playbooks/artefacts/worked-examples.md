---
title: "Worked Examples"
order: 130
section: artefacts
updated: 2026-10-12
tags:
  - creating-playbooks
---


**Five well-known "playbooks" and playbook-adjacent documents run through the [Is It a Playbook](/playbooks/creating-playbooks/artefacts/is-it-a-playbook/) test. In most, the word playbook is mostly marketing, and the failures teach more than the passes.**

Each example gets the five questions, a verdict from the neighbour table, and what it tells anyone building a collection. A test like this only earns trust when you run it in public on documents people already know.


## Atlassian Team Playbook

The closest structural match in the wild: a collection of named plays, each with a trigger situation, a facilitation procedure, materials, and a time estimate, plus guidance on where to start and what order to run them in.

1. **Decomposes into plays?** Yes. At the form level, this is the genre done properly.
2. **Says when each play applies?** Mostly. Plays name the team situation they address, though some drift toward "run this quarterly" scheduling rather than situational triggers.
3. **Says when not to?** Weakly. When-not-to sections are mostly missing, which implies every play suits every team.
4. **Observable signals?** Partially. Some plays describe what better looks like, while many settle for the workshop simply having occured.
5. **Judgement required?** Yes. The plays assume a facilitator reading the room.

**Verdict:** a genuine playbook, with the caveat that nearly every play is a facilitated workshop—and that is only one kind of play.

**The lesson:** best-in-class codification can coexist with invisible governance. There is no public evidence trail, no retirement, no visible mechanism for a team's local improvement to change the standard play. Writing good plays and keeping them alive are separate skills.


## US Digital Services Playbook

Thirteen public-domain plays for building government digital services, each paired with a checklist and key questions.

1. **Decomposes into plays?** Yes—thirteen of them, numbered.
2. **Says when each play applies?** Only implicitly. The whole document assumes one overarching situation: you are building a US government digital service. Within that, the plays are sequenced rather than individually situated.
3. **Says when not to?** No.
4. **Observable signals?** The key questions act as weak signals—better than nothing, though softer than observable behaviour.
5. **Judgement required?** Yes.

**Verdict:** a playbook for a single situation, closer to an adoption sequence than a collection of situated plays.

**What to take from it:** when one broad situation covers the whole document instead of each play naming its own, you have written a programme. Readers struggle to lift a single play out without dragging the rest of the programme's assumptions along with it.


## The DDaT Playbook (UK Cabinet Office)

Procurement and delivery policy for public sector digital, published as a playbook and mandated across the public sector.

1. **Decomposes into plays?** No. It breaks down into policies.
2. **Says when each play applies?** Not applicable. Policies apply always, which is the point of policies.
3. **Says when not to?** No, and it couldn't—mandatory guidance with a when-not-to wouldn't be mandatory.
4. **Observable signals?** Compliance checkpoints, not practice signals.
5. **Judgement required?** Explicitly minimised; the document exists to constrain judgement.

**Verdict:** a methodology-adjacent policy framework wearing the playbook label. This is the methodology trap in government form: when-not-to deleted, plays made mandatory, and certainty treated as the main feature.

**What to take from it:** the label sets the reader's contract, and here the mismatch creates real friction. A supplier picking up a "playbook" expects situated judgement but instead hits compliance rules. There is nothing wrong with publishing policy—calling it a playbook is what muddies the water.


## GitLab Handbook

Over 2,000 pages detailing how the company runs, published openly and updated via merge request.

1. **Decomposes into plays?** No. It consists of operating procedures, policies, and reference pages.
2. **Says when each page applies?** Organised by org structure and topic rather than situation.
3. **Says when not to?** Rarely.
4. **Observable signals?** Seldom in the content itself; for the handbook system, yes, which is where it gets interesting.
5. **Judgement required?** Varies by page, with plenty of it deliberately procedural.

**Verdict:** an exceptional operating manual. At 2,000 pages it fails the steal test, and it was never trying to pass it.

**What to take from it:** this is the reference implementation of the govern stage running in public at scale. Anyone can propose a change via merge request, pages have owners, and every change keeps its history. The improvement-to-standard loop works better here than in any document that actually calls itself a playbook. Its failure mode is just as instructive: at that size, staleness is always sitting somewhere in the corpus—the museum piece antipattern spread thin across thousands of pages.


## GOV.UK Service Manual

Guidance for teams building and running public services to meet the Service Standard, maintained by named communities of practice and backed by an assessment regime.

1. **Decomposes into plays?** No. Guidance topics—some procedural, some explanatory.
2. **Says when each applies?** By delivery phase, which gets closer to situating than most collections manage.
3. **Says when not to?** Occasionally, putting it ahead of most of this list.
4. **Observable signals?** The Service Standard assessments act as a real signal mechanism.
5. **Judgement required?** Yes, within the boundaries the Standard sets.

**Verdict:** a manual paired with a standard. It fails the verb test, isn't a playbook, and isn't trying very hard to look like one.

**What to take from it:** this is the broadcast antipattern made to work, and there is an honest tension inside it. GDS's stated intent is trust and discretion: their guidance starts with the why so experts can stop early, offers multiple models instead of one prescription, and explicitly rejects treating the manual as assessment prep (on the view that if you build a good service, the assessment looks after itself). Even so, the assessment gate is still what drives engagement. Both things are true at once: the intent is pull, while the assessment provides the push. That combination works when thousands of teams must clear a common bar, but it would suffocate an environment where local variation drives improvement. Broadcast is an antipattern for playbooks, not a universal law of guidance.


## What the survey shows

Two things stand out, and they pull in opposite directions.

First, good codification and good governance rarely show up in the same place. Atlassian and USDS codify plays competently and govern invisibly; GitLab governs superbly and has no plays. None of the five does both.

Second, that gap is either an opportunity or a warning. Either the field genuinely lacks a collection with situated plays and a working improvement loop, or doing both together is harder than a tidy lifecycle diagram suggests, and the surviving examples specialised for good reason. This playbook bets on the first reading. The first external uses will start showing which reading holds up.

*Hypothesis: writing and upkeep rarely happen together because writing is an author's skill and upkeep is an organisation's commitment, and most playbooks have only one of the two behind them.*
