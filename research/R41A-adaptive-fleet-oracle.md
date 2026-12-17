# R41A — Complete finite adaptive oracle for general fleet grounding

Status: exact mathematical algorithm for a restricted finite model; no novelty claim or physical validation. This closes the missing *computable* adaptive optimum of R39B, not a closed-form expression or a polynomial-time general solver.

## Model and sufficient state
Use the R39B finite group Q, component weight tables w_i(s), minima a_i, excess e_i(s)=w_i(s)-a_i, and shared slack B=k-sum a_i. An absolute anchor on component i returns its entire frame h_i=g s_i, where the reference g is unknown. Every available anchor has fixed positive cost and is deterministic, independently validated, safe and repeatable. This note treats noiseless absolute anchors. Relative evidence is already fixed. Targets are component offsets (any device inside a component differs by its known relative frame).

For a history of anchored components J and observations h_i, define
 R_g = B - sum_{i in J} e_i(g^{-1}h_i).
Reference g is feasible exactly when R_g>=0. For an unanchored component i, the exact marginal possible absolute frames are
 P_i(R) = {g s : R_g>=0, e_i(s)<=R_g}.
All anchored target frames are already observed. The exact feasibility argument is that, for each fixed g, unanchored components can independently choose their minimum-weight offset; for a proposed local frame, choose minima elsewhere. This proves both directions and does not enumerate the product of component hypotheses. All negative R_g can be represented by the same sentinel -1 since subsequent evidence can only reduce slack.

## Bellman theorem
Let U be the set of unanchored components and R the residual-reference vector. Define F(U,R)=0 if every target i in U has |P_i(R)|=1. Otherwise
 F(U,R) = min_{i in U with an available anchor and |P_i(R)|>1}
             [c_i + max_{h in P_i(R)} F(U\\{i}, R'(i,h))],
 where R'_g = R_g - e_i(g^{-1}h), clipped to -1 when negative. An empty minimum is infinity. There is at least one feasible reference at every reachable state.

Proof: the preceding projection proves exactly which replies are feasible and the residual update is exact. No need to remember observed frames for the cost-to-go: already anchored targets are known, and future feasible assignments depend on the past only through U and R. A query on a singleton marginal cannot eliminate any model, because its outcome is shared by all worlds; remove it from any strategy and save its positive cost. A repeated noiseless complete anchor is likewise redundant. Every remaining correct policy must choose a first informative anchor, and its worst-case cost is its price plus the maximum cost over feasible outcomes. Conversely, attach optimal subpolicies at each feasible outcome. Induction on |U| proves equality, including impossibility. Store minimizing actions to construct an optimal policy. QED.

With m components, group size q and integer slack B, the number of compressed states is at most 2^m(B+2)^q. This is a fixed-parameter-style state-space bound, not a general polynomial guarantee; each state can be processed using O(m q^3) basic arithmetic/comparison operations (loose upper bound). In contrast to explicit enumeration of q^m normalized worlds times q references, this representation is useful for small groups and modest budget, though still exponential in m. The reference implementation enforces explicit state and component limits and returns unsupported rather than claiming an optimum after truncation.

## What this completes
- General exact adaptive value in finite noiseless R39B model is now computable with an explicit recurrence and constructive policy, rather than only upper/lower bounds.
- It does not settle a simpler closed-form characterization, complexity hardness, general robust adaptive cost, unknown comparison actions, or continuous physical semantics.
- The model can be inconsistent or unidentifiable, and the algorithm can abstain because of computational caps. It does not validate the input weights, physical channels, or authorize device control.
