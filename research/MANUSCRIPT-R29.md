# Manuscript R29 — Exact minimax cost of semantic grounding under a shared corruption budget

**Research draft, not submitted.** This manuscript states a candidate mathematical contribution in a restricted model. No claim of priority, independent peer review, or certification of physical equipment.

## Abstract
A black-box system's observed behavior does not uniquely determine the externally grounded meanings of its signals and actions. We study exact recovery of a tuple of local task meanings when candidate physical interpretations factor by block before a shared discrepancy budget is imposed. Each available independent grounding query reveals one block's complete label, at a positive heterogeneous cost, and up to b total reports may be adversarially corrupted. The feasible label space contains a center with a feasible single-coordinate alternative for every ambiguous block. For any feasible label space with this property, the exact worst-case adaptive cost is (b+1)S+bD, where S is the sum of ambiguous anchor costs and D is the maximum of an anchor cost minus the sum of all later costs in descending order. An optimal sequential policy decreases its remaining error budget after certifying each answer. The fixed-schedule cost is (2b+1)S. We also establish a projection criterion, a separation bound, and elementary obstructions arising from unknown semantic permutations. These results concern restricted local grounding, not the discovery of arbitrary semantics or safe physical control from raw signals.

## 1. Definitions and scope
Let V be a nonempty finite set of ordered label tuples over r coordinates. Coordinates constant on V can be ignored. Each nonconstant coordinate i has a deterministic complete-label query with cost c_i>0, fixed availability, no cross-coordinate information, no state changes, and repeatable safety already independently established. The unknown tuple is fixed. A total of b arbitrary reported labels may be false. Require exact recovery for every tuple and every admissible report sequence, not expected cost or a confidence threshold.

The star property: there exists a center v^0 in V and for every nonconstant i an alternative v^(i) in V differing from v^0 in coordinate i only. This does not require that V be a Cartesian product. It is necessary for our lower-bound argument, and we give a counterexample without it.

A physical motivation and sufficient construction: local candidate interpretations F_i(D) from raw evidence D contain models of physical meaning and discrepancy weights w_i>=0. Let H={(h_i) in product_i F_i:sum_i w_i(h_i)<=K}; labels are L_i(h_i). All candidate/coverage assumptions must be justified externally. Define a_i=min w_i, A=sum a_i, B=K-A. If B<0 the model is inconsistent. Otherwise a local label ell is possible iff some h_i with that label has w_i<=a_i+B: choose minima elsewhere to prove sufficiency, and their lower bound proves necessity. A tuple of all local minima provides a center, and replacing only one component by an alternative within that inequality provides the star. Thus the abstract theorem applies to this particular budgeted class.

## 2. Main theorem
If r=0, both optimal costs are zero. Otherwise sort c_1>=...>=c_r>0. Set S=sum_i c_i and D=max_i(c_i-sum_{j>i}c_j)>0.
Then the exact adaptive optimum is (b+1)S+bD and the exact fixed-schedule optimum is (2b+1)S.

Proof, upper bound: choose any order. At i let B_i=b-sum_{j<i} l_j, where l_j is the number of incorrect reports observed in completed block j. Query until one label occurs B_i+1 times. That label must be correct, so the algorithm now knows l_i. Cost for this block is c_i(B_i+1+l_i). Sum these costs:
  (b+1)S+sum_i l_i(c_i-sum_{j>i}c_j).
Since the l_i are nonnegative and sum to at most b, the expression is at most (b+1)S+b max_i(c_i-sum_{j>i}c_j). Termination follows because a correct label appears B_i+1 times within 2B_i+1 reports. This also handles alphabets with more than two labels.

Proof, lower bound: for any correct finite adaptive policy, follow the truthful center history. Every ambiguous i must receive at least b+1 queries, since its star alternative would otherwise be compatible by treating all those replies as corruptions. Order coordinates by when they first reach that count. At any coordinate i, take the prefix immediately before its (b+1)st query, so i has received b center replies and all earlier coordinates have at least b+1. Switch to an admissible adversary on the center: on the next b queries of i return the alternative's label; thereafter and elsewhere reply truthfully. Until one more truthful answer at i, both center and alternative are compatible, because the two worlds require at most b respective errors. The policy must therefore acquire at least 2b+1 answers at i, and at least one query at every remaining coordinate (an entirely unqueried coordinate has an indistinguishable star alternative). Its worst-case cost is at least
  (b+1)sum_{j<i}c_j+(2b+1)c_i+sum_{j>i}c_j
  = (b+1)S+b(c_i-sum_{j>i}c_j).
The maximum of these bounds over the truthful completion order applies to every adaptive policy. When b=0 the same result is the direct star lower bound.

Proof, order: for adjacent inversion a<b with later cost R, the affected premium terms are a-b-R and b-R. Swapping to b,a gives b-a-R and a-R, both at most b-R; other terms stay unchanged. Eliminating inversions yields descending order without increasing the premium. The policy upper bound in this order matches the lower bound. Fixed-schedule lower bound: center and its neighbor at i differ only on i queries, so correction of b substitutions requires >=2b+1 such queries. Repetition attains this. QED.

Example: costs (9,5,2), b=2: S=16, D=3, exact adaptive optimum 54, fixed optimum 80. The formula is not a measured physical cost reduction.

Counterexample without star: V={(0,0),(1,1)}. A query to one coordinate determines both; robust repetition needs 2b+1 queries, not (b+1)2+b. The shared-budget construction gives a sufficient structural condition, not a universal prior.

## 3. Other consequences and impossibility
- Noiseless weighted cost is S. An unavailable ambiguous local anchor prevents exact recovery under the stated query model.
- If different labels within block i require discrepancy-weight sum at least d_i, ambiguity implies 2a_i>=d_i-B. If every d_i>K, at most one block is ambiguous. This unifies the earlier relative-measurement majority argument at an abstract level.
- If two worlds have the same raw transcript law under every admissible experiment and different physical meanings, exact recovery is impossible; worst-case forced-choice success <=1/2. Thus no universal raw-signal-to-sound-API theorem holds without grounded information.
- For an unknown permutation of n channels, with single-channel complete grounding and target T, exact unit noiseless cost is min(|T|,n-1), even when only two channels may have been swapped. See R29C for proof.
- A standard split-conformal wrapper can calibrate the shared discrepancy budget under exchangeability of independently labeled devices. It bounds joint marginal probability of wrong-and-issued semantic output, conditional on other modeled premises, not per-device or conditional-on-issuance risk. It is background; see R29D.

## 4. Reproducible evidence
The independent residual-error-budget minimax solver enumerates small worlds and adaptive trees. tests/semantic_grounding.mjs compares it to the formula in 1,560 unit-cost and 1,749 weighted robust instances (includes b=0 and repeated/overlapping configurations). tests/semantic_reference.mjs checks 2,984 admissible transcripts on 205 synthetic configurations. The production-independent reference implementation is src/semantic-grounding.mjs, with read-only outputs. Other tests cover finite-group symmetry and calibration rank. These are synthetic mathematical checks, not physical-device experiments.

Lean: lean/Semantics.lean formalizes the projection step, majority and repeated-label correctness, two-world pivot obstruction, adjacent exchange, sorting premium improvement, sequential cost upper bound and arithmetic conversion of the adversarial pivot lower inequalities. The proof that every full adaptive decision tree supplies those pivot inequalities is provided above in ordinary mathematics; it is not yet a complete end-to-end Lean formalization. Lean uses natural-number costs; the written proof supports arbitrary positive real costs. No equivalence to a formally verified executable implementation is claimed.

## 5. Relation to prior work and next publication gates
Causal representation identifiability up to transformations, group bases, decision-region identification, model-based diagnosis, sequential testing with imperfect tests, searching with lies, and split conformal prediction are established topics. R29B's exact heterogeneous-cost formula is the narrow candidate for a substantive result. The source-page comparison so far has not established priority; a systematic full-text comparison and independent review are still required. See PRIOR_ART.md and R29/R29B/R29C/R29D for links and expanded proofs.

The main engineering obligation is to show that actual physical signals yield justified candidate fibers, usable independent groundings with measured acquisition costs, reliable bounds on report errors, and a valid shared discrepancy prior. The present theorem does not solve those physical calibration problems, or authorize any control command. Actual legacy-device validation, full formalization, independent review, authorship and licensing decisions remain open. No fundamental breakthrough announcement is warranted yet.
