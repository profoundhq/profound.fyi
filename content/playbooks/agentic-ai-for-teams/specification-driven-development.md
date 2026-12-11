---
title: "Specification-Driven Development"
order: 45
updated: 2026-10-08
tags:
  - agentic-ai-for-teams
---


**Mainly for:** Engineering teams and coaches. CTOs should read the opening section and Verifying the verifier.

## The unifying frame

In agentic work, TDD and BDD stop competing once you see both as instances of a broader pattern: specification-driven development. SDD treats specifications as the primary artefact of software development. Code is generated from human-authored specifications. The specification defines external behaviour: input and output mappings, preconditions, postconditions, invariants, constraints, interface types, integration contracts, and sequential logic.

The idea is old. It rediscovers Specification by Example (Gojko Adzic), BDD (Dan North), and the collaborative specification practices that came before the current wave of AI tooling. What makes it newly practical is that agents need unambiguous, structured instructions. Vague prompts produce code that looks right and misses the intent. Imprecise specifications always had a cost. Agents make it immediate and visible.

Example Mapping (Matt Wynne) is the practice to introduce first. It is a structured conversation that surfaces assumptions through concrete examples. A team takes a story, identifies its rules, finds examples that illustrate each rule, and flags the questions it cannot yet answer. The shared understanding the team builds matters more than the document it produces. Whether a human or an agent then implements the story comes later.

What happens after the conversation does change. When the implementer was a human in the room, gaps in the written output were tolerable, because the developer carried context from the discussion. An agent was not in the room, so the written output is its whole brief. Example Mapping's output therefore needs higher fidelity than before, precise enough to constrain an implementer that cannot ask questions halfway through. The practice is the same and the precision standard for its output is higher.

One consequence follows directly. **No downstream workflow recovers information that a specification never stated.** Better agents, more review, and more tests all work on what the specification expressed. Bryan Finster's agentic-dev-team experiments and Charity Majors's writing on engineering discipline arrive at this from different directions. Both sit in closely connected practitioner communities, so their agreement is correlated rather than independent. Treat the principle as strongly held and not yet proven.

The failure to watch for is mistaking the tool for the practice. Teams that adopt Gherkin without the collaborative thinking behind it end up with brittle, slow test suites nobody wants to maintain. Spec Kit, Kiro, nWave, and OpenSpec will repeat that pattern wherever the underlying practice is missing.

## The specification hierarchy

The hierarchy has three core layers, each written by different roles at a different cadence.

- **Architectural contracts and OpenAPI at the top.** Senior engineers and architects write these, and they change rarely. They cover interface boundaries, integration contracts, and system-level invariants.
- **BDD scenarios in the middle.** Product and engineering write these together through Example Mapping or a similar structured conversation, and they evolve through discovery. They express business behaviour in executable form.
- **TDD tests at the bottom.** These are often agent-generated and human-reviewed, and they catch fine-grained implementation errors.

Two parallel layers sit alongside the core. Design specifications (interaction patterns, design tokens, accessibility constraints, and annotated prototypes) describe experience, which behavioural specifications leave out. [Role Positions](/playbooks/agentic-ai-for-teams/role-positions/) covers them under design. Evals define acceptable output for non-deterministic components and are covered at the end of this part. A further candidate, executable exemplars such as a spike kept as a reference implementation, is listed in [Open Questions](/playbooks/agentic-ai-for-teams/open-questions/).

The team's primary output is the hierarchy. Agents produce code that satisfies it, and humans write, own, and evolve it. Writing means different things at different layers. Seniors write architectural contracts directly. BDD scenarios come out of collaborative sessions. Agents may suggest TDD tests, and those tests sit below the human-written layers.

That makes shared spec authorship, named in [Maturity Models](/playbooks/agentic-ai-for-teams/maturity-models/) as a team practice, the central discipline of an agentic team. The hierarchy belongs to the team. When specs become the property of particular individuals, or are handed off to a separate architecture or product function, the team usually ends up with a hierarchy it does not fully understand and cannot evolve when it needs to.

**Is this big design up front?** Naive SDD treats specs as complete definitions written before any code. This framework treats them as the most precise statement of current understanding, refined continuously through feedback. That is agile practice.

## Spec evolution: closing the broken feedback loop

Saying that specs are hypotheses refined through feedback means little without a mechanism for how they change. Before agents, human learning carried the loop from testing back to implementation. A developer who caused a payment-flow incident took that experience into every later decision. Agents break this loop. An agent has no persistent model to update. A failing test teaches the human something, and the agent starts the next session roughly fresh. The same class of bug can recur indefinitely.

So spec evolution has to become a deliberate practice. When a test failure, production incident, or user research finding shows a specification was wrong or incomplete, the team's first response is to update the specification before regenerating any code. The spec change is the durable learning. The code change can be thrown away.

In practice that means three things. Test failures trigger a spec review before regeneration, so the question becomes what the spec failed to express. Production incidents produce specification patches, such as new BDD scenarios, tighter architectural contracts, or new invariants, that prevent the same class of failure whichever agent or human next touches the code. Over time the hierarchy accumulates the team's domain understanding and becomes the persistent knowledge that individual agent sessions lack. The spec becomes the team's memory.

Practitioner-builders keep reinventing ways to hold state outside the agent. Bryan Finster's persistent task memory in his agentic-dev-team implementation, Steve Yegge's MEOW stack and Beads in Gas Town, and re:cinq's temporal knowledge graph in Lore are three examples. They use different vocabularies and share one observation: an agent without persistent state forgets everything between sessions, so the team's learning has to live somewhere that survives them. These builders work in overlapping circles, so treat this as correlated agreement. The framework's position is that the specification hierarchy is the right home for that learning. The practitioner systems agree it needs a home and do not yet agree on what kind.

## Automated extraction: useful substrate, not replacement

A second wave of tooling automates parts of this loop. Platforms such as re:cinq's Lore extract facts from PR feedback and session summaries, store them in a temporal knowledge graph, and retire older facts when newer ones contradict them, typically when embedding similarity crosses a fixed threshold. This is mechanised spec evolution. It captures passive learning that would otherwise be lost between sessions, and it does not depend on anyone remembering to write the lesson down.

It cannot replace deliberate practice, for three reasons. Automated extraction has no model of authority. A senior engineer's considered architectural decision and an agent's hasty PR comment look the same to a fact extractor, and the most recent usually wins. Deliberate spec evolution keeps the authorship hierarchy intact, with human-written architectural contracts and BDD scenarios as the authoritative layers. Embedding-based invalidation is also a similarity heuristic with no grasp of meaning. Two facts can read alike and apply to different contexts, for example "we use UUIDs for new tables" in one service and "we use auto-incrementing integers in legacy tables" in another, and a similarity threshold will quietly merge them. Finally, extraction captures what was decided and misses why, and the why is usually where tacit knowledge sits.

A further risk appears when agent output is written back into shared context. Some platforms record every agent session's decisions in a shared store that later agents read as context, and describe this as knowledge compounding with use. Errors compound the same way. An agent's mistaken assumption, written back, becomes what the next agent is told the organisation knows, and nothing in the loop distinguishes it from a decision a person made. This is generator and evaluator collapsing into one loop at organisational scale. Treat any write-back loop as an anti-pattern unless it meets three conditions (a position).

- **Provenance on every entry.** Each item records whether a person wrote it, an agent wrote it, or a person verified what an agent wrote.
- **Agent-written context is never authoritative on its own.** It can inform later sessions. It cannot override the human-written layers of the hierarchy until a person has verified it.
- **A way to retire it.** Someone owns removing context that turns out to be wrong, and can find everything that was derived from it.

Use automated extraction where it is available, and add deliberate practice on top: scheduled spec reviews, human-written decision records for the architectural and BDD layers, and a standing retrospective question about whether the hierarchy has drifted from the team's current understanding. The tooling handles capture. Deciding what is worth capturing, and why, stays with the team.

## Verifying the verifier

Spec evolution assumes the specifications can be trusted. In agentic work that cannot be taken for granted. When agents write both the implementation and the tests that constrain it, a circularity appears that classical TDD never faced. A human writing a failing test first holds a model of correctness against the agent's code. An agent writing the test may encode its own misunderstanding.

Four practices address this.

**Authorship boundaries.** Humans write the architectural contracts and acceptance-level BDD scenarios, and these are the authoritative constraint. Agents can generate and suggest TDD-level tests, which sit below the human-written layers. The authorship hierarchy matches the specification hierarchy.

**Mutation testing as a routine gate.** If an agent's tests still pass against a deliberately mutated implementation, they are not constraining what they claim to. Mutation scores become a standing condition of trust in AI-generated test suites instead of a periodic audit.

**Independent evaluation.** For critical paths, some tests are written and maintained outside the agent's loop, often by a different role such as a quality coach, security, or platform. A separate role helps and is not enough on its own. If the evaluating role uses the same underlying model as the generating role, it shares that model's blind spots however it is prompted. The same applies to an evaluator built on a different architecture but trained to reproduce the generating family's output. Real independence needs a different model, a human, or a fixed external reference.

**Requirements independence.** Adrian Cockcroft's retort experiments score every implementation against a pinned, human-written requirements list that no agent can edit. The same agent may write both tests and code, but it does not set the standard it is measured against. Whether this makes independent test authorship unnecessary is an [open question](/playbooks/agentic-ai-for-teams/open-questions/).

**Who can block a merge.** Teams have to decide whether an agent reviewer can block a change or only advise. Both choices cost something. An advisory agent keeps a human as the gate, which keeps accountability clear and leaves review paced by people at a time when agents produce more changes than people can read closely. A blocking agent keeps pace with production, and the review it gives comes from the same model family as the code unless the team deliberately chooses otherwise. Neither is right in general. Decide it for each risk class, write the decision down, and revisit it when the volume of agent-authored changes grows. This is a decision point and not a recommendation.

Tests used as specification need the accountability of a specification. Tests written inside the loop they verify record what the implementation does, which is a different thing from what it should do. Telling the two apart is an organisational capability that tooling cannot supply.

## Emerging tooling

Tools are starting to put the hierarchy into practice. nWave, an open-source Claude Code agent framework from Brix Consulting, runs a six-wave workflow (Discover, Discuss, Design, DevOps, Distill, Deliver) that maps closely onto the core layers. Discuss produces requirements. Design produces architecture and ADRs, the contracts layer. Distill produces Given-When-Then acceptance tests, the BDD layer. Deliver implements through TDD against those specs. Each wave ends at a human checkpoint where a person reviews and approves the agent's artefacts before the next wave starts. GitHub's Spec Kit offers lighter scaffolding of the same kind.

A second category works differently. Platforms such as Lore are infrastructure for an organisation's whole agent fleet, sitting alongside the spec hierarchy instead of implementing it. They provide an MCP server for shared context, a temporal knowledge graph of accumulated facts, a pipeline that dispatches tasks to short-lived workers, per-repository approval gates, and per-call cost attribution. A team could use nWave for its workflow and Lore for cross-repository memory and governance, so the two categories complement each other. They demand different organisational commitments, though. Teams can adopt scaffolding tools one at a time. Platform tools need the organisational infrastructure described in [Maturity Models](/playbooks/agentic-ai-for-teams/maturity-models/) before adoption makes sense, which places them at O3 and above. These descriptions come from the tools' published documentation and have not been independently tested.

These tools support the pattern and also show a tension. According to its documentation, nWave uses 22 specialised agents, 11 of them peer reviewers. That is a lot of orchestration, and it sits at I10 on the individual scale. Teams adopting tools like this need the governance and observability capabilities described in [The Management Question](/playbooks/agentic-ai-for-teams/management-question/), and the coordination practices described in [Maturity Models](/playbooks/agentic-ai-for-teams/maturity-models/). They also need to avoid coupling their workflow to one tool or agent platform. The hierarchy itself, meaning the contracts, BDD scenarios, and architectural decisions, should be tool-agnostic and should outlast whichever framework runs against it. Own your interfaces and let the implementations change.

## Eval-driven development: the non-deterministic frontier

BDD works for deterministic code generation, because Given-When-Then assumes the expected outcome is knowable. Agentic systems increasingly include non-deterministic components such as LLM-based features, recommendation engines, and generative output, where the same input can produce different outputs. For those, BDD's contract breaks.

Eval-driven development is a separate paradigm with its own feedback loops, and it cannot be treated as BDD with tweaks. Evals define quality boundaries instead of exact outputs: relevance thresholds, safety constraints, consistency measures, and regression baselines. The question changes from "does this output match?" to "is this output acceptable?" That needs different specification skills, different tooling, and a different idea of correctness.

Teams should separate agentic coding, where BDD still works because the output is deterministic code, from agentic behaviour, where evals are needed. The TDAD (Test-Driven Agent Development) paper sets out this distinction, and DeepEval is an accessible place to start. Both are early, and both point in a sound direction.

## What this asks of you

**CTOs and engineering leaders.** Treat specification quality as the bottleneck worth investing in. That means protecting time for spec work, funding independent verification on critical paths, and choosing tools that leave your specifications portable.

**Engineering teams.** Make a spec change your first response to a failure, before you regenerate any code. Decide who writes each layer of the hierarchy. Add mutation testing to your quality gates. When you review agent work, ask what the spec failed to say.

**Coaches.** Introduce Example Mapping first and help teams raise the precision of what it produces. A useful test is whether an agent that was not in the room could build the story correctly from the written output. Watch for teams adopting a spec tool without the conversation behind it.
