# R29B — Exact weighted robust grounding (sorted-anchor theorem)

This strengthens Theorem C of R29. The proof is self-reviewed and novelty is unverified. It applies to the same static semantic-fiber model, with the feasible star of worlds from Theorem A. Every allowed query returns one local task label, always safe and repeatable, without effects or side information about other blocks. There are r initially ambiguous blocks; each has positive acquisition cost c_i. The total corruption budget b is a nonnegative integer, not a per-block budget. The true task tuple stays fixed. All guarantees are sure worst-case.

## Theorem
If r=0, both optima are zero. Otherwise sort costs in nonincreasing order c_1 >= ... >= c_r > 0. Write
  S = sum_i c_i,
  D = max_{1<=i<=r}(c_i - sum_{j>i} c_j).
D is positive because c_r>0. The exact adaptive worst-case cost is
  C_adaptive = (b+1)S + b D.
The exact nonadaptive cost is
  C_fixed = (2b+1)S.
An optimal adaptive policy is sequential, in nonincreasing cost order, but reduces its remaining corruption budget after each complete label query. This is stronger than repeating each block against the original budget. For unit costs D=1, recovering (b+1)r+b.

## Upper bound for any fixed ordering
At block i, let B_i=b-sum_{j<i} ell_j, where ell_j counts actual incorrect reports observed in completed block j. B_i is known because every previously returned label was certified. Query i until some label has appeared B_i+1 times. That label must be correct, since at most B_i lies remain. Let ell_i be the number of incorrect reports on that block, as determined after certification. The cost on block i is c_i(B_i+1+ell_i). Sum over the blocks:
  total = (b+1)S + sum_i ell_i (c_i - sum_{j>i} c_j).
Since ell_i>=0 and sum_i ell_i<=b, total <= (b+1)S+b max_i(c_i-sum_{j>i}c_j). The maximum is positive for any nonempty ordering. Initially unambiguous labels require no query.

## Matching lower bound for arbitrary adaptive policies
Use the feasible star centered at h^0. In world h^(i), only the label of block i changes. On the fully truthful h^0 history, every ambiguous i must receive at least b+1 queries before termination, because with <=b queries h^(i) is still compatible by corrupting those answers. Order the ambiguous blocks by the time they first receive their (b+1)st query. For any position i in this order, follow the truthful prefix immediately before that query. The earlier completed blocks have each received at least b+1 queries; the selected block has received exactly b truthful responses.

Now in world h^0, give the alternate label of h^(i) on the next b queries of i (if b=0 no switch), and answer truthfully everywhere else. Until the selected block receives one more truthful answer, both h^0 and h^(i) are compatible with the observed transcript and their separate total lie budgets. A correct policy must therefore query i at least 2b+1 times altogether. Each other block not yet queried must receive at least one query: otherwise h^0 and its star neighbor at that unqueried block remain compatible even with all b corruptions already used at i. Earlier blocks retain their (b+1) queries. The cost along this admissible transcript is at least
  (b+1) sum_{j<i} c_j + (2b+1)c_i + sum_{j>i} c_j
  = (b+1)S + b (c_i - sum_{j>i}c_j).
This holds for every i in the policy's truthful completion order, so its worst-case cost is at least the maximum of these quantities. Extra queries to initially unambiguous blocks cannot help the lower bound. If a policy never terminates on one of these admissible transcripts it does not meet the sure recovery requirement. For b=0 the same formula follows from the noiseless star lower bound.

## Optimal ordering by exchange
For an adjacent inversion a<b with suffix sum R, the two affected premium terms in order a,b are a-b-R and b-R; their maximum is b-R. In order b,a they are b-a-R and a-R, both <=b-R. All other terms are unchanged. Repeatedly eliminating such inversions produces nonincreasing cost order without increasing the maximum. Thus no truthful completion order of any adaptive policy can beat the sorted-order expression, and the sequential upper bound attains it.

## Nonadaptive lower bound
On each ambiguous block i, the signatures of h^0 and h^(i) differ only on that block's queries. Correcting b arbitrary answer substitutions requires at least 2b+1 such queries: otherwise split the differing positions into two sets of size <=b, producing a common compatible transcript. Repeating each ambiguous block exactly 2b+1 times achieves the bound. Costs add.

## Example and interpretation
For costs [9,5,2] and b=2, S=16, D=max(9-7,5-2,2)=3. Optimal adaptive cost is 54 versus 80 for a fixed robust schedule. It is not necessarily optimal to start with the cheapest sensor; expensive anchors first allow the remaining budget to decrease before cheaper ones. If all costs are equal, the extra term is b times one anchor cost. This is a theoretical worst-case number in specified cost units, not an empirical Pulse cost saving.

## Generality and limitations
The lower bound uses only existence of the feasible star, not a full product of independent labels. Thus the theorem also applies to an arbitrary feasible label relation that contains such a star at one center, one neighbor per ambiguous block, and permits the same complete local queries. The star condition cannot be dropped: if the only possible tuples are (0,0) and (1,1), one query resolves both, or 2b+1 repeats under corruption. The result is not a solution to partial probes, arbitrary mixed sensor measurements, changing semantics, unsafe actions, or unbounded/correlated model misspecification. Theorem A shows why a product-plus-single-budget prior gives the star; it does not hold for arbitrary coupling constraints.

The closest known result is Dhagat, Gács and Winkler, SODA 1992, Theorems 2 and 4, https://www.cs.bu.edu/faculty/gacs/papers/liars.pdf. Their bit-query formula is exactly our unit-cost special case, and the adversarial pivot idea is already present. The weighted extension considers all completion pivots and reduces remaining error budget after each certified coordinate. The candidate contribution is restricted to that weighted formula and the star-relation generalization. The exact weighted expression is a candidate contribution; no exhaustive full-text audit or independent review has cleared it. It should not be advertised as a novel theorem or a general Physical AI breakthrough until those checks pass.
