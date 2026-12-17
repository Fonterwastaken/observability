# Reviewer packet — draft, not submitted

Candidate title: Sparse-reference identification with restricted relative measurements: exact certificates and one-extra-query bounds.

Candidate mathematical contribution: In the static finite group model with singleton anchors and pairwise relative measurements restricted to a graph, exact zero-history and fixed-schedule costs are expressed through connected-set packing; adaptive minimax lies within one query of zero-history cost. Exact regimes and weighted/missing-anchor variants are derived. In a separate real residual model with bounded errors and a minimum change gap, the one-extra-anchor support theorem survives under explicit weighted-path margins. The latter is not exact amplitude recovery.

## Proof map
- R19–R20: component equivalence, certificate lower bounds, fixed schedule, one-extra upper bound, single-change formula, adversarial cut criterion.
- R20B: weighted forest optimum and missing-anchor impossibility.
- R20C: exact regimes and forest algorithm.
- R22A: path-error bound, disjoint zero locations, unique ambiguous block, anchor resolution.
- Lean: PCT.lean (safe discovery), Transfer.lean (support arithmetic), RelativeNoise.lean (group displacement and scaled-integer path lemmas). Full graph packing and complete real-valued theorem are not yet formalized.
- Tests: see README. Exact small instances, synthetic relative channels, and independent brute-force oracle for reference decoder.
- External hydraulic label audit: evidence against universal sparse-reference premise; no sensor inference or real hardware trial.

## Questions for independent reviewers
1. Is the additive-one theorem or exact target packing formula already known in bounded-size parity query decision trees, sparse synchronization, diagnosis, or another literature?
2. Are the lower-bound equality cases, nonabelian shift proof and target-external measurements treated correctly?
3. Is the weighted forest characterization complete? Are unavailable anchors and prior coverage correctly scoped?
4. Is the bounded-noise result genuinely distinct from existing sparse set-membership diagnosis? Does a weaker or more realistic physical assumption suffice?
5. What would count as a useful nontrivial main theorem and credible empirical comparison?

## Release language
Allowed: "We are developing and testing mathematical limits of sparse-reference capability discovery in restricted sensing models." Not allowed yet: "universal physical API", "solved arbitrary physical observability", "novel theorem confirmed", "independently reviewed", or "hardware certified." The result is a research candidate. No reviewer has been contacted or provided approval. No open-source license was selected; public visibility is not an explicit license. Confirm intellectual property and licensing before an actual release. Do not submit a manuscript as final until full proof/novelty review and scope alignment.
