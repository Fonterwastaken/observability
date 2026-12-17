# R39B — Exact fixed grounding designs beyond the two-anchor regime

This extends the R38–R40 finite-group model to arbitrary numbers of ambiguous components. It is a written, self-reviewed result, with no established priority. Assume consistent exact relative readings and a nonempty sparse-reference model. Use component relative coordinates z_v, normalized offsets s_C, weights w_C(s), minima a_C, and shared slack B=k-sum a_C as in R38–R40. Write e_C(s)=w_C(s)-a_C>=0. Let U_T be the ambiguous components meeting the target, and K_T the known (singleton projected offset) components meeting the target. An installed absolute anchor at one vertex of C determines h_C=g s_C. Multiple noiseless anchors within C are redundant. Positive anchor costs are c_C, with infinity for unavailable components.

## Exact fixed schedule criterion
For any set J of anchored components, full target recovery for every admissible response is possible iff:

1. U_T is contained in J.
2. If K_T is nonempty, then for every nonidentity d in Q there is NO selection of offsets (s_C)_{C in J} satisfying simultaneously
   sum_{C in J} e_C(s_C) <= B,
   sum_{C in J} e_C(d s_C) <= B.

Proof of necessity of (1): at a tuple of local minima, vary an unanchored ambiguous target offset alone to another feasible value. Hold g fixed; all anchor responses agree but the target in that component changes.

For (2), any such selection gives two worlds with references g and g d^{-1}; on J choose normalized offsets s_C and d s_C respectively, and outside J choose minimum offsets in both worlds. Both satisfy the shared budget. Absolute offsets on J coincide by associativity. The reference differs, hence the absolute offset of every known target differs (a singleton normalized offset is the same in both worlds). Conversely, any two worlds sharing the anchored absolute offsets, but with references g != g', satisfy s'_C=d s_C for all C in J with d=(g')^{-1}g !=1. Their budgets imply the two inequalities after ignoring the nonnegative contributions of unanchored components. Thus exclusion of all such pairs is exactly uniqueness of the common reference. Given (1), every ambiguous target is directly recovered; given (2), every known target is recovered as well. If there are no known targets, identifying g is unnecessary. QED.

The optimum fixed anchor cost is exactly min_J sum_{C in J} c_C over available subsets satisfying (1) and (2). For integer weights and slack, test (2) by a two-budget DP for each d: start with state (0,0), extend by each local pair (e_C(s),e_C(d s)), discard states with either coordinate >B, deduplicate. A surviving state is an explicit ambiguity certificate (backpointers recover the pair); an empty state set proves exclusion. At most (B+1)^2 states per stage; O(q^2 |J| (B+1)^2) arithmetic steps is an upper bound for q=|Q|. Enumerating all J is exponential in the number of available components. No polynomial general design optimizer is claimed.

## Adaptive bounds and exact regimes
On the truthful center history of any correct adaptive policy, each ambiguous target must be anchored, by the same single-coordinate alternative argument. Consequently if K_T is empty the exact adaptive optimum equals the sum of costs of all ambiguous target components (also the fixed optimum); the empty target costs zero.

When K_T is nonempty, pick an arbitrary tuple of local minima s^0. For every set J used along its truthful history, the following condition is necessary:
   for every d!=1, sum_{C in J} e_C(d s_C^0)>B.
Otherwise the center and a shifted world agreeing on J have different references and different known target labels. The minimum cost of a J containing U_T and satisfying this condition is a lower bound for arbitrary adaptive policies; the exact fixed-design optimum above is an upper bound. These bounds are not claimed always equal. If a known anchor is available, simply adding the cheapest such anchor to the mandatory ambiguous targets also gives an upper bound (the known anchor and ambiguous targets are distinct components).

## Consequence: calibrating a fleet without any accessible known component
If the total number of vertices in anchored components exceeds 2k, the reference is uniquely determined by their strict majority absolute frame. Equivalently, two different reference values each within k discrepancies cannot both explain those known frames: their identity locations are disjoint, requiring at least that many combined discrepancies. This gives an elementary sufficient condition for (2). It may hold even when every individually accessible component is ambiguous. For example Q=Z2, k=1, three singleton accessible components and one homogeneous inaccessible component of size three. The three singleton offsets are individually ambiguous while the large component's normalized offset is unique. Three singleton anchors determine the common reference by majority and hence identify the inaccessible target. Two do not suffice in the worst case: on conflicting answers either value can be the reference. This example needs a genuinely justified shared prior.

## Boundary
The exact fixed criterion uses the finite model including the global common-reference premise and no omitted latent coupling. The test only addresses recovery of frame labels after relative evidence. It does not construct an authorized physical actuator channel or establish unknown nonlinear signal semantics. The general adaptive minimax problem remains open beyond the stated regimes/bounds; exact residual-budget enumeration remains a small-instance oracle. See src/fleet-design.mjs for the resource-capped fixed optimizer on component weight tables. It does not authorize hardware access.
