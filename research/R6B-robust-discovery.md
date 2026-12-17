# R6B — Robust discoverability and exact adversarial-error minimax

Model: finite static hypotheses H, deterministic resettable repeatable tests with fixed per-model safety sets S_e, finite observation alphabets, positive costs, and an adversary that can change at most b outputs in total. The true model is fixed. Executing a repeated test must remain safe; noise changes reported observations only, not physical dynamics. This is not a stochastic or arbitrary model-misspecification guarantee.

## Theorem: robust feasibility equals noiseless feasibility
For any finite b >= 0, safe exact label recovery under at most b corrupted outputs is possible iff safe exact noiseless label recovery is possible.

Necessity: a robust strategy must succeed when the adversary uses zero corruptions, hence it is a noiseless strategy.

Sufficiency: run a correct noiseless adaptive policy, replacing each chosen test by repeated executions until some output has occurred b+1 times. A wrong output cannot appear b+1 times since there are at most b corruptions globally. The true output occurs at least b+1 times within 2b+1 repetitions. Retain the prior version space throughout the batch (do not eliminate hypotheses based on tentative observations), so the test remains safe in every consistent model. Then update using the certified true output. Induction simulates the original safe strategy exactly. If its worst-case number of tests is t, total repetitions are at most (b+1)t+b: each completed batch has exactly b+1 truthful outputs (unless a corruption happens to leave the output unchanged, which may instead count as truthful), and at most b incorrect outputs over all batches. For weighted tests with largest cost c_max, total cost is <= (b+1)J0+b*c_max for the chosen optimum noiseless strategy, and also <=(2b+1)J0. The zero-query case needs no repetition.

Thus the R2B mixed-belief cover remains an exact feasibility criterion in this robust model. It does not characterize optimal robust cost. A fixed nonadaptive code-distance design can be better than repetition; see R6.

## Exact robust minimax recurrence
Maintain residual mismatch budgets r_h in {-1,0,...,b}; -1 means eliminated. The active support V(r) contains h with r_h>=0. For a test e safe on V(r), output y updates each active r_h to r_h-1 if q_e(h)!=y, clamped below at -1, otherwise unchanged. Discard outputs leaving empty support (impossible under the modeled adversary).

Let potential Phi(r)=sum_h max(r_h+1,0). If e is nonconstant on active support, every feasible outcome strictly decreases Phi. If e is constant, the common output yields exactly the same state and costs >0; such tests cannot improve finite minimax cost. More formally, in any finite winning decision tree rooted at such a test, its common-output subtree is already a winning strategy from the same state, with lower worst-case cost. Remove the test. This also covers randomized strategies only if a sure worst-case guarantee is required; no expected-cost assertion.

Set J_b(r)=0 if the support is nonempty and label-pure. Otherwise
J_b(r)=min over safe nonconstant tests e [c_e + max over feasible y J_b(r^{e,y})].
An empty minimum is infinity. Proof by induction on Phi, using first-action decomposition and removal of constant tests. There are at most (b+2)^|H| residual states. This exact algorithm is exponential, but is a reference for robust planning heuristics and impossibility witnesses. Initial residual budgets are b for each initial hypothesis.

Caution: if no hypothesis survives, report model/data failure rather than exposing every contract. If a repeat changes the device state, the static theorem is inapplicable. If the true hypothesis is outside H, safety and correctness need not hold.

## Open research
Comparison against decision trees with lies (Ulam/Renyi games), adaptive diagnosis, and safe exploration is essential. The theorem is a bounded-noise extension of the R2 finite model, not an asserted novel result.
