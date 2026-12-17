# Prior art and novelty ledger (R1–R10, 2026-12-17)

This is a targeted title/abstract and source-page review, not a systematic full-text review, patent clearance, or claim of priority. No result has cleared novelty review.

| Area | Closest checked source | Consequence |
|---|---|---|
| Decision-specific identification | Javdani et al., Near Optimal Bayesian Active Learning for Decision Making, AISTATS 2014, https://proceedings.mlr.press/v33/javdani14.html | Decision region determination precedes PCT; no novelty for choosing information according to decisions. |
| Safe system identification | Safely Learning Dynamical Systems, https://arxiv.org/abs/2305.12284 | Robust safety over consistent dynamics, safe learning or impossibility, already studied. Compare R2–R5 assumptions. |
| Constrained experiments | Safe Active Exploration, https://aspiridon0v.github.io/safe_active_exploration/ | Safety constraints and experimental design in MDPs precede PCT. |
| Diagnostic trees | Diagnosis based on reliability analysis using monitors and sensors, https://www.sciencedirect.com/science/article/abs/pii/S0951832007000518 | Sensor evidence and adaptive diagnostic tests precede PCT. |
| Test selection | The generalized test collection problem, https://ideas.repec.org/a/spr/topjnl/v29y2021i2d10.1007_s11750-020-00554-1.html | Minimum test cover is classical. R2B/C must be compared to safe conditional test availability. |
| Constrained sparse discovery | Sihag, Tajer, Mitra, Adaptive Graph-Constrained Group Testing, IEEE TSP 2022, https://sites.ecse.rpi.edu/~tajer/papers/J51.pdf | Sparse group tests with physical pooling restrictions are established; R7 idealized bound is background. |
| Robust adaptive querying | Searching games with errors—fifty years of coping with liars, https://www.sciencedirect.com/science/article/pii/S0304397501003036 ; On the Rényi–Ulam game with restricted size queries, https://www.sciencedirect.com/science/article/abs/pii/S1572528623000142 | Coding distances, residual lie budgets and adaptive error correction are not original. |
| Factored planning | Variable Independence in Markov Decision Problems, https://ics.uci.edu/~csp/r42.pdf ; Exact Decomposition Approaches for Markov Decision Processes: A Survey, https://onlinelibrary.wiley.com/doi/10.1155/2010/659432 | Factorization and direct-sum style decomposition are established tools. R7B is a baseline. |
| Interoperability | W3C WoT Thing Description 1.1, https://www.w3.org/TR/wot-thing-description/ | Standard already describes affordances and schemas; do not claim new universal API standard. |

## Novelty candidates and falsification
- R2B/C: exact mixed-belief trap cover plus polynomial integer feasibility oracle. Compare safe active diagnosis, contingent planning, conditional observation selection, implicit hitting set and safety-constrained decision trees. A matching result means it becomes background.
- R6B: robust feasibility equals noiseless feasibility with repeatability and global bounded output corruption; likely reducible to classical liar-game techniques. Compare existing restricted-query models with state-dependent admissibility.
- R7B: exact factorization baseline. The genuinely hard target is provably tight transfer bounds for restricted observations and safety with sparse cross-component coupling. Neither sparse recovery nor independence alone suffices.
- R8: extended partition metric induced by experiment cost. Compare information orders, decision-tree complexity, conditional information costs; no novelty claim.
- R4–5: belief-space reachability is a standard method; no novelty claim.
- R9: sequential Hoare-style composition and risk union bound are standard.

A publication must state the exact closest theorem, explicit assumptions, and the precise strengthening (or acknowledge equivalence). A new name, more abstraction, synthetic tests or a Lean certificate cannot establish novelty.

## R18–R20 targeted comparison (2026-12-17)
The following are exact source links and scoped comparisons, not a systematic priority clearance.

| Source | Model actually studied | Difference from R19–R20 |
|---|---|---|
| Wang, Xu, Mallada, Tang, Sparse Recovery with Graph Constraints: Fundamental Limits and Measurement Construction (2011 preprint), https://arxiv.org/abs/1108.0443 | Section II permits additive sums of values on any connected node subset; nonadaptive real-valued sparse reconstruction, also compares OR tests | R19 restricts measurements to single vertices and pairwise relative group values, allows adaptive selection, targets a subset, and derives exact connected-packing costs. The graph-based measurement complexity motivation is already established. |
| Kiss, Hosszu, Rónyai, Tapolcai, On a Parity Based Group Testing Algorithm (2015), https://doi.org/10.14232/actacyb.22.2.2015.12 | Sections 1–3 permit arbitrary parity pools; CRT-based nonadaptive sparse recovery | Our graph access and bounded pairwise query size differ; parity testing itself is not new. |
| Chen, Suh, Goldsmith, Information Recovery from Pairwise Measurements (2016), https://arxiv.org/abs/1504.01369 | Pairwise difference measurements with noisy channels; graph cuts and channel divergence characterize recovery | Relative measurements and cut-based recovery predate us. R19–R20 use a trusted sparse reference, available anchors, target-restricted recovery, and finite worst-case adaptive versus fixed costs. The restricted-cut formula is a coding baseline, not a priority claim. |
| Zhao et al., Sparse Recovery over Graph Incidence Matrices (2018), https://arxiv.org/abs/1803.09631 | Sparse recovery with incidence matrix as dictionary; girth and nullspace structure | Related but not the same orientation of the incidence map and signal domain; compare full text in follow-up. |
| Gandikota et al. and subsequent size-constrained group testing, https://arxiv.org/abs/1708.03429 ; https://doi.org/10.1093/imaiai/iaac031 | Bounded group size and test participation; sparse OR pooling; various probabilistic recovery criteria | Linear-in-size cost under restricted access is not a new general observation. |
| Javdani et al. 2014, https://proceedings.mlr.press/v33/javdani14.html | Bayesian decision-region determination, necessary/sufficient conditions and near-optimal algorithm | R2 safe admissibility is a distinct extra restriction, but general decision-specific identifiability is known. |
| Ahmadi et al., https://proceedings.mlr.press/v144/ahmadi21a.html ; https://arxiv.org/abs/2305.12284 | Safe learning of dynamics consistent with observed trajectories; recovery or impossibility | R2 finite resettable tests are a special abstract model, not an advance on arbitrary dynamical safety. |

Reviewed the model sections of Wang et al. and Kiss et al., and source-page/abstract scope for other works. No matching additive-one connected-packing result found in these inspected portions. This is NOT a statement that the theorem is absent from the literature. The closest new candidate is Z <= A <= min(N,Z+1) for relative finite-group measurements and its weighted extension, not parity reconstruction or general physical identification. Next: systematic search in restricted parity-query decision trees, graph synchronization with sparse priors, sparse recovery by signed incidence transpose, connected k-set packing, and adaptive diagnosis with anchor access; read relevant proofs, compare exact assumptions, request independent expert review.

## R20C–R22A targeted extension
- Ito et al., Partitioning a graph of bounded tree-width to connected subgraphs of almost uniform size, JDA 2006, https://doi.org/10.1016/j.jda.2005.01.005: established maximum connected partition objectives with lower and upper size constraints. Our forest packing routine is background and not claimed original.
- Fast splitting algorithms for sparsity-constrained and noisy group testing, https://doi.org/10.1093/imaiai/iaac031: bounded pool sizes and noisy OR outcomes; differs from deterministic bounded-error real pairwise relative measurements.
- Chen, Suh, Goldsmith, Information Recovery from Pairwise Measurements, https://arxiv.org/abs/1504.01369: noisy pairwise difference recovery with graph-dependent information limits; no identity with our hard sparse-reference, minimum-gap, adaptive-support problem established.
- Fault detection and identification relying on set-membership identifiability, https://www.sciencedirect.com/science/article/pii/S1367578813000114: bounded uncertainty and identifiability for nonlinear input-output models; the set-membership approach is not new.
- Reppa & Tzes, Fault diagnosis based on set membership identification using output-error models, https://research.tudelft.nl/en/publications/fault-diagnosis-based-on-set-membership-identification-using-outp/: bounded unknown noise for model-based fault diagnosis; strong overlap with the general engineering objective.
- Causal fault detection and isolation based on a set-membership approach, https://www.sciencedirect.com/science/article/pii/S0005109804001967: local consistency and interval-arithmetic diagnosis of complex processes.
These are source-page/abstract scope checks, not systematic full-text comparison. The specific R22A path-margin plus strict-majority argument is a candidate for novelty, but no priority clearance. Full-text theorem-by-theorem comparisons, including bounded-error graph diagnosis and sparse difference constraints, remain mandatory.

## Additional close comparisons (binary model)
- Chassaing, Determining the majority: the biased case (1997), https://doi.org/10.1214/aoap/1034625343: determines composition or a majority element via pairwise equality comparisons under a probabilistic color prior, optimizing average comparisons. Particularly relevant to our binary subcase. Need full-text comparison of algorithms and any worst-case bounded-minority results; difference in objective/assumptions alone is not proof of novelty.
- Determining the majority (1993), https://www.sciencedirect.com/science/article/pii/002001909390135V: exact worst-case comparison complexity for majority determination; graph-restricted comparisons are a known variant. Our task is recovery of specific labels given reference sparsity and absolute anchor queries.
- System-level comparison diagnosis, e.g. https://users.wpi.edu/~bservat/2sat.pdf: processor fault recovery from comparison results, sometimes with different semantics of failures. Compare fault model and test access carefully.
