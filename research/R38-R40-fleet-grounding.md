# R38–R40 — Sparse fleet grounding without a known absolute reference

Research candidate; written proofs self-reviewed, no priority or hardware claim. This is a separate extension of R29, not a change to the already scoped R29B paper.

## R38: construct relative semantics from raw signatures

Let Q be a nontrivial finite group acting on a set of raw signatures X. For a pair of devices u,v, an independently justified comparison model is s_u=x_u^{-1}·t and s_v=x_v^{-1}·t, for an unknown common template t and unknown absolute semantic frames x_u,x_v in Q. The action and the comparison protocol must be known, but t need not be known or physically interpreted. Different edges may use different common templates. The true device frames must be the same across all edges.

The set M={g in Q:g·s_u=s_v} is either empty or a left coset g0 Stab(s_u). The true g=x_v^{-1}x_u belongs to M. Indeed g·s_u=x_v^{-1}·t. If two group elements give the same result their quotient fixes s_u. Therefore the exact relative frame x_u^{-1}x_v is uniquely identified iff M is a singleton. An empty set refutes the comparison model; a nontrivial stabilizer prevents pairwise unique relative calibration. Multiple jointly observed signatures use the diagonal action: their stabilizer is the intersection of their individual stabilizers. This gives a concrete experimental-design criterion, not a general claim of new group theory.

For an isometric group action on a metric signature space, suppose observed signatures y_u,y_v are within validated bounds e_u,e_v of their true signatures. Every true relative transformation belongs to M_e={g:d(g·y_u,y_v)<=e_u+e_v}. A unique member suffices for exact relative recovery. If min_{g!=h} d(g·y_u,h·y_u)>2(e_u+e_v), there can be at most one member by the triangle inequality. These are sufficient coverage-based rules, not guarantees that arbitrary raw electrical/acoustic signals satisfy the action model. Ambiguous edges can be omitted from the conservative graph; this sacrifices information and all subsequent optima refer to that reduced model. An inconsistent edge must be reported, not silently trusted. No active hardware experiments are authorized by this construction.

## R39: exact calibration cost under an unknown common reference

Assume a graph with exact relative readings q_uv=x_u^{-1}x_v in Q; these may come from R38 or other independently validated channels. No absolute device frame is initially known. The finite graph may be disconnected. There is an unknown reference g in Q with at most k vertices v for which x_v!=g. This is a hard common-family premise, not a conclusion from signal similarity. At least one vertex exists. Let T be the target vertices for which absolute semantic frames are required.

For each connected component C choose a root. Set z_root=1 and propagate z_v=z_u q_uv along edges, checking every cycle. Every compatible assignment has the form x_v=h_C z_v for a component offset h_C. The global transformation x_v -> a x_v and g -> a g preserves all readings and the discrepancy budget. Thus no nonempty absolute target is identifiable from relative readings alone (Q nontrivial), even when k=0.

Normalize by g: s_C=g^{-1}h_C and define
 w_C(s)=#{v in C:s z_v !=1},
 a_C=min_s w_C(s), A=sum_C a_C, B=k-A.
If A>k, no model is feasible. Otherwise the exact possible normalized offsets of component C are
 P_C={s:w_C(s)<=a_C+B}.
The proof is the product-plus-budget projection from R29: for a given local s choose minimum weights on every other component. The unknown g is free independently of the feasible normalized tuple. For distinct s,t the locations where s z_v=1 and t z_v=1 are disjoint, hence w_C(s)+w_C(t)>=|C|. If C is ambiguous (|P_C|>1), choosing a minimum-weight offset and a distinct feasible offset gives 2a_C>=|C|-B. In particular, if every component has size >=k+1, at most one is ambiguous: two ambiguous components would each have a_C>A/2, impossible. The same conclusion may hold even for smaller components; the exact P_C formula checks it.

### Two-anchor theorem (conditional on at most one ambiguous component)
An absolute anchor at a vertex v reports x_v exactly and thus h_C=x_v z_v^{-1}. Assume all anchors are safe, authorized, repeatable, have fixed positive costs, and reveal no other component information. Let c_C be the least available anchor cost in C (infinity if none). A target component is one meeting T. A known component here means a singleton P_C (known *normalized* offset, not known absolute semantics).

For T empty the optimum is zero. Otherwise, when there is at most one ambiguous component U:
- If every target component is known, the exact minimax additional anchor cost is min_{C known} c_C.
- If the only target component is U, the exact cost is c_U.
- If U is a target and some known component is also a target, the exact cost is c_U+min_{C known} c_C.

An infinite cost denotes impossibility under the stated anchor access. These optima hold for both adaptive and nonadaptive anchor selection after the relative readings, conditional on the observed relative data. In particular at most two absolute anchors suffice for any number of target devices and disconnected components when the needed anchor channels exist. It is not a bound on the number/cost of raw signature acquisitions, which may be large.

Proof of sufficiency: an anchor in any known component gives h_C and hence g=h_C s_C^{-1}. Every known component's offset follows as g s_D. An anchor in U directly gives its offset, regardless of g. Propagate offsets to target vertices. If U alone is targeted, no need to identify g. All chosen queries can be fixed in advance from P_C.

Proof of necessity: the unknown common g acts freely on all absolute frames, so without any anchor no nonempty target is determined. If U is targeted, along every path on which it is never anchored, hold g and all other normalized offsets fixed and replace s_U by another feasible member of P_U. Such a replacement is feasible since all other components have unique feasible offsets (their minima). The two worlds agree on every query outside U and differ on every vertex inside U. Hence a correct policy must anchor U on every feasible path. If some known component is targeted but no known component is anchored on a path, the only possible anchor responses are in U, or none. If U is anchored, choose another s_U' and g'=g s_U (s_U')^{-1}. This preserves h_U=g s_U and all its responses but changes g and all known absolute offsets. The modified tuple remains feasible by the same projection. If U is not anchored, use the common global symmetry. Therefore a known component must be anchored on every feasible path. Costs add, proving all three cases. This proof includes nonabelian groups and missing anchors.

Example: 100 devices partitioned into ten disjoint ten-device comparison components, k=2, all exact relative readings consistent with the shared-reference premise. Every component has size>2k, so all normalized offsets are unique: exactly one absolute anchor suffices, versus ten independent component anchors without the premise (assuming all are targeted). If k=6 instead, each component has size>k but not >2k; two anchors may be necessary (one component with six vertices at one relative frame and four at another, the rest homogeneous). This is a conditional count of expensive anchors, not total calibration cost or measured ROI. If k is not justified, ten anchors can still be necessary.

## Robust extension: exact cost with corrupted absolute anchors

Allow at most b total arbitrary corrupted absolute group-element reports; the relative graph is already fixed and correct (or a conservative graph retaining only validated singleton relations). An anchor in a known component gives g after a bijective conversion. An anchor in U gives h_U after a bijective conversion. Thus all channels of the same category are equivalent, with cheapest costs c_K and c_U. Repeating the cheapest available channel is permitted.

When only known targets are requested, the exact minimax cost is (2b+1)c_K. If only U is targeted, it is (2b+1)c_U. For the lower bound in either case take two feasible worlds differing in the target category but identical on the other category (if present): for changing g with fixed h_U use an alternative s_U, and for changing h_U with fixed g change s_U; if U is absent use global symmetry. The truthful/alternative switch construction for a single coordinate needs 2b+1 category queries in the worst case, even if other category queries are interleaved. Repetition suffices. When both categories are required, the feasible relation on (g,h_U) is {(g,g s):g in Q,s in P_U}. It has a star at every pair: changing s alone changes h_U; changing s and compensating g preserves h_U but changes g. Each complete anchor query reports exactly one coordinate after conversion. R29B therefore applies with two costs: writing a=max(c_K,c_U), d=min(c_K,c_U), the exact adaptive optimum is
  (b+1)(a+d)+b max(a-d,d).
The fixed optimum is (2b+1)(a+d). Unavailable required categories make recovery impossible even without errors. This is a composition with R29B, not a separate unverified assertion about arbitrary noisy graphs. Errors in raw comparison extraction are governed by a different validated model; this result does not repair incorrectly retained edges.

## R40: constructive algorithm and capability boundary

1. Receive independently aligned raw signature pairs and validated action/error bounds. Enumerate group transformations; retain unique relative relations only. If any candidate set is empty, abstain.
2. Build the resulting comparison graph, propagate relative frames, check every edge for consistency.
3. Compute each offset weight by a histogram of z_v values: w_C(s)=|C|-count_C(s^{-1}). Compute A,B,P_C without enumerating the product.
4. If there are multiple ambiguous components, return unsupported-by-this-theorem (or use a general version-space solver); never force the two-anchor result. Otherwise apply the exact cost rule, request independently grounded anchor readings, and verify joint consistency. Return only target frame labels consistent with the evidence. A subsequent independent contract validation is required for a physical API. The reference implementation never issues hardware commands.
5. On missing anchors, contradictions, or invalid bounds, abstain or report unidentifiability. A nonempty model does not prove that the real device belongs to the model. In particular a violated shared-reference premise can remain undetectable from relative observations.

Complexity with tabulated finite group of size q, signature length L, m pairs, n vertices: O(m q L) matching, O(n+m) propagation, O(n+q*#components) weight computation; validation of a supplied group/action has separate cost. This excludes acquisition, calibration, model learning, hardware validation, and external proof of coverage. Large permutation groups may be computationally expensive.

## Prior art / precise novelty boundary
- Duncan and Kileel, Higher-order group synchronization (2026), https://doi.org/10.1007/s40687-026-00627-w: classical group synchronization and global gauge ambiguity. Relative propagation and stabilizers are background.
- Bychkovskiy et al., A Collaborative Approach to In-Place Sensor Calibration (2003), https://web.cs.ucla.edu/~miodrag/papers/Bychkovskiy_IPSN_03.pdf: pairwise calibration and group consistency predate this research.
- On Consensus-Based Distributed Blind Calibration of Sensor Networks (2018), https://pmc.ncbi.nlm.nih.gov/articles/PMC6264103/: blind/distributed calibration with reference sensors is established.
- Functional observability and target state estimation in large-scale networks, https://doi.org/10.1073/pnas.2113750119; Zhang et al., https://arxiv.org/abs/2307.08923: task-specific observability is established.
Candidate contribution is the exact conditional weighted one/two-anchor cost for disconnected groups with an unknown common reference and hard sparse deviations, composed with a verified-signature extraction criterion. It is an elementary structural extension of earlier R19/R29 results, not verified novelty. The literature inspection was targeted, not exhaustive. Real raw signals, unknown template coverage, learned semantics, noisy global consistency, independent validation, and physical control remain open. No fundamental breakthrough announcement is justified by this result alone.
