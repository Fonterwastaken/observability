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
