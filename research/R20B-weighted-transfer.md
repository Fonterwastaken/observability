# R20B — Weighted measurements and incomplete anchor access

Assume the static relative-measurement model of R19–R20, but each edge e has arbitrary strictly positive measurement cost c_e and each vertex v has strictly positive direct measurement cost a_v. Initially assume direct measurement available everywhere. Costs are additive; no setup discounts, reset cost, or state-dependent safety. Denote by Z_w the minimum cost of a schedule sufficient to distinguish the all-identity input from any permitted input whose target differs. Denote by N_w the minimum nonadaptive cost for exact target recovery, and A_w the minimax adaptive cost.

## Exact weighted certificate and fixed-schedule costs
For s>=2, call a subforest F of G with optional anchors s-admissible if each connected component C (including isolated vertices) that intersects T either has an anchor or satisfies |C|>=s. At most one anchor per component is necessary. For each chosen F assign cost
  C(F)=sum_{e in F} c_e + sum_{anchored components C} min_{v in C} a_v.
Components not meeting T need neither edges nor anchors and can be dropped.

Then Z_w=min C(F) over (k+1)-admissible forests, and N_w=min C(F) over (2k+1)-admissible forests. Proof: the indistinguishability criteria of R19–R20 are cost-independent. A cycle edge is redundant because relative measurements along a spanning tree uniquely determine all relative edge values in that component. A second absolute measurement in an already anchored component is redundant. Delete these measurements, drop target-free components and choose the least-cost anchor in each anchored component. Positive costs ensure these reductions do not increase cost. Conversely any admissible forest realizes the relevant criterion. Unlike the unit-cost theorem, non-target vertices may matter: a cheap path via an intermediate non-target may be less expensive than direct measurements or a direct edge. No efficient optimization for all weighted graphs is claimed.

## One additional absolute measurement
For any (k+1)-admissible forest F, let h(F) be the largest minimum direct measurement cost of its unanchored target-containing components (zero if there are none). Then
  Z_w <= A_w <= min(N_w, min_F [C(F)+h(F)]).
In particular, choosing a minimum-cost zero certificate F* yields
  A_w <= min(N_w,Z_w+h(F*)).

Proof of lower bound: any correct adaptive policy's all-identity path is a zero certificate. Upper bound: execute the forest and anchors. Each anchored component is determined; each unanchored target component has size at least k+1. Relative labels fix its configurations up to a single left shift. Count minimum possible nonidentity labels over the *whole* measured components, including intermediate non-target vertices, and the known labels on anchored components; isolated irrelevant vertices can be set to identity. This gives minimum global weight a. The disjoint support argument of R19–R20 implies any still-ambiguous unanchored target component has minimum weight >a/2. At most one exists. If ambiguous, one cheapest available anchor in that component determines the shift. Worst-case added cost is at most h(F). QED.

The optimum over F is a joint sensor/certificate design objective. The bound is additive in cost of one anchor, not one arbitrary dollar or percentage; if direct measurements are prohibitively costly, the savings may vanish.

## Missing direct channels
Suppose only vertices in R subset V admit direct measurement. All available relative and direct tests remain safe and resettable. Exact target recovery, even adaptively, is feasible iff each connected component C of the full available graph meeting T either meets R or has |C|>=2k+1.

Necessity: if C misses R and |C|<=2k, the constant-shift pair construction gives two permitted inputs indistinguishable by *all* available tests; no adaptive strategy separates them. Sufficiency: use spanning trees, and an anchor if available. This determines each target-containing anchored component exactly; large unanchored components have at most one shift consistent with the sparsity budget. The weighted forest characterization of Z_w and N_w remains valid with anchors restricted to R (infeasible minimum = infinity). The additive-one bound is not unconditional when an ambiguous component has no direct channel: extra edge measurements or other observations might be necessary. It remains valid for any forest whose unanchored target-containing components all contain an available anchor, or are larger than 2k (the latter cannot be ambiguous). Define h over the potentially ambiguous components only.

## Counterexample to overgeneralization
Two vertices with one relative channel and no direct channels, k=1, Q=Z2: the no-change vector is certified by an identity relative result, but the two single-change vectors cannot be distinguished. Thus a cheap zero certificate is not a sufficient guarantee of transfer under missing actuation/measurement access. Even a reliable sparsity prior cannot create a missing channel.

## Practical hypothesis
For Pulse, direct measurement cost could include technician access and calibration, while relative measurement could be cheaper via an already validated protocol or sensor. The mathematics is useful only after actual channel semantics, costs, and sparsity are justified. This extension is theoretical and has not been validated on devices. No novelty or deployment claim.
