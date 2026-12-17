# R42–R45 — Physical validation and release gates

Status: protocol and release criteria, not completed physical experiments or independent review.

## R42: physical experiment protocol
Three proposed families: replicated low-voltage environmental sensor boards, instrumented low-voltage fan rigs, and isolated low-voltage pump fixtures. These are candidate families, not acquired equipment or confirmed participants. Qualified supervision and authorization are required. No connection to mains, safety-critical equipment, unknown control interfaces or interlocks. Start read-only; any controlled intervention must have independently established limits and approved procedures.

Freeze the actual physical function vocabulary, target labels, allowed comparison channels, action family, reference selection, error model, feature pipeline and baselines on development hardware. Define independently verified physical ground truth. For each family, reserve entire devices and operating regimes for held-out testing. Include known permutations, natural drift, missing channels, correlated faults, prior violations and ambiguous signals. Report all exclusions and attempts. Count acquisition time and equipment/setup/calibration cost, not just abstract anchors. Compare against direct channel identification and appropriate conventional calibration transfer. The earlier 40-fold gas benchmark did not validate the assumptions; do not reuse it as independent confirmation.

Go/no-go criteria must be chosen before held-out testing. Proposed engineering gates: no observed incorrect issued mappings, report confidence intervals and dependence, substantial issuance at justified coverage, and lower actual total calibration cost under equal information access. Zero observed errors is not a hard safety guarantee. Set sample sizes from the tolerated risk and dependence structure. Do not claim safe actuation from semantic mapping accuracy. If the true frame falls outside the candidate model or the model cannot be justified, abstain.

## R43: external review packet
Ask independent experts in group synchronization, combinatorial decision trees and sensor calibration to examine:
1. Exact one/two-anchor theorem and its sparse-reference assumption, including unavailable anchors and noncommutative groups.
2. General fixed two-budget criterion and compressed adaptive-state sufficiency.
3. Whether a matching result predates these derivations.
4. Whether the empirical comparison actually supports physical model coverage and acquisition-cost savings.
5. Whether the weighted noisy two-category theorem genuinely extends known priced-query and liar-game results.

The earlier SODA 1992 unweighted result remains attributed. The new paper has no confirmed priority, independent reviewer or external endorsement. No reviewer has been contacted.

## R44: publication package
Separate R29B and R40 manuscripts. R40 v0.2 includes both negative real-data experiments and the exploratory partial result. Do not combine counts or omit failed model coverage. Author metadata, AI assistance disclosure, affiliation, license and venue remain to be confirmed. No submission yet.

## R45: physical interface boundary
The existing code produces finite-model-relative frame hypotheses, anchor requests, costs or abstention. It cannot certify the identity of an unknown physical actuator, command permissions, operating envelope, fail-safe behavior, or safe state transitions. Treat all outputs as read-only research evidence. An API write must remain unavailable until independent device binding, contract validation, permission checks, safety assessment and expiry/revalidation requirements are met. None of these physical guarantees is implied by singleton inference or by successful CI.

## Release decision
No fundamental breakthrough announcement. Conditional mathematical research results and negative benchmark results may be described accurately. Publication readiness requires correctness and priority review; claims of technology advantage require held-out physical evidence and measured costs. Do not mark the roadmap complete based on a green build.
