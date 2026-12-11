---
title: "Acknowledgements and References"
order: 100
updated: 2026-10-08
tags:
  - agentic-ai-for-teams
---


**Mainly for:** Anyone checking where an idea came from, and how much weight the framework puts on it.

## How sources are weighed

Claims about Agentic AI travel fast and lose their caveats on the way. The framework weighs its sources by four rules.

**More scrutiny for sources that agree with us.** A source whose conclusions suit its author's commercial interests, or confirm what this framework already argues, gets more scrutiny. Agreement is not evidence of being right.

**Correlated agreement counts once.** Several practitioners agreeing is not independent confirmation if they share a community, conference circuit, citation network, or commercial interest. The continuous delivery, XP, DDD, and Team Topologies communities overlap heavily, and so do their conclusions. The author of this framework belongs to that cluster, which is a reason to discount its convergence on the framework's views and not a reason to trust it.

**Trace claims to the primary source.** Statistics change as they are repeated. Hedges disappear, observational findings become causal ones, and vendor framing starts to look like consensus. Where the framework cites a figure, it cites where the figure came from.

**Distinguish evidence from precedent and framing.** A company's published architecture can show that a design is possible. It does not show the design works in general. The framework marks which sources it uses as evidence, which as design precedent, and which only for vocabulary.

The framework applies these rules to itself. Where its own claims rest on experience rather than measurement, it says so.

## Sources and intellectual debts

The amplifier framing in Part 1 cites DORA's 2025 State of AI-assisted Software Development report.

The individual adoption stages in Part 3 are adapted from Steve Yegge's "Evolution of the Programmer" model and Daniel Jones's "11 Stages of Agentic Coding."

The Theory of Constraints framing in Part 3 applies Eliyahu Goldratt's principle that improving any step other than the binding constraint does not raise throughput. The account of AI acceleration worsening downstream dysfunction applies that principle directly.

The adoption sequence in Part 4 draws on Bryan Finster's work on sequencing delivery improvement.

The remediation sequence in Part 4 is original to this framework. It is consistent with Jason Gorman's observation (Codemanship, "Stuck In A Doom Loop? Drop A Gear") that teams caught in AI-amplified chaos benefit from reducing agent autonomy before increasing it. Gorman's "AI-Ready Software Developer" series works at the practitioner level, and this framework's organisational focus complements it.

The spec-driven development position in Part 5 draws on emerging practice documented by GitHub (Spec Kit), Thoughtworks, and AWS (Kiro), set in an XP and Continuous Discovery context. The BDD and Example Mapping material draws on the foundational work of Dan North, Gojko Adzic, and Matt Wynne.

The spec-gap principle in Part 5 draws on Bryan Finster's agentic-dev-team experiments and Charity Majors's writing on engineering discipline.

The spec evolution practices in Part 5 draw on analysis by Lilia Abdulina and Vitaly Sharovatov (BeyondQuality) of the broken feedback loop in AI-accelerated development, and on Bryan Finster's persistent task memory in his agentic-dev-team implementation.

The mutation-testing material in Part 5 draws on the academic literature that begins with DeMillo, Lipton, and Sayward (1978) and on the tools that now apply it. Using it as a routine gate for AI-written tests is an adaptation for agentic work. The eval-driven development position draws on the TDAD (Test-Driven Agent Development) paper.

The evaluator-independence and requirements-independence material in Parts 5 and 9 draws on Adrian Cockcroft's retort experiments.

The management discussion in Part 7 draws on Douglas McGregor's Theory X and Theory Y.

The adoption principles in Part 8 derive from the reasoning in the Future Friendly manifesto by Brad Frost, Luke Wroblewski, Scott Jenson, and others, reframed for technology adoption. The runtime-discovery discussion under the second principle draws on Grab's engineering blog post on building and running AI agents at scale, as a design precedent.

The team design questions in Part 9 draw on Matthew Skelton and Manuel Pais's Team Topologies. The enabling-team framing applied to quality coaching in Part 6 draws on the same work. The cognitive load questions refer to work by Skelton, Pais, Weis, and Morgadas.

The underwriting pack specified in Part 9 develops a concept Stuart Winter-Tear originated in conversations on AI governance escalation.

The discussion of tooling commoditisation in Parts 2, 5, and 9 draws on the published architecture of re:cinq's Lore, specifically its MCP-based agent coordination, persistent memory layer, and per-repository governance features. References to Lore describe its published design and are not an endorsement.

The status and date labelling in the overview, and the gate map in the Readiness Diagnostic, adapt conventions from Made by Many's published agentic playbook. The gate map adds the column on independence of the standard, which that playbook does not have.

The write-back risk in Part 5 was prompted by vendor designs that feed agent activity back into shared context, including Atlassian's published Teamwork Graph. It is cited as a design that exists and not as evidence of how it behaves.

The measurement pairing in Part 9 draws on He, Vasilescu, and colleagues' 2026 longitudinal study of an enterprise mandate to double merged pull requests per engineer, which reports throughput with merge and revert rates, and treats it as observational evidence. The guidance on measuring after novelty wears off is consistent with Atlassian's published analysis of its own tooling, a vendor study of its own product.

Steve Yegge's Gas Town and Beads projects informed the multi-agent coordination and persistent task memory discussions in Parts 3 and 5.

## Thanks

This framework grew out of years of working alongside brilliant practitioners at Armakuni. For the conversations, the challenges, and the shared commitment to returning joy and creativity to the world of software: Zenon Hannick, Andrea Laforgia, Tom Oram, Billie Thompson, Ash Sehra, Victoria Tuck, Faye Benfield, Mark Bradley, Ricardo Vargas, Darren Jones, Shane Harger, Ben Dodd, Tim Savage, and all the other brilliant minds at Armakuni, present and past.
