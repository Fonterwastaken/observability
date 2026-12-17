# R20C — exact regimes and linear-time tree packing

Scope: the noiseless unit-cost static relative group model of R19–R20, all direct measurements available. All results are self-reviewed; novelty not cleared.

## 1. Exact adaptive regimes

Write t=|T|, p=p_{k+1}(G[T]), Z=t-p, N=t-p_{2k+1}(G[T]).

(a) If p_{k+1}=p_{2k+1}, A=Z=N by the previous sandwich theorem.

(b) If t=(k+1)p>0, then A=Z+1. This generalizes the perfect-matching lower bound for k=1.

Proof of (b): assume a correct strategy with worst-case at most Z. Its all-identity path must have cost exactly Z, by the zero-certificate lower bound. Equality in the component-counting argument forces p exceptional unanchored components wholly contained in T, each of size >=k+1. Since t=(k+1)p, these exhaust T and each has size k+1. Equality also forces exactly a tree of measurements per component and no other tests, including no anchors or non-target tests. The last measurement is an edge of one of these trees. Delete that edge; its component splits into nonempty U,W, each of size <=k. Orient the last edge u->v with u in U, v in W (swap names if needed). Choose g != identity. Assignment x is g^{-1} on U and identity elsewhere; assignment y is g on W and identity elsewhere. Both have support <=k. All previous measurements return identity for both; the final measurement gives g for both. Their target values differ. Since the budget is exhausted the policy fails on at least one, contradiction. The previous upper bound gives A=Z+1. This works over every nontrivial group. The empty target is a separate zero-query case.

(c) For groups with an involution (an element of order 2), restrict inputs on T to that binary subgroup and all other vertices to identity. Each query has at most two outcomes. Thus A >= ceil(log2(sum_{j=0}^{min(k,t)} binom(t,j))). In particular for t>0 and k>=ceil(t/2), the sum exceeds 2^{t-1}, so A=t (direct measurements achieve it). For odd t and k=floor(t/2), equality at 2^{t-1} does not prove t. Do not extend this binary counting argument to groups without an involution.

The general Z vs Z+1 characterization remains open. These exact regimes do not cover every graph and sparsity budget.

## 2. Linear-time connected packing on forests

For a forest G[T], p_s can be found with a single bottom-up traversal, for s>=2. Root each tree. At v, combine v with the remaining root-connected fragments from children. If the combined size reaches s, emit that entire connected set as one block and pass an empty fragment upward; otherwise pass the combined fragment. Count emitted blocks, including those at the roots. A size-s subset is not required; larger blocks are valid. A block can be trimmed later if desired. Count-only implementation uses integers, O(t) time/space; materializing blocks and their edges can also be O(t) with linked lists or by recording cut edges, rather than copying fragments at each ancestor.

Proof by induction: in each rooted subtree let P be its maximum packing count and R the maximum size of a connected root-containing unused fragment among packings with P blocks (zero if root occupied). Child subtrees have optimal pairs (P_i,R_i). Write C=sum P_i and r=1+sum R_i. A packing avoiding v has at most C blocks. A packing using v has at most C+1 because every other block lies within one child. If r>=s, the greedy construction achieves C+1; no optimum with this count can leave v unused, so R=0. If r<s, C+1 blocks would require optimal counts P_i in every child and a block through v; its intersection with each child is an unused connected root fragment and is bounded by R_i. This cannot reach s. Hence P=C. For an optimal packing leaving v unused, each child must achieve P_i and the available root fragment has size <=r; greedy achieves r. A packing using v has zero residual and cannot improve it. Base is the leaf. The proof extends to independent forest components by summation.

Consequently Z and N are computable in linear time on forest sensing graphs; the adaptive optimum is certified within one query in linear time (constructive policy needs subsequent label decoding). Exact A in regimes (a)-(c) is also computable. For general graphs we retain exponential exact packing as small-instance oracle. A polynomial result for arbitrary graphs or fixed treewidth is not asserted.

## 3. Literature
Connected size-constrained graph partitioning is established: Ito et al., Partitioning a graph of bounded tree-width to connected subgraphs of almost uniform size, JDA 2006, https://doi.org/10.1016/j.jda.2005.01.005. Its lower/upper size constraints and maximum-partition objective are closely related. The forest greedy algorithm is a baseline, not a novelty claim. Compare specialized connected set packing and tree partition results before publication.
