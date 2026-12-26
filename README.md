# Observability — Physical Capability Theory

Research program for automatic, evidence-backed discovery and transfer of physical device capabilities, including legacy infrastructure. Industry-neutral; Pulse is a potential implementation, not a mathematical assumption.

**Status: complete narrow mathematical review draft, not a validated breakthrough.** The unit-cost binary case is known (Dhagat–Gács–Winkler, SODA 1992); only the heterogeneous-cost extension remains a priority candidate. No deployment authorization or safety certification is implied. Real equipment requires authorized interfaces, known safety envelopes, qualified review and appropriate validation.

## Mathematical results
- [Foundations R1–R10](research/foundations.md)
- [R2B — mixed-belief cover theorem](research/R2B-safe-architecture.md)
- [R2C — polynomial feasibility oracle and lazy architecture optimization](research/R2C-architecture-optimizer.md)
- [R6B — robust safe discovery](research/R6B-robust-discovery.md)
- [R7B — exact locality under factorization](research/R7B-transfer-locality.md)
- [R19–R20 — exact relative-measurement transfer bounds](research/R19-R20-relative-transfer.md)
- [R20B — weighted costs and incomplete anchor access](research/R20B-weighted-transfer.md)
- [Transfer Lean lemmas](lean/Transfer.lean)
- [R20C — exact adaptive regimes and forest packing](research/R20C-exact-regimes.md)
- [R22A — bounded-error relative sensing](research/R22A-bounded-noise.md)
- [R22B — external hydraulic-label prior audit](research/R22B-hydraulic-prior-audit.md)
- [R22C — planned physical experiments](research/R22C-experiment-protocol.md)
- [Group and noise Lean lemmas](lean/RelativeNoise.lean)
- [Offline reference API](research/API_REFERENCE.md)
- [Reviewer packet (draft)](research/REVIEW_PACKET.md)
- **[R29B review paper v0.3 — exact weighted coordinate queries](research/MANUSCRIPT-R29.md)** · [LaTeX source](paper/R29B.tex)
- [Linked exact weighted lower theorem (Lean)](lean/Minimax.lean)
- [Decision-tree adversary](lean/DecisionPivot.lean)
- [R29 — semantic projection and robust grounding](research/R29-semantic-grounding.md)
- [R29B — exact weighted minimax theorem](research/R29B-weighted-grounding.md)
- [R29C — symmetry and sparse wiring limits](research/R29C-semantic-symmetry.md)
- [R29D — calibrated coverage wrapper](research/R29D-coverage.md)
- [Lean semantic cost lemmas](lean/Semantics.lean)
- [Semantic reference planner](src/semantic-grounding.mjs)
- **[R38–R40 — sparse fleet grounding with unknown absolute reference](research/R38-R40-fleet-grounding.md)**
- [R39B — general fixed anchor design](research/R39B-general-fleet-design.md)
- [Finite-group reference engine](src/fleet-grounding.mjs) · [fixed-design optimizer](src/fleet-design.mjs) · [Lean lemmas](lean/Fleet.lean)
- **[Fleet grounding manuscript v0.3](research/MANUSCRIPT-R40.md)**
- [R41A — general finite adaptive oracle](research/R41A-adaptive-fleet-oracle.md) · [implementation](src/fleet-adaptive.mjs)
- [R41B — executed raw-signal falsification](research/R41B-real-signal-falsification.md)
- [R42–R45 — release gates](research/R42-R45-release-gates.md)
- [R46 — task-relative matching](research/R46-task-relative-matching.md) · [code](src/task-matching.mjs)
- [R47 — assignment regret and exploratory calibration](research/R47-assignment-regret.md) · [code](src/assignment-regret.mjs)
- [Prior art and novelty ledger](research/PRIOR_ART.md)
- [Roadmap and publication gates](research/ROADMAP.md)
- [Lean core](lean/PCT.lean): mixed-belief equivalence and core compiled in an exact-source snapshot ([run 49982141645](https://github.com/Fonterwastaken/observability/actions/runs/49982141645)); canonical exact REST validation succeeds; see the verified run below.

## Reproduce finite checks
Requires Python 3 and Node.js; no third-party packages.
```sh
python3 tests/r1_certificate_check.py
node tests/check.mjs
node tests/architecture_dynamic_api.mjs
node tests/robust.mjs
node tests/locality.mjs
node tests/graph_transfer.mjs
node tests/group_transfer.mjs
node tests/weighted_transfer.mjs
node tests/forest_packing.mjs
node tests/noisy_support.mjs
node tests/reference_decoder.mjs
node tests/semantic_grounding.mjs
node tests/star_exhaustive.mjs
node tests/semantic_reference.mjs
node tests/semantic_symmetry.mjs
node tests/calibration_rank.mjs
node tests/fleet_grounding.mjs
node tests/fleet_design.mjs
node tests/fleet_adaptive.mjs
node tests/task_matching.mjs
node tests/assignment_regret.mjs
```
All listed check functions executed without assertion failures in the original research environment. Canonical exact-commit REST validation retrieves and verifies the requested commit's Git blobs and executes all tests and six Lean files. [Green run 50099373090](https://github.com/Fonterwastaken/observability/actions/runs/50099373090/job/154466600033) validated commit 858d671. The binary-star integer-cost lower bound is checked end to end; upper cost algebra also compiles. Full multivalued upper policy, real costs and executable refinement remain open. Redundant ordinary checkout jobs were removed after repeated remote-SHA failures, not repaired. See roadmap for the remaining proof/novelty/hardware obligations.

The central object is the set of contracts valid for every model still consistent with evidence. Research target: a genuinely new, tight experiment/information complexity result for safe capability discovery and transfer under restricted sensing and actuation. Baselines are not novelty claims. Every iteration must report proofs, counterexamples, executed checks, limitations and remaining gates.

## Build the paper
With a standard LaTeX installation: `cd paper && pdflatex R29B.tex && pdflatex R29B.tex`. Review draft v0.3 is not submitted; publication and author metadata require confirmation.

## Empirical status
The official UCI Twin Gas Sensor Arrays benchmark was executed twice. Neither representation uniquely recovered a full channel map in any of 40 correlated folds; coverage of the true map was 30/40. The exploratory exposure descriptor recovered 13 correct partial channel singletons out of 320 tasks. These results do not validate the assumed comparison model. See R41B for complete records and limitations.

Further exploratory tests on the same five boards gave 238/240 correct nearest-assignment pin/model predictions; regret-based prediction sets issued two incorrect labels and did not improve nearest-assignment accuracy. True-map coverage was 29/30 overlapping splits, not independent device validation. Physical release remains blocked.

## Licensing

Original project software and verification code: [Apache-2.0](LICENSE). Original project-authored research text, diagrams, and documentation for which the project controls rights: [CC BY 4.0](CONTENT-LICENSE.md). Third-party works and imported material retain their own licenses and attribution; see [NOTICE](NOTICE). Licensing is not independent validation or a publication-status change.
