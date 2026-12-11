---
title: "Changelog"
order: 110
updated: 2026-10-08
tags:
  - agentic-ai-for-teams
---


Substantive changes to the framework. Minor formatting and copy edits are not listed. Earlier entries keep the wording of their time.

## 8 October 2026

**Status and date on every page, and four labels for claims.** Every page now shows its status and the date it last changed. The overview defines four labels for claims (position, hypothesis, working estimate, and open), asks anyone quoting the framework to quote the label and date with the claim, and states that repetition never upgrades a label.

**Readiness Diagnostic: a gate map and a behavioural standard control.** Lens 3 now asks teams to map each checkpoint from inherited code to production, recording what is checked, by a machine or a named person, who wrote the standard each check uses, and whether that standard is independent of the code. A new control asks who wrote the behavioural standard on a critical path and whether the agent that wrote the code could have changed it.

**Specification-Driven Development: write-back loops named as an anti-pattern.** Agent output written back into shared context that later agents read compounds errors as readily as knowledge. The part now sets three conditions for such a loop: provenance on every entry, no authority for agent-written context until a person verifies it, and a way to retire wrong context. Lens 4 of the Readiness Diagnostic gains a matching question.

**Specification-Driven Development: whether an agent reviewer can block a merge, set out as a decision point.** The trade-offs of advisory and blocking agent review are described, with no recommendation either way.

**Open Questions: measurement pairing, the denominator, and who owns the instrument.** Speed figures are now always reported with a quality figure for the same work. Smaller tickets inflating throughput is named as a confound. Merged pull requests per engineer is listed as a volume metric when used as a target. Studies measured with a platform the vendor owns are noted as self-grading.

**Open Questions: code as its own specification recorded as a position the framework argues against.** Added under executable exemplars.

**Adoption Sequence: the try stage measures a team over a longer window.** Exit criteria now ask for team-level measurement against a pre-adoption baseline, run long enough for novelty to wear off, with two to three months as a working estimate.

**Acknowledgements.** New sources acknowledged: Made by Many's agentic playbook, Atlassian's Teamwork Graph design and Rovo Dev analysis, and He, Vasilescu, and colleagues' 2026 longitudinal study.

## 4 October 2026

**Specification-Driven Development: the hierarchy restated as three core layers with parallel layers alongside.** The part previously described a three-layer hierarchy while other parts added design specifications and evals as further layers. It now names the three core layers (architectural contracts, BDD scenarios, and TDD tests) and the parallel layers beside them (design specifications and evals). Whether executable exemplars, such as spikes kept as reference implementations, form a further artefact type is added as an open question.

**Specification-Driven Development: the spec-gap principle stated explicitly.** No downstream workflow, human or agent, recovers information a specification never stated. The part previously implied this. It now says it, cites its sources, and notes that those sources come from closely connected communities, so their agreement counts as correlated.

**Specification-Driven Development: verifying the verifier extended to evaluator independence.** A separate role is not enough if both roles use the same underlying model, or if the evaluator was trained to reproduce the generating model's output. Model independence is now a separate condition from role independence. Requirements independence, scoring every implementation against a pinned, human-written requirements list, is added as a fourth practice, drawing on Adrian Cockcroft's retort experiments.

**Six Principles: runtime discovery addressed under the interfaces principle.** The principle previously assumed contracts are always pinned in advance. It now recognises runtime tool discovery and describes layering, with pinned contracts at the transport boundary and discovery above it, as one way to hold both. Grab's published agent platform is cited as a design precedent and not as evidence.

**Core Thesis: evidence and falsification added.** The amplifier claim now cites DORA's 2025 State of AI-assisted Software Development report directly, noting its sponsorship and its reliance on self-reported data. A new section states what evidence would weaken the thesis.

**Acknowledgements: how sources are weighed.** A new section sets out the four rules the framework uses to weigh sources, including more scrutiny for sources that agree with it and discounting agreement from a single connected community, to which the author belongs. New sources are acknowledged: DORA, Cockcroft, Majors, and Grab.

**Unevidenced specifics relabelled across the framework and artefacts.** Recovery Playbook time-boxes, organisation sizes, and timing claims are now marked as working estimates. The claim that most organisations overestimate their maturity is marked as an observation from engagements. The claim that parallel team work halves time to adoption is now a hypothesis. A statement that industry data was "unambiguous" has been replaced with a narrower, sourced one. Claims about third-party platforms are marked as coming from published documentation and untested.

**Open Questions: three questions added, one reference corrected.** Added whether requirements independence makes independent test authorship unnecessary, whether executable exemplars are a distinct artefact type, and whether the framework holds up in the field. The underwriting pack description now refers to the three-dimensional maturity model instead of a two-axis one.

**Structure and references.** The overview lists all ten parts and reflects the rewritten Role Positions part. Part numbers in Acknowledgements and internal cross-references are corrected, and internal links point to current site paths. Malformed front matter in three files is fixed.

**Written for three named audiences.** The framework now addresses CTOs and engineering leaders, engineering teams, and coaches directly. The overview explains who it is for and gives each group a place to start. Every part opens with who it is mainly for and closes with what it asks of each group. The fifth principle's division of labour, with leaders setting guardrails, teams deciding within them, and coaches building capability, is made explicit as the idea that connects the parts.

**Readiness Diagnostic artefact added.** The diagnostic the framework has referred to since its first version now exists as a draft. It has six lenses (scope, flow and constraint, engineering controls, agentic safety, teams and individuals, and management and governance), an evidence rule that counts a control only when it can be shown working, criteria for placing an organisation on the maturity stages, and a report that feeds the Underwriting Pack section by section. Not yet tested.

**Team Starter artefact added.** Three sessions an engineering team can run: naming its current mode and practices, a retrospective on agent-authored work, and shared spec authorship. Drafted from the framework's team practices and not yet tested.

**Recovery Playbook: guidance for internal coaches.** A new section covers coaches who cannot set leadership commitment as a condition of starting, with an untested approach for earning it.

**Stage numbering made distinct.** Individual stages are now written I1 to I11 and organisational stages O1 to O8, so "stage 2" no longer means two different things. O2 is described as supervised rather than pre-agentic, to match its definition.

**Artefacts made consistent with each other.** The Recovery Playbook now produces the first Underwriting Pack in step 2, using the Readiness Diagnostic's controls lenses, so leaders in a recovery can report to a board. Its time-box now covers steps 1 to 3 and the first re-adoption, with full re-adoption running over several quarters. The Adoption Sequence keeps pair-with-agent with a senior observing during remediation, matching the Recovery Playbook. The Underwriting Pack's worked example records each team separately, treats Acme's coverage threshold as Acme's own choice, keeps each example to a single tier, and separates accountability from the missing audit trail. Its dates now run from Q4 2026.

**Tokens, toil, and cost.** Open Questions now names two opposite failures in managing token spend, tokenmaxxing and token frugality, and sets out toil, measured on both sides of a change, as the basis for a business case. The Readiness Diagnostic takes toil and cost baselines. The Underwriting Pack reports spend as a financial risk and adds toil and cost measures. Token leaderboards and individual token quotas are listed as things not to measure.

**New guardrails.** The Adoption Sequence adds model and configuration changes, dependencies and secrets, and licensing and ownership to its agentic safety guardrails. The Readiness Diagnostic checks each of them, and a model change now raises the escalation tier in the Underwriting Pack example.

**Open Questions: three questions added.** Who owns the agent platform, what agentic adoption means for legacy code, and how organisations should talk to their people about agents and jobs.

**Overclaims relabelled.** Statements in the Recovery Playbook, Underwriting Pack, Maturity Models, Adoption Sequence, and Role Positions that asserted outcomes nobody has observed are now marked as expectations.

**Prose edited throughout.** Every part and artefact has been edited for plainer, more direct writing. Semicolons have been removed and em dashes reduced. Repeated constructions such as "not X, it is Y" and closing aphorisms have been thinned. Banned terms have been replaced.

## 2 May 2026

**Role Positions: rewritten as forces, not prescriptions.** Replaced prescriptive role definitions with a forces-based diagnostic. Each role section now describes the core pressure acting on it, poses diagnostic questions for teams, and flags observable anti-patterns. The section is explicitly framed as pre-descriptive - no organisation has yet produced the definitive account of how roles reshape around agentic workflows, and the playbook acknowledges this rather than prescribing answers. The Improvement Kata is recommended as the experimentation methodology for teams discovering their own role transitions.

**Adoption Sequence: organisational rollout layer added.** New subsection - try, scale, optimise - describing the organisational rollout pathway that runs in parallel to the engineering readiness sequence. Includes exit criteria for each stage, a pathway interaction table, cost as an adoption bottleneck, and shadow IT risk. References Jesse Vincent's Superpowers as a concrete example of the composable skills framework pattern teams build during the optimise phase.

**Adoption Sequence: guardrails expanded with agentic safety.** Step 2 now covers two categories: engineering foundations (unchanged) and agentic safety (new). Agentic safety covers sandboxing, data leak prevention, inference provider resilience, prompt injection, shadow IT, and audit/provenance. Each is framed as an organisational decision, not an implementation detail.

**Maturity Models: pre-agentic stages labelled explicitly.** Individual stages 1–3 relabelled as pre-agentic. Tier names updated: Novice → Pre-agentic, Beginner → Supervised agentic, Competent → Autonomous agentic. Framing paragraph added before stage 1 explaining the qualitative difference at the stage 4 boundary. Organisational maturity stages 1–2 similarly noted as pre-agentic.

**Open Questions: measurement section rewritten.** Added the evidence-bias problem (provider-funded studies with incentive issues). Token consumption repositioned as a cost-management concern, not a performance indicator. Agent-provenance percentage reframed as a diagnostic input rather than a performance metric, with both sides of the debate acknowledged. Specification health added as a leading indicator. Volume-based metrics explicitly flagged as misleading.

*Changes prompted by feedback from [Billie Thompson](https://github.com/purplebooth) (Armakuni), with thanks.*
