---
title: "Format and Access"
order: 70
updated: 2026-10-12
tags:
  - creating-playbooks
---


A playbook nobody can reach fails before anyone gets a chance to use it. Default to public, make sure everyone inside the organisation can read it at a minimum, and never make reading or proposing changes depend on technical wizardry.

Access decides whether the improvement loop can run at all, so it cannot be an afterthought bolted on after the writing. A local improvement will never become the new standard if the person who found it has to learn a new toolchain just to read the play or suggest a change.

## Play: default to public

**When:** starting a collection, or reviewing one that drifted private out of habit rather than a deliberate choice.

**The action:** publish openly unless a specific play has a clear reason to stay internal. Make the exception per play, not for the whole collection. Client-confidential details get anonymised during extraction, not locked behind a login at publication.

**Signals:** people outside the org cite, steal, and challenge your plays. Outside pushback is free quality control. A public collection also works as a recruitment instrument: candidates arrive already knowing how you work, and authors take pride in work that is out there.

**When not to:** when a play's situation or examples would expose client work, security posture, or people who didn't agree to appear, and anonymising it would gut the play. Keep that play internal and note in the public collection that it exists.

## Play: separate the reading path from the change path

**When:** choosing where the collection lives.

**The action:** keep the master copy as plain text under version control, because diffs, history, proposals, and owners make the govern stage cheap. Serve the reading path as ordinary web pages, at stable links anyone can open in a browser—no login where public, single sign-on at most where internal, and never a repository clone.

**Signals:** the least technical person in the organisation can get from "I have a problem" to reading the right play without asking anyone for help or permissions.

**When not to:** a tiny team all fluent in the same tools can collapse the two paths. The moment one person isn't fluent, split them—because that person is usually who the collection needs to reach most.

## Play: make proposing as easy as complaining

**When:** the improvement-to-standard loop is live.

**The action:** offer at least one proposal route that requires no tooling beyond what everyone already uses. A form, an email address, a comment thread. The maintainer turns it into a change under version control. Git-fluent people can raise changes directly, but knowing git should never be the entry fee.

**Signals:** proposals arrive from people who could not have raised a merge request. If every edit comes from the technical few, the loop only samples part of the organisation, and the plays will gradually drift toward the habits of the people who know how to operate the door.

**When not to:** never in an organisational context. The whole point of the loop is that improvements come from where the work happens, and plenty of that work is done by people who don't use git.

## Antipattern: the wizard's tax

Choosing tools for the maintainer's convenience and accidentally letting those tools decide who gets to participate. Version control is the right home for the master copy, yet it is also a fluency test most of an organisation will fail. When reading requires cloning a repo and proposing requires a pull request, the playbook quietly becomes the property of the people who can operate it. GitLab's handbook works that way and works well, largely because git fluency is a hiring condition there. That is a condition of their model, not a portable practice; copying the mechanism without the hiring condition gives you the tax without the benefit.

You can tell it is happening when the people closest to the work are never the ones proposing updates.

## Copies, decks, and printouts

The master copy is text. Everything else is a copy generated from it: a PDF for an executive who wants to read offline, a slide deck for a briefing, cards for a workshop wall, and a print layout, because people ask for paper more often than screen-first teams expect. Copies help good practice spread, because they make plays easy for other teams to see and borrow.

Two rules keep copies honest. Nobody edits a copy, because the moment people edit the deck or the PDF, there are two competing versions. And a copy never carries the last-tested date or status, because it cannot keep them accurate. A deck is out of date the moment it is exported, and pretending otherwise gives it false authority. Point every copy back at the playbook's own pages.

A slide deck can still be part of a play's kit, where the action itself is a facilitated session, and the slides are the facilitation material. That differs from the deck being the play; the split is about ownership: the kit travels with the play, while the play lives in the collection.

*Hypothesis: the reading path matters more than the licence. An openly licensed collection behind a login gets less external challenge than an all-rights-reserved page anyone can open. I have not tested this.*
