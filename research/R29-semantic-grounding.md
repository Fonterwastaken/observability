# R29 — Semantic grounding: exact local calibration complexity

Status: self-reviewed theorems under explicit assumptions. Novelty NOT established. No universal raw-signal-to-API claim. The central result is an exact complexity theorem for a structured semantic uncertainty model, including adaptive adversarial errors.

## 1. Fundamental impossibility before semantic anchoring

A world includes its dynamics, raw sensor and command mappings, externally meaningful capability contracts, and safety predicates. Suppose two worlds have identical distributions of observations for every authorized experiment policy (including adaptive ones), but different answers to a requested semantic contract. No algorithm can always recover the contract in both worlds. For a randomized algorithm required to output one of two mutually exclusive answers, with equal transcript laws, its worst-case success probability is at most 1/2: the probabilities of the two answers under the common law sum to at most one. Abstaining does not turn a wrong or unknown answer into a verified capability. For m mutually exclusive answers sharing the same law, the bound is 1/m.

Example: interchange two physical functions behind identical raw command/observation symbols and transform the latent state and sensor interpretation accordingly. Every raw transcript can remain unchanged while the externally grounded meaning of an operation changes. Whether either function is safe is additional information, not something proved by observing equivalent raw behavior. An externally calibrated sensor, trusted documentation, or an authorized experiment with an independently interpreted effect can break this ambiguity. Merely adding more ungrounded data cannot.

This is an indistinguishability argument, not a novel no-free-lunch theorem. Related ambiguity is well known in system realization and causal representation learning. It rules out the unrestricted hypothesis that arbitrary legacy equipment can always be given a sound, complete physical API from arbitrary signals alone.

## 2. Model: budget-coupled semantic fibers

There are m independently modeled blocks. A block can include hidden physical parameters, an unknown sensor/actuator interpretation, and a contract validity label. Raw data and previously trusted knowledge give a finite nonempty local candidate set F_i. No assumption that the raw reading is a known relative difference is made here; instead, each F_i must be a justified overapproximation of the true possibilities. Each h in F_i has a nonnegative discrepancy weight w_i(h) relative to a trusted reference and a task label L_i(h) (e.g. the set of locally valid fixed contracts with specified physical meanings). We assume the exact global version space is
 V = { (h_1,...,h_m) in product_i F_i : sum_i w_i(h_i) <= K }.
One may use V as a conservative overapproximation of the actual worlds if coverage holds, but optimality then refers to V, not the smaller unknown actual class. More coupled priors need different analysis. Weights and labels are specified by the hypothesis class, not inferred as facts from classifier confidence.

The desired output is the ordered tuple of task labels, not complete hidden-model recovery. For each block an independently validated, safe, repeatable grounding query returns its entire true task label and no extra cross-block information. A more informative query returning the whole local hypothesis is also allowed for the noiseless lower bound if it has no cross-block effects; the noisy result below uses the label-returning query only. Query costs are positive. Every query is assumed admissible throughout; unsafe, nonrepeatable, partial or state-changing probes are outside this model. An unavailable anchor is not created by inference.

Define
 a_i = min_{h in F_i} w_i(h), A = sum_i a_i, B=K-A.
 If A>K, V is empty and the algorithm must abstain.
 For each label ell let c_i(ell)=min_{h in F_i:L_i(h)=ell} w_i(h).
 Define P_i={ell:c_i(ell)<=a_i+B}; I={i:|P_i|>1}; r=|I|.

## Theorem A — exact semantic projection and grounding cost
For A<=K the set of possible task labels on block i is exactly P_i. Therefore a local contract valid for every label in P_i is certified relative to V. For full tuple recovery, the exact worst-case additional noiseless cost is
 C* = sum_{i in I} cost_i,
assuming each ambiguous block has an available complete grounding query. If one does not, recovery by the stated local queries is impossible.

Proof. A local candidate h_i can extend to a global feasible tuple iff w_i(h_i)+sum_{j!=i}a_j<=K, since choosing minimum-weight candidates in all other blocks attains this bound. This proves the projection formula. Querying the ambiguous blocks is sufficient; unambiguous ones need no query. For necessity, choose a fixed tuple h^0 of local minima. For each i in I there exists a locally different label with weight <=a_i+B; replace only block i in h^0 to obtain feasible h^(i). Every local query outside i gives identical outcomes on h^0 and h^(i), even if it reports the whole local model. Thus any correct strategy must query i along the h^0 path. Summation gives the weighted lower bound, and if a query is missing the two worlds cannot be distinguished. QED.

The tuple assumption matters: a coupled goal (e.g. parity or a system-level invariant) may have a different cost. The theorem does not show that the candidate fibers or external grounding probes can always be constructed.

## Theorem B — a general separation principle for semantic transfer
For each block define d_i=min{w_i(h)+w_i(g):h,g in F_i, L_i(h)!=L_i(g)}, infinity if all labels agree. For i in I:
  2 a_i >= d_i - B.
Proof: choose a local minimum h and a feasible alternative g with a different label (possible because i is ambiguous). Then d_i<=w_i(h)+w_i(g)<=2a_i+B. QED.

Consequently, if every d_i>K, at most one block is ambiguous. Indeed d_i-B>A, so 2a_i>A for every ambiguous block, and two such weights cannot sum to <=A. For a uniform bound d_i>=d>B, the number of ambiguous blocks is at most floor(2A/(d-B)). The inequality with d_i is often sharper than the uniform version. In the previous relative-measurement models, different supports/labels imply a support sum at least the block size, so this recovers the strict-majority step without assuming a group or linear relative channel. Conversely if d_i=0, two semantically different reference-consistent possibilities may remain ambiguous even when K=0. Thus the original one-extra result cannot be extended to arbitrary unknown semantics without a genuine semantic-separation property.

The more general budgeted projection is not a discovery of arbitrary signal semantics. It is an exact way to allocate grounding information after the local hypothesis sets and semantic discrepancy weights are justified.

## Theorem C — exact robust minimax local grounding cost
In the same model, suppose r>=1, all ambiguous complete label queries are always safe and repeatable, have unit cost, and an adversary may arbitrarily corrupt at most b answers TOTAL. The true tuple is fixed. Algorithms must recover the full task-label tuple correctly for every world in V and every admissible corruption transcript (sure worst-case, not expected cost). Then
 adaptive optimum = (b+1)r+b,
 fixed schedule optimum = (2b+1)r.
If r=0 both costs are zero.

Upper bound (adaptive). Query each initially ambiguous block until some label appears b+1 times. That label must be the true one, since a false label appearing b+1 times would exceed the global corruption budget. Each block consumes b+1 correct answers plus its false answers; total false answers <=b. The bound holds even if some corruptions report the true label (count by actual mismatch). Ignore initially unambiguous blocks. Fixed schedule repeats each ambiguous label 2b+1 times.

Lower bound (adaptive). Let h^0 and h^(i) be the star of feasible worlds constructed in Theorem A, with distinct label at i only. On the fully truthful h^0 history a correct algorithm must ask each i in I at least b+1 times: otherwise h^(i) with all responses at i corrupted to the h^0 label is also compatible. For b=0 this already proves the claim. For b>=1, select the last block j to reach its (b+1)st query along that truthful history. Immediately before this query, all other ambiguous blocks have at least b+1 queries, and j has exactly b queries, all answered with its h^0 label. Follow this prefix and switch to an adversary on h^0 which returns the alternative h^(j) label on the next b queries of j, and answers truthfully everywhere else (including subsequent queries of j). Before j receives one further truthful answer, both h^0 and h^(j) remain compatible: at most b alternative answers are lies for h^0, and the original b truthful answers at j are lies for h^(j). Hence no correct algorithm can terminate before at least b+1 additional queries to j (if it never asks them, it fails termination). Its total cost is at least (b+1)(r-1)+2b+1=(b+1)r+b. The adversary uses at most b lies. Fixed-schedule lower bound: for each i, the signatures of h^0 and h^(i) differ only on i queries, so disjoint radius-b error balls require at least 2b+1 such queries. QED.

The unit-cost full binary cube special case and basic adversarial switching idea were already established by Dhagat, Gács and Winkler (SODA 1992, Theorems 2 and 4, https://www.cs.bu.edu/faculty/gacs/papers/liars.pdf). The star-relation formulation is the scope of the present derivation. This is a tight result even when the feasible label tuples are highly correlated by the global budget; it relies only on the feasible star plus complete local queries. It is not a claim about arbitrary group queries, partial calibration or unknown safety. The exact weighted robust minimax extension is proved in [R29B](R29B-weighted-grounding.md). It uses the truthful completion order and an adversarial pivot to establish optimality of descending-cost sequential grounding. Adaptive advantage over a fixed schedule for the unit-cost model is exactly b(r-1), for r>=1.

## 3. Sound output and model mismatch

For raw evidence D, an externally grounded operation is sound only if it is valid in every world in the version space containing the true world. A candidate with the same semantic label is not by itself a verified controller. Need a verified actuator binding, contract semantics, independent safety bounds, permissions and revalidation. Unknown worlds outside V can share every observed signal with an in-model world; no algorithm can universally detect model mismatch from those signals. An empty version space is a sufficient inconsistency alarm, never a proof that a nonempty space covers reality.

A probabilistic alternative: if an independently justified simultaneous coverage event P(true world in V(D))>=1-delta holds, a sound universal certificate issued on D has joint probability of being issued and wrong <=delta. This is not a conditional error bound among issued certificates; under selective issuance that probability may be larger. Marginal coverage for each separate sensor/model does not guarantee simultaneous coverage unless combined by a valid argument (e.g. union bound). Distribution shift and optional stopping require separate coverage assumptions. No actual coverage calibration is claimed here.

## 4. Prior art and open obligations
The explicit finite-group symmetry and sparse unknown-wiring model is developed in [R29C](R29C-semantic-symmetry.md).
Causal representation learning, minimal-cardinality diagnosis, active diagnosis, group actions, and Rényi–Ulam searching with lies are established. The exact projection and star argument are elementary given the product-plus-budget structure; the additive robust complexity is a specific restricted-query candidate, not an asserted new theorem. Compare exact coordinate-query liar games and active diagnosis before any priority claim. Sources:
- Varici et al., General Identifiability and Achievability for Causal Representation Learning (AISTATS 2024), https://proceedings.mlr.press/v238/varici24a.html.
- von Kügelgen et al., Nonparametric Identifiability of Causal Representations from Unknown Interventions (NeurIPS 2023), https://arxiv.org/abs/2306.00542.
- Li, Kaba, Ravanbakhsh, On the Identifiability of Causal Abstractions (AISTATS 2025), https://proceedings.mlr.press/v258/li25g.html.
- Reiter-style minimal cardinality diagnosis, https://pmc.ncbi.nlm.nih.gov/articles/PMC8146232/.
- FRACTAL: Efficient Fault Isolation Using Active Testing, https://ijcai.org/proceedings/2009/134.
- Minimum number of queries for an adaptive liar search game with small sets, https://www.sciencedirect.com/science/article/pii/S1572528613000303.
The general unknown-semantic problem has a negative answer without grounding assumptions. Positive results are conditional on the explicit semantic fibers, discrepancy budget and probes. The main open application question is how to obtain these objects from physical devices with verifiable coverage at a useful cost. No hardware experiments or independent reviews performed.
