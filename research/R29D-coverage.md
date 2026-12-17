# R29D — Coverage wrapper for model-relative semantic grounding

Status: standard split-conformal construction combined with R29/R29B; no originality claim. No empirical calibration or physical safety validation has been performed.

A major unresolved physical issue is coverage of the candidate semantic hypotheses. A hard discrepancy budget chosen by intuition is not a guarantee. A nonempty version space can still omit reality. The following construction gives a conditional statistical alternative to an assumed hard coverage premise.

## Setup
Let D be the raw observations of a device and h its independently grounded true semantic model (or full sufficient local interpretation). Freeze a candidate construction and nonnegative discrepancy score before calibration. For each D it supplies local fibers F_i(D) and weights w_i(D,h_i). Define the true score
  s(D,h)=sum_i w_i(D,h_i) if every h_i belongs to its candidate fiber,
  s(D,h)=+infinity otherwise.
This explicitly counts missing true candidates as failures. Scores can be integer scaled for the current reference implementation. The training data used to choose the representation and score must be separated from calibration. Calibration labels require independent ground truth, not a model's own predictions.

Suppose N calibration device examples and one new device are exchangeable for this frozen score. For risk alpha in (0,1), set k=ceil((N+1)(1-alpha)), and K equal to the kth smallest calibration score with an additional +infinity sentinel. If K is infinite, abstain rather than pretending a finite candidate model covers reality.

## Finite-sample guarantee
Standard split-conformal rank argument: randomly break ties among the N+1 exchangeable scores; the new score's rank is uniform. If its rank <=k, its score does not exceed the kth calibration order statistic with the sentinel (including the case k=N+1). Hence P(s_new>K)<=alpha. With a finite K, s_new<=K implies true model membership in the budgeted version space of R29. If the true model is missing from any fiber its score is infinite, so it cannot silently count as covered by a finite threshold.

If the grounding observations obey the hard total corruption bound b and all other assumptions of R29B hold, a model-relative semantic output issued with finite K is correct on this coverage event. Therefore
  P(output issued AND semantic output wrong) <= alpha.
If instead a separately justified probability of violating the corruption bound is <=beta, and all other modeled premises hold, a union bound gives <=alpha+beta. No independence is needed for this union bound. This is a joint marginal risk bound across calibration and the new exchangeable device, not a bound conditional on issuing, not a per-device guarantee, not a guarantee conditional on a fixed calibration set, and not a safety certification for physical actuation. It does not cover failures of unmodeled contract/actuator/safety assumptions.

## Limits
A rank guarantee cannot fix an invalid exchangeability assumption, device family shift, correlated consecutive cycles treated as independent devices, or repeated tuning on the calibration labels. If many candidate sets miss ground truth the threshold may be infinite and the algorithm must abstain. A large finite budget can erase all sparsity savings. A low marginal error rate does not imply a low conditional error rate among issued outputs. New physical control actions need separate verified contracts and safety assessment, not a statistical label guarantee.

## Example software
src/semantic-grounding.mjs includes calibratedBudget, which uses integer rational risk parameters and exact order-statistic arithmetic, with explicit abstention on an infinite sentinel. It does not assess exchangeability or learn the score. tests/calibration_rank.mjs checks the rank bound on finite multisets including ties and infinite missing-candidate scores, not empirical physical data.

Prior art: Angelopoulos, Barber, Bates, Theoretical Foundations of Conformal Prediction, https://arxiv.org/abs/2411.11824 ; Gibbs, Cherian, Candès, Conformal prediction with conditional guarantees, https://academic.oup.com/jrsssb/article/87/4/1100/8058684. Split conformal and the union-bound wrapper are established techniques. The candidate exact minimax cost result remains R29B, not this calibration method.
