# R2B — Exact safe architecture criterion

Candidate structural result; originality unverified. All assumptions of the resettable finite noiseless R2 model apply. Let H be finite, L a target label (e.g. full capability vector), and A an installed set of deterministic tests with known per-hypothesis safety sets S_e and signatures q_e. A belief V is nonempty. Test e is admissible at V iff V subset S_e.

## Theorem (mixed-belief cover)
The following are equivalent:
1. There exists a finite, sound, complete safe adaptive policy to recover L from H for every true model.
2. Every nonempty label-mixed subset B of H has some installed e with B subset S_e and q_e nonconstant on B.
3. No label-mixed trap exists (a subset B on which every admissible test is constant).

Proof of 2 => 1: at every mixed current belief choose the stated safe splitting test. Each response gives a strict nonempty subset. Termination in at most |H|-1 tests is guaranteed, with correct label at a pure belief.
Proof of 1 => 2: suppose a mixed B has no safe splitting test. Start with H and choose true h in B. Every reachable current belief along this trajectory contains B by induction: any selected test admissible at a superset of B is admissible at B, and hence is constant on B. Thus observations never remove any element of B. The belief remains mixed, contradicting correct termination. Equivalence of 2 and 3 is definitional. QED.

## Architecture optimization corollary
For each candidate test e, let U_e be the family of mixed B contained in S_e for which q_e is nonconstant on B. The minimum installed test cost (positive additive installation costs) enabling safe complete discovery is exactly weighted set cover of the universe of all mixed subsets of H by U_e. Empty feasible cover means impossible; a trap is a certificate of impossibility for a proposed installed architecture. This does not optimize the subsequent experiment cost; see R3. For unrestricted safety the criterion reduces to cross-label pairs, since every mixed subset contains a cross-label pair, and every split of such a pair also splits any containing subset. With restricted safety the reduction fails.

Example: H={a,b,c}, L(a)=L(c)=0, L(b)=1. e1 is safe on {a,b} and separates a from b, e2 is safe on {b,c} and separates b from c. Every cross-label pair is safely separable when considered in isolation, but no experiment is admissible on H. H itself is a trap. Pairwise observability therefore is insufficient.

## Costed architecture and active experiment separation
An installed test set may have low procurement cost but high worst-case experiment cost, or vice versa. A useful decision problem is: choose an architecture A of total installation cost <= B such that J_A(H)<=T, with J_A from R3. This is a joint hardware/experiment optimization problem rather than a new metric on physical coordinates. The mixed-belief cover is a feasibility constraint, not a characterization of the bounded-time optimum.

## What is actually new?
The result is a short exact characterization of a restricted finite problem. It is closely related to safe decision trees, active diagnosis, cover problems and belief-space winning conditions. No originality claim is warranted without comparison to these literatures. Its engineering relevance is identifying measurements/actuators that *unlock* future safe measurements; installing individually informative sensors may fail. Real systems add reset costs, hidden state, stochastic errors, shared hardware costs and model incompleteness, not covered here.
