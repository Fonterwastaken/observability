# Roadmap — release gate ledger

2026-12-17. Work on main was requested; repository was initially empty. Public research draft, not peer-reviewed paper, certified product, or announced breakthrough.

| Stage | Actual status | Evidence / next obligation |
|---|---|---|
| R1 | Mathematical baseline + executed checks | 1,102 cases, 494 impossible; R1 original Python script |
| R2 | Self-reviewed finite proof | mixed-belief cover, closure, polynomial feasibility oracle; compare nearest literature |
| R3 | Self-reviewed finite proof | exact minimax + certificate lower bound; optimality algorithms exponential |
| R4 | Self-reviewed finite game proof | sure-winning attractor, not stochastic almost-sure control |
| R5 | Partial | finite hidden states handled; continuous systems and reliable model acquisition open |
| R6 | Partial | bounded corruptions handled; stochastic, correlated and unmodeled errors open |
| R7 | Partial | idealized sparse discovery and exact product locality; coupled sparse transfer open |
| R8 | Partial | directed extended partition cost, symmetrized metric; true cross-device geometry unproved |
| R9 | Partial | sequential composition; concurrency, resources, dynamic coupling open |
| R10 | Partial | synthetic API compiler checks; no physical control or production security implementation |
| R11 | Partial | Expanded exact source snapshot compiled on Lean 4.19.0, run 49982141645, job 154065492115. Both directions of plan_iff_mixed_belief_cover are checked; axioms propext, Classical.choice, Quot.sound only. Three core theorems have no axioms. Exact-commit REST validation subsequently succeeded; ordinary checkout remains blocked. Other mathematical results not fully formalized; see R17–R20 update below. |
| R12 | Partial | synthetic exact reference tests executed; independent benchmark and realistic datasets open |
| R13 | Not started | physical hardware tests with authorized control and known safety envelope |
| R14 | Partial | targeted prior art; no comprehensive novelty clearance |
| R15 | Not ready | no verified new main theorem, no external review |
| R16 | Partial | reference tests/algorithms saved; no stable open-source package/license yet |

## Executed finite checks
These are property checks, not independent reviews and not empirical performance claims.
- tests/r1_certificate_check.py: 922 exhaustive + 180 random OR instances; 494 impossible.
- tests/check.mjs: 903 exhaustive two-test configurations + 1,000 deterministic-seed random configurations; 1,127 impossible; 6,627 closure path comparisons; 12,500 partition triangle checks; 3,708 Hamming ball cases; 11,253 sparse reconstruction cases.
- tests/architecture_dynamic_api.mjs: 500 architecture optimization instances (835 lazy cuts; 241 impossible), 2,939 finite horizon comparisons including one staged counterexample, six synthetic API checks.
- tests/robust.mjs: 1,200 robust instances (698 impossible), 250 bounded-horizon comparisons.
- tests/locality.mjs: 300 product-locality instances, 156 impossible.
Zero assertion failures in executed functions. JS tests were executed in a tool isolate before saving the exact function sources. GitHub CI is a separate, currently unverified layer. Random tests are reproducible but not statistical evidence of real-world generalization.

## Next critical path (do not skip)
1. R17 — Repair exact-commit CI checkout; compile Lean pinned toolchain and inspect axiom output. Finite mixed-belief necessity and sufficiency compiled in snapshot; formalize R2C algorithm correctness and cost bounds, other main results, and exact-commit build. A proof with a placeholder or unproved key hypothesis does not count.
2. R18 — Full-text compare R2B/C to conditional safe test selection and contingent diagnosis; full-text compare R6B/R7B to liar games/factored diagnosis. Record theorem-by-theorem differences and prior authors; drop any novelty claim contradicted by literature.
3. R19 — Define a nontrivial restricted physical model with a sparse interaction graph, explicit sensor/actuator access, safe prior, local uncertainty and coupling. State exact candidate theorem: upper/lower bounds in structural parameters, including an explicit obstruction when sensor access is insufficient. Neither assume arbitrary pooled tests nor infer safe actuation from passive signals.
4. R20 — Prove or refute the candidate, derive a genuinely new quantitative consequence beyond R2–R9; adversarial counterexamples first. If not new, narrow or pivot.
5. R21 — Formalize the main theorem in Lean and demonstrate independently reproducible synthetic benchmarks vs exact DP, full identification, constrained group testing and relevant safe diagnosis baselines. Hold out device models and compare identical access assumptions.
6. R22 — Controlled physical experiment in at least three device families (e.g. low-voltage laboratory pump, fan, motor test fixture). Qualified review, authorized interface, known safe envelope, independent ground truth, read-only first; no improvised mains wiring, no bypassing interlocks. Measure sensor/actuator coverage, identification and adaptation time, false certificates, abstention, and cost. Include unknown-device/model-misspecification tests and report failures. No performance promise.
7. R23 — Manuscript, artifact release, license and data governance decision, independent technical review and corrections. Only announce the strongest claim actually supported.

## Publication gates (all mandatory for claiming a fundamental breakthrough)
- [ ] At least one substantive original main theorem with explicit quantified model, comparison to closest prior theorem, and correct proof.
- [ ] Formalization of that theorem with successful exact-commit Lean build and axiom audit; assumptions match manuscript.
- [ ] Reproducible independent synthetic benchmark and baseline comparison, not cherry-picked.
- [ ] Real-device validation of application claims, appropriate safety assessment and disclosed limitations.
- [ ] Independent expert mathematical review; corrections and novelty sign-off (external agreement not guaranteed).
- [ ] Final manuscript and versioned artifacts, publication wording limited to verified scope.

Until then use "research program / candidate finite-model results", not "new fundamental theory proved". Research is industry-neutral. Pulse/TapDesk are possible applications, not scope limitations.

## R17–R20 iteration outcome (2026-12-17)
- R17: Standard git checkout remains broken. Alternative exact-commit REST validation succeeded on commit 32df78db83ea5704d8c62d6d1221708449766265f631c2c6237e87e13ce2f1b6, run 49985517016, job 154076541907. The runner fetched the commit/tree and blobs, verified each Git blob digest, ran all then-listed tests, and compiled both Lean files on pinned 4.19.0. Snapshot diagnostic also succeeded. This validates the retrieved source tree; no hardware claim. The checkout jobs remain red. Later additions must be verified at their own exact commit.
- R18: Targeted comparison of prior art expanded to parity group testing, graph-constrained sparse recovery and noisy pairwise synchronization. Reviewed model sections of two close papers and abstracts/source pages of others; systematic full-text review remains open.
- R19: Restricted static finite-group relative measurement model defined precisely, with graph constraints, singleton anchors, target set, known reference, sparsity prior and prevalidated safe access.
- R20: Self-reviewed proofs of exact zero-history and fixed-schedule costs, additive-one adaptive bound, exact single-change formula, adversarial cut criterion, weighted extension, missing-anchor feasibility and counterexamples. These are candidates, not verified novelty. Graph packing and full adaptive proof are not yet formalized in Lean.
- R21 partial: four transfer lemmas compiled in Lean (support-sum bound, majority, unique ambiguous block, scalar cost corollary). Axiom output contains only propext, Quot.sound, and Classical.choice where applicable; no sorryAx. Together with the 13 core declarations this is 17 compiled theorems/lemmas, not 17 original discoveries.

### New executed checks
- tests/graph_transfer.mjs: 4,306 exhaustive graph/target/budget combinations, 350 random; 4,306 fixed-schedule optima and 4,656 zero-history optima; 1,217 exact single-change comparisons; 350 cut checks; 122 strict adaptive advantages; maximum observed gap above zero certificate 1. Tightened bound executed again before saving.
- tests/group_transfer.mjs: 360 graph/group configurations, 30,598 vector recovery runs (includes sampled cases and repeats), 10,684 over nonabelian S3, 378 all-identity runs, 1,746 one-anchor resolutions, 360 exact group cut-distance checks.
- tests/weighted_transfer.mjs: 600 exact weighted decision-tree comparisons including 300 with missing direct channels sampled, 29 infeasible cases, 11 strict adaptive advantages. All assertions passed in the research environment. These are synthetic mathematical property tests, not independent hardware benchmarks.

### Next critical path (revised)
| Iteration | Actual deliverable | Status |
|---|---|---|
| R17B | Keep exact REST validation, repair ordinary git checkout or remove redundant red job only after explaining the infrastructure issue; verify each final commit. | Partial |
| R18B | Full-text novelty review of exact connected-packing costs and additive-one adaptive bound; query restricted parity decision trees, sparse-reference synchronization, adaptive diagnosis, connected set packing. Document exact matching theorems if found. | Open P0 |
| R20C | Characterize when adaptive optimum equals Z vs Z+1 for general k; derive efficient packing for graph classes (paths, trees, bounded treewidth) and weighted/partial-anchor extension. | Open P0 |
| R21A | Formalize relative group equivalence, forest/component counts, exact Z/N and constructive complete A bound in Lean, including reference/sparsity premises; not merely arithmetic lemma. | Partial P0 |
| R21B | Reproducible algorithm package and held-out comparisons under identical sensing assumptions, including DP optimum, fixed schedules, direct baseline and noise/misspecified priors. | Partial P0 |
| R22A | Specify candidate physical measurement semantics and determine whether real hardware provides independently validated relative channels and an actual sparse prior. Use authorized low-voltage fixtures; no unreviewed actuation. | Open P0 |
| R22B | Real-device validation on >=3 families with explicit safety/abstention, failure cases and actual cost measurements. | Open P0 |
| R23 | Independent mathematical review, corrected manuscript, license and versioned artifacts, appropriate publication claim. | Open P0 |
| R24 | Open reference library and benchmark dataset. | Open P1 |
| R25 | Pulse API compiler with independent contract/actuator verification. | Open P1 |

Publication gates remain 0/6 fully closed. Exact CI now works through an alternative path for a particular commit; it does not mean the main theorem is fully formalized. No physical tests, independent review, or originality sign-off. The current result also gives a valuable negative finding: bounded pairwise access on path/complete graphs requires linear rather than logarithmic measurement cost in device size; no generic order-of-magnitude cost reduction is established.

## R20C–R25 iteration outcome (2026-12-17)
- R17B: Canonical exact-commit REST validation now replaces redundant failing ordinary checkout and embedded snapshots. Ordinary git checkout was not repaired; the replacement retrieves the requested commit/tree and verifies Git blob digests before running tests. Workflow run 49989100171, job 154088149788, commit 1b4677d4b70564794088ccd6a377b269882a2c1ac0d0c830b3f9e767b78d7529 completed green. All three Lean files compiled with pinned 4.19.0; 32 theorem declarations (13+4+15). Selected axiom audits show only standard Lean axioms, no sorryAx. The exact-commit gate for the current *formalized subset* is satisfied; no claim that every handwritten theorem has been formalized.
- R18B: Targeted scope review of bounded-noise set-membership diagnosis, connected partitioning and bounded-pool tests; no full novelty clearance.
- R20C: Exact optimum in equal-packing, perfect (k+1)-block packing, and dense binary-prior regimes. General Z versus Z+1 remains unresolved. Forest packing linear-time proof and oracle checks; general graphs and bounded-treewidth algorithms remain open.
- R21A: Relative group displacement, walk propagation and anchor uniqueness compiled; scaled-integer edge/path error, support separation and majority lemmas compiled. Full connected-packing optimization, complete group decision-tree proof, and real-valued theorem remain to formalize. The current Lean file does not prove real-valued end-to-end support recovery or implementation correctness.
- R21B/R24: Offline BigInt reference decoder via exact difference constraints, independent enumeration tests and documentation. Resource-capped exponential search, not production-scale software. No license selected.
- R22A: Self-reviewed real bounded-error support theorem with explicit gap, weighted diameter and anchor-radius margins; counterexamples at margin equality and under misspecified sparsity. No unknown-channel semantics or actuation claims.
- R22B: Read 2,205 public hydraulic rig label rows from a mirror and computed reference sparsity distribution. Only 587 have <=1 change relative to healthy baseline, 360 have 4; adjacent labels are highly correlated. This is a label-prior audit, not a sensor inference experiment or a new hardware test. Official archive byte identity not checked.
- R22C: Draft preregistered three-family physical experiment protocol created; not executed.
- R23: Reviewer packet prepared, no submission, external review, or originality sign-off.
- R25: Read-only model-relative description; no actuator commands, capability discovery from arbitrary raw signals, production API, or safety certification.

### Newly executed checks
- tests/graph_transfer.mjs: strengthened exact regimes checked in 4,656 existing configurations; 3,952 equal-packing, 510 perfect-packing and 4,262 dense-binary cases (overlap).
- tests/forest_packing.mjs: 12,110 exhaustive-oracle comparisons across 2,200 generated forests.
- tests/noisy_support.mjs: 1,200 finite-alphabet noisy trials, 450 additional-anchor requests, 157 all-zero trials, 300 independent full-oracle checks, two margin-equality counterexamples.
- tests/reference_decoder.mjs: 384 exact-interval decoder calls compared with independent integer enumeration; 144 requests, 224 identifications, 16 inconsistencies; two invalid-margin rejections and two difference-constraint sanity checks.
All passed. These checks are synthetic, overlap and may include repeats; they do not count as independent physical deployments.

### Next critical path
| Iteration | Deliverable | Status |
|---|---|---|
| R26 | Full-text novelty review of exact adaptive packing and bounded-error one-extra-anchor; compare the actual theorem statements and proofs to nearest prior art. | P0 open |
| R27 | Close general Z vs Z+1 characterization or obtain a sharp computational complexity result; investigate bounded-treewidth algorithms and weighted/noisy block selection. | P0 open |
| R28 | End-to-end Lean formalization (graph packing, decision trees, real-valued gap theorem, decoder refinement); exact-commit CI and axiom audit. | P0 partial |
| R29 | Derive model-coverage guarantees or calibrated uncertainty under reference drift and unknown channel semantics; robust fallback and nonidentifiability results. | P0 open |
| R30 | Independent held-out empirical comparisons on raw sensor data; establish actual relative channel semantics and cost, not synthetic differences computed from two expensive measurements. | P0 open |
| R31 | Execute physical protocol with qualified reviewers on three fixture families; report all failures, abstention and actual time/cost. | P0 open |
| R32 | Independent mathematical peer review, full manuscript revision, authorship and license decision, versioned artifacts, publication wording supported by evidence. | P0 open |
| R33 | Scalable reference package and provenance schema; validate against independent implementation. | P1 partial |
| R34 | Separately verified capability contracts, authorization and actuator interface for Pulse, industry-neutral. | P1 open |

Publication gates remain 0/6 fully closed. We have green exact-source CI for a substantial formalized subset, candidate mathematical proofs and a reference decoder, but neither a novelty sign-off nor real-device validation. Do not equate public repository commits with final publication or physical safety.

## R29 iteration outcome (2026-12-17)
- R29/R29B: self-reviewed proof of exact semantic projection under a product-plus-budget prior, a separation bound, and exact weighted robust minimax local grounding for any feasible label relation containing a star. For descending costs, S=sum c_i, D=max_i(c_i-sum_{j>i}c_j), optimum (b+1)S+bD vs (2b+1)S fixed. This is the main candidate theorem. It does NOT solve arbitrary raw semantic discovery or guarantee any physical control. 
- R29C: exact group-stabilizer grounding criterion and sparse permutation lower bound, including impossibility of sublinear full wiring calibration under arbitrary transpositions. Classical group-base/indistinguishability ideas; no novelty claim.
- R29D: standard conformal coverage wrapper, with missing true model scored infinity and abstention on infinite budget. Requires exchangeable, independently grounded devices and frozen candidate construction. No empirical calibration or physical validation.
- R28 partial: 18 new compiled Lean theorem declarations, 50 total in four files. Lean checks the semantic projection, majority, repeated-answer soundness, two-world pivot obstruction, ordering exchange, sorted premium inequality, sequential upper cost and arithmetic lower bound from the pivot inequalities. The full adversarial decision-tree construction and executable refinement are not yet formalized; the manuscript gives the written proof.
- Exact-commit canonical CI run 50069735686, job 154361795545, verified commit 762e345aa52c46ae4dfb240f90b74ac76fd642b38af612cd8097dfd934d65501: all tests and four Lean files passed; selected axiom audits have only standard Lean axioms, no sorryAx. Later documentation commits require their own CI check.
- R33 partial: src/semantic-grounding.mjs implements projection, optimal robust grounding plan and calibration budget; no actual device interface, writes, inferred actuator binding or license.
- R32 partial: MANUSCRIPT-R29.md is a self-contained research draft, not submitted. Targeted source-page literature comparisons updated; independent originality and correctness review still open.

### New executed tests
- semantic_grounding.mjs: 533 nonempty, 167 empty budgeted instances; 533 weighted noiseless, 1,560 unit-cost robust and 1,749 weighted robust minimax comparisons (overlap/b=0 included), 525 weighted robust cases with nonuniform costs, 366 strict improvements over fixed robust costs. Exact residual-error-budget solver used as oracle; correlated non-star counterexample included.
- semantic_reference.mjs: 2,984 admissible transcripts on 205 configurations; 55 inconsistent and 124 missing-anchor cases; no wrong outputs or bound violations; all 205 reached the predicted worst-case cost for the selected test scenarios.
- semantic_symmetry.mjs: 260 sparse-permutation, 260 group-stabilizer and 260 error-distance comparisons; 17 impossible sparse cases.
- calibration_rank.mjs: 42,021 finite multiset/risk combinations including ties and infinity; 242,970 finite-budget leave-one-out evaluations and 72,345 abstentions. Rank inequalities passed. These are mathematical checks, not independent samples of real devices.
- All new checks passed in tool execution and canonical CI. Counts may overlap. No hardware experiments or new raw-sensor benchmark performed.

### Remaining release-critical tasks (do not create arbitrary new scope)
| ID | Deliverable | Status |
|---|---|---|
| R26 | Full-text novelty review of R29B, earlier connected-packing and bounded-noise results | Open P0 |
| R27 | General Z vs Z+1 relative-query problem | Open, secondary to R29B manuscript |
| R28 | Full adaptive decision-tree pivot formalization, sorted-order theorem and code refinement; full prior graph/real proof obligations remain | Partial P0 |
| R29 | Universal ungrounded semantic discovery is impossible; conditional exact local grounding theorem established in written mathematics. Actual candidate construction, coverage and partial-query/safe control generalization open | Partial |
| R30/R31 | Independent held-out raw signals and physical groundings, justified prior/error budget, measured cost and failure/abstention, qualified review | Open P0 |
| R32 | Independent mathematical review, original contribution confirmation, revised manuscript, authorship, license, versioned artifacts | Open P0 |
| R33/R34 | Scale reference implementation; separate validated controller contracts, permissions and safe actuator binding | Partial/open |
Publication gates remain 0/6 fully closed. A narrower mathematical manuscript is ready for preliminary review, not final breakthrough announcement. Stop optimizing theorem counts; focus on the precise weighted theorem, full formalization, and credible empirical applicability.

## R32 — Review paper v0.3 and linked weighted lower theorem (2026-12-17)
- Manuscript: paper/R29B.tex and research/MANUSCRIPT-R29.md. The complete mathematical review draft has a compiled six-page PDF delivered separately; pdflatex two passes, no final warnings, visual rendering checked. Authorship metadata intentionally pending confirmation; no submission or license chosen.
- Critical prior-art correction: Dhagat, Gács and Winkler (SODA 1992), Theorems 2 and 4, already establish the exact unit-cost binary bit-query formulas and closely related adversarial switch. Explicitly attributed in the abstract model's manuscript and original result ledger. Only the heterogeneous weighted formula and star-relation extension remain novelty candidates. No claim of confirmed priority.
- Formal verification: exact source commit 858d6711ad78183eee206fa66277dcb39dfe46463f1914ee50b3882c3c1bd499, run 50099373090, job 154466600033, succeeded. All six Lean files compile under 4.19.0 (78 theorem/lemma declarations: 13+4+15+18+24+4). New linked theorem PCT.Decision.weighted_minimax_lower derives the exact integer-cost lower bound from a correct finite binary-star decision tree, not assumed pivot inequalities. DecisionPivot constructs the truthful threshold and last-completing subset pivot, then an admissible adversarial path and the weighted cost inequality. Selected axiom audit: propext, Classical.choice, Quot.sound only; no sorryAx. The upper cost algebra and ordering exchange also compile. Full multivalued policy construction, binary-star reduction, real-cost formalization, and executable refinement are not checked in Lean. Written proof covers these model-level mathematical claims except executable refinement.
- New exhaustive test tests/star_exhaustive.mjs: all 273 nonempty binary relations of dimensions 1–3, 139 star and 134 nonstar; all cost vectors in {1,2,3}^n and b in {0,1,2}. 10,341 equality checks on star relations, 9,342 strict inequalities on nonstar relations; general upper-bound assertions passed. All previous suites pass in the same exact-commit run. These are mathematical checks, not empirical physical data.

### Remaining gates (paper scope versus physical program)
1. Mathematical paper: complete written manuscript and reproducible evidence prepared for preliminary review. Obtain independent correctness/priority review of the heterogeneous formula and compare other weighted liar-game work. Confirm human authorship/AI assistance disclosure, affiliation and license before submitting.
2. Formalization: extend the checked binary/integer lower theorem to arbitrary finite label alphabets and construct an explicitly correct upper decision tree; separately establish code refinement if required. The paper does not need to misrepresent its current certificate.
3. Physical program: actual candidate construction from raw signals, validated channel meanings and costs, error/coverage premises and qualified three-family device validation remain open. No universal raw-signal-to-API claim or measured ROI.
4. Earlier relative-query and real-noise graph theorems remain a separate research program; they are not required for the narrow weighted-coordinate paper and should not hold it hostage. They are not fully verified by this paper.
No independent external review, physical experiment, confirmed originality, or final breakthrough announcement. Stop adding unrelated theorems. Next milestone is independent reviewer feedback on v0.3 and targeted proof corrections, not more document revisions.

## R38–R40 — fleet semantic grounding (2026-12-17)
- R38: derived exact and bounded-error relative frame extraction under an externally justified finite-group action/common unknown signature template. Singleton match sets certify relative frames; ambiguous pairs are omitted and inconsistent pairs abstain. Classical orbit/stabilizer reasoning, not new group theory; arbitrary raw semantics remain open.
- R39: derived the exact weighted one/two-anchor optimum for a disconnected fleet with unknown common reference and at most one ambiguous normalized component. Components larger than k imply at most one ambiguous; components larger than 2k imply all are unique. Absolute grounding from relative evidence alone is impossible for a nontrivial group. Robust absolute-anchor extension uses the exact R29B weighted formula via a two-coordinate star relation; relative edges must be correct. These are candidate structural extensions; originality not cleared.
- R39B: exact fixed schedule criterion for any number of ambiguous components via exclusion of feasible common shifts under two discrepancy budgets; constructive resource-capped fixed-design optimization and adaptive lower/upper bounds. General adaptive optimum for multiple ambiguous components with known targets remains open. Missing known anchors can be overcome by sufficient evidence from other components.
- R40: src/fleet-grounding.mjs validates finite group tables and actions, matches raw signature pairs, checks graph cycles and sparse model consistency, plans exact noiseless/robust anchors in the stated regime, and returns read-only model-relative frame labels. src/fleet-design.mjs computes an exact fixed schedule on validated component weights beyond that regime (resource cap may abstain). Neither module learns arbitrary group actions, constructs verified actuator bindings, issues commands, or proves model coverage.
- Lean: Fleet.lean adds nine theorem declarations (87 total across seven files); exact-commit CI 9fd1c35e2d794d8bf40d9d67e3aa858fef8adc98e868b843d7dd0d083c194052, run 50105037986, job 154486536549 succeeded. Audits: distinct_offset_weight_cover and ambiguous_component_majority use propext, Quot.sound; pair_star uses no axioms. The full graph algorithm, exact cost theorem for unknown reference and fixed-design DP are not end-to-end formalized.
- tests/fleet_grounding.mjs: 720 configurations (240 S3), 469 solved with exact oracle, 39 unidentifiable, 212 outside the one-ambiguous regime; 2,127 compatible-world recoveries, 900 bounded-noise matching trials; 272 robust exact-minimax comparisons and 1,541 admissible report transcripts. Exact-commit CI above passed. tests/fleet_design.mjs: 720 independent explicit-world fixed-design comparisons (150 empty models, 203 unidentifiable, 367 optimal designs; 392 multiple-ambiguity instances among feasible models; 240 nonabelian). Passed in tool execution; separate CI added in commit 6aca6e2747e533ae496dd941badffae99213174b2d6be8256706c56b06c4ee39. All counts synthetic, overlap possible, no physical experiments.
- Prior art: functional observability, classical group synchronization, blind sensor calibration and sensor-to-sensor calibration are established. The exact disconnected sparse-common-reference cost and two-budget fixed criterion are the scoped research candidates. Targeted review not exhaustive, no priority clearance.
- Keep paper R29B as a separate mathematics review draft. R38–40 results need a separate technical note, scope-specific review and full formalization before publication.

### Remaining gates
R38–R40 have conditional written mathematical results and reference code, not universal solutions. R41: identify actual physical comparison families and validate the raw signature/action/template assumptions and common-reference coverage on held-out devices; record acquisition costs and failures. R42: execute authorized physical protocol with qualified review. R43: independent correctness, novelty, and significance review for both manuscripts. R44: final authorship, disclosure, license and publication decisions. R45: validated contract/actuator interface, not implied by frame labels. A tenfold saving in absolute anchor counts under special assumptions is not a tenfold saving in total integration cost. No breakthrough announcement yet.

## R41–R45 continuation (2026-12-17)
- R41A: exact finite noiseless adaptive fleet oracle with residual-reference sufficient state; written Bellman proof and implementation, 240 independent explicit-world comparisons (151 solvable, 32 empty, 57 impossible), 795 verified recoveries, no mismatches. State cap abstains. No strict adaptive advantage observed in this test set; no universal equality claimed. Canonical CI run 50124006642 passed for commit 695bfe7.
- R41B: official UCI Twin Gas Sensor Arrays archive downloaded and processed in two verified Actions runs. Initial 638 valid recordings, 40 correlated folds, true mapping covered 30/40, full singleton 0/40. Exploratory exposure-window correction 639 valid recordings, same 30/40 coverage and 0/40 full singleton, 13 correct partial singleton assignments/320 tasks, zero observed incorrect issued partial mappings. Same dataset, not independent confirmation. Negative model-coverage finding. Complete JSON files in benchmarks/results, source and limitations in R41B-real-signal-falsification.md. Archive SHA-256 e8801de3a98d3db2b48fccf0be4d681879a1441f5732ac6fbee1c48a05b49167. Runs 50124254848 and 50124847437 succeeded after the initial source-fetch hash failure was fixed.
- R42: physical validation protocol and go/no-go gates updated; no new bench hardware experiment performed.
- R43: targeted literature comparison expanded to reference-free calibration, sensor calibration transfer, group synchronization and decision-tree testing. Full priority and independent review remain open; reviewer questions recorded.
- R44: second manuscript MANUSCRIPT-R40.md v0.2 includes the fleet theorems, adaptive oracle and both actual negative empirical tests. Separate from R29B. Not submitted, no author/license decision.
- R45: existing read-only model-relative interface boundary documented; no validated physical capability/actuator binding or production writes. Physical API release blocked.
- No new Lean declarations in this iteration. Prior seven-file formalization covers supporting lemmas, not the new adaptive recursion or executable refinement.
Next critical path: improve and validate a physically justified signature/error family on independent devices (not tuning the same 40 folds), then independently evaluate actual calibration cost and mapping coverage. In parallel request external mathematical priority/correctness review of the two narrow manuscripts. Do not add more abstract results merely to raise theorem counts. Hardware, qualified reviewers, independent data and license/authorship remain real external blockers.

## R46–R48 continuation (2026-12-17)
- R46: exact task-relative projection of admissible perfect matchings via classical allowed-edge/SCC decomposition; independent complete exchangeability blocks have an exact weighted minimax anchor formula for documented task labels (zero when labels constant). Proof and reference implementation in R46-task-relative-matching.md and src/task-matching.mjs. 4,344 test instances, 2,158 inconsistent, 4,590 supported-edge entries checked, 2,483 singleton target projections, 1,976 exact weighted-optimum comparisons including 10 impossible and 210 instances outside closed-form support. All passed; run 50138673549 on commit 27eebce passed. No priority claim, no new Lean proof.
- R47: exact cubic assignment-regret projection via Hungarian optimum and alternating shortest paths (established assignment sensitivity theory), integer BigInt implementation and 840 oracle instances, 60 inconsistent, 12,505 edge-regret and 2,835 label projection comparisons, all passed in tool execution. General regret relation is NOT the product of its marginal projections; do not apply complete-block formula to this enlarged union.
- R47A actual UCI board-held-out exploration: 639 valid recordings, 30 overlapping splits on five boards, two training/two calibration/one test. Absolute-distance threshold true map coverage 20/30; ten empty sets; exact pin 19/240 correct singletons, model 37/240, heater 25/240; zero incorrect issued. Nearest total-distance assignment 238/240 correct pins and models, 240/240 heater. Verified run 50138665047.
- R47B post-hoc regret calibration on SAME five boards: 29/30 true maps covered, all prediction sets singleton, 28 zero thresholds, 238/240 correct pin/model labels and two wrong, heater 240/240. No improvement over nearest assignment accuracy, no guarantee or independent validation. Run 50138994342. Full JSON results preserved; see R47-assignment-regret.md. The mathematical guarantee requires frozen score and exchangeable independent calibration/test units; neither established by these exploratory splits. At most 2/3 marginal coverage from a max of two calibration scores under ideal assumptions.
- R48: stop tuning these five boards. Freeze a proposed score, task labels, cost matrix construction and error/abstention criteria BEFORE new held-out acquisition. For a finite split-conformal threshold at nominal 95% coverage, at least 19 separately grounded calibration units; 99 at 99%. These are minimum rank requirements, not proof of coverage, sample sufficiency for empirical efficacy, or safe actuation. Use independently sampled test devices; report device-level all-map correctness, wrong issuance, abstention, task coverage, acquisition costs and uncertainty. If zero errors among n independent issued devices, exact one-sided 95% binomial upper bound is 1-0.05^(1/n) under i.i.d. conditional-on-issuance sampling and fixed procedure; n>=299 for <=1%. This cannot be inferred from overlapping folds or repeated timestamps. Select device-level risk and costs with qualified reviewers. No new hardware experiments executed.
- R43/R44: update second manuscript with both earlier negative results and new exploratory results including failures; external review, originality, affiliation/authorship, license still open. R45: no verified actuator binding or permission to write; read-only outputs only. R46/R47 classical algorithmic foundations explicitly attributed. No breakthrough announcement, no new Lean declarations in this iteration.
