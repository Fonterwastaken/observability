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
| R11 | Partial | Expanded exact source snapshot compiled on Lean 4.19.0, run 49982141645, job 154065492115. Both directions of plan_iff_mixed_belief_cover are checked; axioms propext, Classical.choice, Quot.sound only. Three core theorems have no axioms. Exact-commit checkout remains blocked/pending; other mathematical results not fully formalized. |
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
