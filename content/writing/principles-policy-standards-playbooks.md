---
title: Principles, policy, standards, playbooks, and a Way
date: 2026-06-15
summary: How the artefacts of governance relate, why playbooks should feed standards rather than the other way round, and where a Way of rational defaults fits.
---

Most organisations have all four. Principles on a poster, policy in a handbook, standards someone gets assessed against, and playbooks in a wiki. They are rarely clear about how the four relate, and that confusion costs them. Teams comply on paper, standards go stale, and real practice ends up living somewhere nobody governs.

## Two axes

The four differ on two things: how binding they are, and how specific they are.

- **Principles** say what you value and why. They guide judgement when nothing else covers the situation.
- **Policy** says what must or must not happen, and who is accountable. It carries authority, but it usually says little about how to comply.
- **Standards** define what good looks like in terms you can test. They are how policy gets assessed.
- **Playbooks** describe proven ways of getting there in a given context. You can depart from them without breaking anything, as long as you still meet the standard.

Principles are low on both axes. Policy is binding but abstract. Standards are binding and specific. Playbooks are specific and optional.

![A grid of binding, presumed, and advisory rows against abstract, specific on outcome, and specific on method columns. Policy and standards are binding, mandated method is the trap, a Way of rational defaults sits in the presumed row, and principles and playbooks are advisory.](/images/writing/principles-policy-standards-playbooks/governance-grid.svg)

The wording of a document won't tell you which one it is. The consequences will. The GDS Service Standard reads like a set of principles ("Understand users and their needs"), yet it works as a standard because there is an assessment and you can fail it. The test I use is to ask what happens if someone deviates, and who can approve an exception. If nothing happens, it's guidance, whatever it calls itself.

## The cascade runs both ways

The usual story is top-down. Principles inform policy, standards make policy concrete, and playbooks help people meet standards.

In practice, most good standards started as practice that worked. Someone did something, it spread, and only then did anyone write it down as a requirement. If governance only runs top-down, standards drift away from how work actually gets done, and teams learn to comply on paper while working around them.

So the effort belongs in the joins between the layers. Where do exceptions get granted? How do lessons from playbooks reach the standards? Without those paths, policy stops changing, standards go stale, and playbooks become the only place real practice lives.

## How playbooks feed standards

The loop runs roughly like this.

1. **A team does something that works.** It's local and unproven, a candidate play at best.
2. **It gets written down and reused.** Other teams try it. Its value now comes from variation: where it worked, where it didn't, and what people adapted.
3. **A pattern appears in the results, not the steps.** Teams reach the same outcome by different routes. That outcome is what becomes the standard.
4. **The standard sets the bar, and the playbook stays as one way to clear it.** Failed assessments and workarounds go back into the playbook.

The third step is the one organisations get wrong. You promote what a play reliably achieves, and leave what it tells you to do as advice. "Teams can deploy on demand without a change board" is a standard. "Use trunk-based development with feature flags" is a play.

It goes wrong in predictable ways. A play gets promoted because the teams using it succeeded, when they may have succeeded for other reasons. A play proven in product teams becomes a standard for platform teams, where the outcome means something different. Once an outcome is binding, teams optimise for the assessment. And the playbook keeps learning while the standard never gets revisited.

## The trap, and a qualification

That suggests a rule: mandate outcomes, never methods. Binding and specific about method is where governance goes wrong. It happens when a standard is hard to test, so the organisation checks whether people followed a procedure instead.

But Toyota's standard work specifies method, and it's binding. The difference is who owns it and how fast it changes. Standard work is the current best known way, written by the people doing the work and expected to improve. It's a baseline, not a ceiling.

So the trap is method specified from a distance, with no path for change. A better test than abstract versus specific is this. Can the people closest to the work change it, and how long does that take?

## Where a Way fits

A Way, in the sense of the GDS Way or an organisation's own set of rational defaults, isn't a fifth item on the grid. It adds a third setting to the binding axis: presumed. A default holds unless a team gives a reason not to follow it. Deviating stays legitimate, but it's never free.

That changes three things.

**A Way can safely be specific about method.** The GDS Way names languages, hosting, and tooling. That's the cell I called a trap, and a Way escapes it because the method is presumed rather than mandated. A team that diverges with good reason isn't in breach. It's producing evidence.

**A Way gives the loop somewhere to live.** Every recorded deviation tells you whether the default still fits. If deviations pile up, the default is wrong. If none ever happen, it may be too vague to matter, or it may really be a standard and should say so.

**It turns the principles arrow around.** In a Way built from rational defaults, values emerge from the defaults an organisation actually keeps. Principles come afterwards, as a description of them.

## How a Way holds the loop

A Way gives every default a life. A default can enter from practice, hold under pressure from deviations, and leave either by hardening into a standard or by being retired. For that to happen, a few things need to be true.

- **Deviations get recorded as evidence.** Ideally in the same place as other decisions, such as an Architectural Decision Record. The record matters more than any approval.
- **Someone owns the Way and has a way to change it.** A small enabling team or a community of practice. If the Way is kept as docs-as-code, changing a default is a pull request with the deviation evidence attached.
- **Defaults get reviewed on a cadence,** against three signals: how often teams deviate, how long since the default last changed, and what happened to teams that followed it.
- **A default has two exits.** It hardens into a standard when deviating causes harm, usually where teams integrate. It's relaxed or retired when deviations are frequent and harmless.

The loop is weaker than it looks in four places.

- **Explaining has to cost less than ignoring.** If a deviation record takes more effort than quietly doing your own thing, teams drift silently. The data then says everyone complies, exactly when that's least true.
- **It ratchets.** Incidents push defaults towards hardening, and nothing pushes them back. Without a deliberate trigger to relax a default, such as an expiry date, a Way slowly turns into policy.
- **Deviation records only show where teams diverged.** They say nothing about where a default quietly caused harm in the teams that followed it. Outcome data has to sit beside the deviation log.
- **A Way can't make anything binding on its own.** Hardening a default into a standard needs authority the Way doesn't have.

## An open question

That last point is the one I keep returning to. Is a Way a governance mechanism, or the way governance senses what's happening?

If it's the second, the job of a governance body changes. It rules on what the Way surfaces, rather than writing rules itself. That's a lighter and more proportionate model. It also depends entirely on the Way being honest.

One question tells you whether it is. When did a deviation last change a default? If nobody can remember, the presumption has hardened into a rule.
