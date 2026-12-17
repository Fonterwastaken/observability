# R19–R20: One-extra-query transfer with restricted relative measurements

Status: self-reviewed proofs; novelty not yet established. This is a static exact measurement model, not a proof of safe active control of arbitrary physical machines.

## Model
Let G=(V,E) be a finite simple undirected graph of *available, independently validated safe relative measurements*. Let Q be any nontrivial finite group, identity 1. A previously verified reference induces a vector of residual component labels x in Q^V; the justified prior is that at most k vertices have x_v != 1 (1 <= k <= |V|). Every vertex admits a unit-cost absolute measurement x_v. Every graph edge uv admits a unit-cost measurement x_u^{-1}x_v in a fixed orientation. Measurements are repeatable, noiseless, and do not alter the system. The target T subset V requires exact recovery of x|T, not necessarily of x everywhere. The graph is the sensing-access graph, not an assertion that the dynamical system itself is described by these labels. A sensor returning arbitrary voltage, correlation, or a semantic model prediction is not automatically a relative measurement in this sense.

For s>=2, let p_s(G[T]) denote the largest number of pairwise disjoint connected vertex sets of size at least s in the induced graph on T. A connected set of size >=s can be trimmed along a spanning tree to size s, so either convention gives the same packing number. Set p_s(empty)=0. Define Z=|T|-p_{k+1}(G[T]) and F=|T|-p_{2k+1}(G[T]). Let A be the minimum worst-case number of adaptive measurements; let N be the minimum fixed-schedule number.

## Lemma 1: component ambiguity (works for nonabelian Q)
Given a set of measured edges, if two assignments x,y agree on every relative measurement, then on each connected component C of the measured graph there is a constant g_C such that y_v=g_C x_v for every v in C. Indeed edge equality x_u^{-1}x_v=y_u^{-1}y_v implies y_u x_u^{-1}=y_v x_v^{-1}; propagate along paths. Conversely such left shifts preserve every edge measurement. An absolute measurement within C forces g_C=1. This includes isolated vertices; the graph includes every vertex even if unmeasured.

If g_C !=1, for each vertex at least one of x_v,y_v differs from 1. Therefore their combined support within C has size at least |C|.

## Theorem 1: exact zero-history and fixed-schedule complexities
The least number of tests on the all-identity input over all correct adaptive strategies is Z. The exact fixed-schedule optimum is N=F.

Proof (zero history, lower bound). Along the all-identity history, every component of measured edges that intersects T must either contain an absolute measurement or have size >=k+1: otherwise shifting the entire component to a fixed nonidentity group element yields a feasible indistinguishable input with a different target. A measured connected component C costs at least |C|-1 edge tests, plus one if anchored. If C intersects T, it costs at least |C intersect T| except when it is unanchored and wholly contained in T, in which case it can save at most one and must have size >=k+1. Such exceptional components are disjoint connected sets of G[T]; their number is at most p_{k+1}. Summing yields Z, including when tests outside T are used.

For achievability of zero-history cost, choose a maximum packing at size k+1, measure a spanning tree within each set, and directly measure uncovered target vertices. This costs Z; on the all-identity history every block is identity by the sparsity prior. For arbitrary outcomes complete the recovery as in Theorem 2. Thus this is a correct adaptive policy with exactly Z measurements on zero.

Proof (fixed schedule). The same component criterion holds with threshold 2k+1 instead of k+1. If an unanchored component C intersecting T has |C|<=2k, split C into disjoint U,W, each of size <=k. Fix g !=1; let x equal g^{-1} on U and identity elsewhere, and y equal g on W and identity elsewhere. Then y=gx on C, and both are feasible with different labels at every vertex of C. They give identical measurements. Conversely any indistinguishable pair differing on T must differ by a nonidentity shift on an unanchored component intersecting T; the union of their supports on that component has size at least |C| and at most 2k. Thus a fixed schedule is sufficient iff every unanchored component intersecting T has size >=2k+1. The preceding counting argument gives lower bound F, and measuring trees on a maximum packing at size 2k+1 plus singleton measurements on uncovered vertices gives upper bound F. QED.

In particular, with unit costs and direct measurement at each target, using non-target vertices cannot improve these two optima.

## Theorem 2: one-extra-query adaptive bound
Z <= A <= min(F,Z+1). The upper bound is constructive and independent of group size.

Proof. Choose the size-(k+1) packing used above and measure its trees and uncovered target singletons. In each unanchored block C, enumerate the |Q| possible left shifts of any relative-label solution. Choose a minimum-support solution on the block, of weight a_C. The observed uncovered vertices have fixed total weight a_0. Let a=a_0+sum_C a_C, the global minimum possible weight on T. Under the assumed prior a<=k. A different shift on C has weight at least |C|-a_C (identity locations of the two assignments cannot overlap). If any feasible global assignment uses a different shift on C, its target support is at least
  a-a_C + |C|-a_C = a+|C|-2a_C.
This must be <=k. Since |C|>=k+1, necessarily 2a_C>=a+1, or a_C>a/2. There can be at most one such block because the nonnegative block weights sum to at most a. This also handles ties of minimum-weight shifts. All remaining blocks are uniquely determined among globally feasible assignments. One direct measurement at any vertex of the potentially ambiguous block identifies the shift, hence every target label. If no such block exists, stop immediately. If a>k or relative data are inconsistent, report model failure; do not certify. Lower bound is Theorem 1, and F is an available nonadaptive strategy. QED.

Consequences:
- The adaptivity premium above the optimal zero-input certificate is at most one query, even if k is large and Q is nonabelian.
- On a path or a complete graph over t target vertices, p_s=floor(t/s). Therefore A lies between t-floor(t/(k+1)) and that value plus one, and N=t-floor(t/(2k+1)).
- For fixed k and t tending to infinity on such graphs, A/t tends to k/(k+1), while N/t tends to 2k/(2k+1). Bounded pairwise access is fundamentally linear in t; there is no O(k log(t/k)) guarantee here. For k=1 the asymptotic ratio A/N is 3/4, not a tenfold improvement.
- For a star with t vertices and k>=1, p_{k+1}<=1, hence almost all vertices need separate evidence despite the graph being connected. Graph connectivity alone does not determine transfer cost.
- Computing maximum disjoint connected-set packings on general graphs may itself be hard; no polynomial algorithm for arbitrary G is claimed.

## Theorem 3: exact single-change complexity
For k=1, t=|T| and maximum matching number nu of G[T] (p_2=nu):
  A= t-nu + indicator(t>0 and 2nu=t).
Proof. If an unmatched target exists, query all matching edges first. A nonidentity outcome on an edge means the sole changed vertex lies on that edge; one endpoint measurement resolves its identity and group label, so no remaining queries are needed. If all edges return identity, every matched pair is unchanged and the remaining singletons are measured. Worst-case <= t-nu. For a perfect matching with t>0, the general upper bound gives <=t/2+1. If a policy used <=t/2, its all-identity path would need to touch every target (otherwise a single change is invisible). Each query touches at most two targets, forcing exactly t/2 disjoint target-edge tests. Immediately before the final test two targets remain untouched. Pick any g !=1. A change to g at its second endpoint and a change to g^{-1} at its first endpoint produce the same nonidentity outcome (for edge orientation u->v). No further query is available, contradiction. The empty target needs zero. QED.

## Corollary 4: exact fixed-schedule robustness (adversarial errors)
A fixed multiset of relative and absolute tests must recover x|T under at most b corrupted results. For every nonempty D subset V with |D|<=2k and D intersect T nonempty let cut(D) count tested edges crossing D, including multiplicity; anchor(D) count tested absolute measurements in D. Necessary and sufficient:
  cut(D)+anchor(D) >= 2b+1 for every such D.

Proof. Two feasible inputs with different target labels induce D={v:y_v x_v^{-1} !=1}, with size <=2k. Their output signatures differ on every tested edge crossing D and on every absolute measurement in D (possibly on other edges too). Conversely, for any permitted D split it into two sets of size <=k, and use the constant-shift construction of Theorem 1, with identity elsewhere. The signatures then differ on exactly the cut and anchor tests. Thus the minimum cross-label Hamming distance equals the minimum stated cut expression. Radius-b balls are disjoint iff this distance exceeds 2b, as in R6. QED. This is a restricted-cut restatement of the coding criterion, not a claim of a novel coding theorem.

## Failure modes and engineering limits
The group-valued residual model requires a reliable reference, known pairwise measurement semantics, known safe access, and an externally justified sparsity prior. It neither discovers arbitrary signal semantics nor licenses experiments on unknown industrial equipment. A controller interface needs independent actuation and contract verification. Real measurement errors, continuous nonlinear dynamics, changes to topology, unknown reference alignment and adaptive safety restrictions are separate obligations. For comparison, arbitrary OR pools, arbitrary parity pools and pairwise stochastic synchronization are different models; the result does not contradict their scaling laws.

## Priority/novelty
The specific additive-one bound and exact adaptive versus nonadaptive connected-packing characterization are candidates for a substantive combinatorial result. Closest literature includes parity group testing (Kiss et al. 2015), graph-constrained sparse recovery (Wang et al. 2011), pairwise synchronization (Chen, Suh, Goldsmith 2016), and bounded-size group testing. We have not established absence of this result in the literature. Even if new, it is limited and is not by itself a general Physical AI breakthrough. Full-text audit, Lean formalization, independent review and physical validation remain open.
