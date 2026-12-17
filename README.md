# Observability — Physical Capability Theory

Research program for automatic, evidence-backed discovery and transfer of physical device capabilities, including legacy infrastructure. Industry-neutral; Pulse is a potential implementation, not a mathematical assumption.

**Status: research foundations, not a validated breakthrough.** No deployment authorization or safety certification is implied. Real equipment requires authorized interfaces, known safety envelopes, qualified review and appropriate validation.

## Mathematical results
- [Foundations R1–R10](research/foundations.md)
- [R2B — mixed-belief cover theorem](research/R2B-safe-architecture.md)
- [R2C — polynomial feasibility oracle and lazy architecture optimization](research/R2C-architecture-optimizer.md)
- [R6B — robust safe discovery](research/R6B-robust-discovery.md)
- [R7B — exact locality under factorization](research/R7B-transfer-locality.md)
- [Prior art and novelty ledger](research/PRIOR_ART.md)
- [Roadmap and publication gates](research/ROADMAP.md)
- [Lean core](lean/PCT.lean): mixed-belief equivalence and core compiled in an exact-source snapshot ([run 49982141645](https://github.com/Fonterwastaken/observability/actions/runs/49982141645)); full exact-commit CI gate remains open.

## Reproduce finite checks
Requires Python 3 and Node.js; no third-party packages.
```sh
python3 tests/r1_certificate_check.py
node tests/check.mjs
node tests/architecture_dynamic_api.mjs
node tests/robust.mjs
node tests/locality.mjs
```
All listed check functions executed without assertion failures in the original research environment. GitHub Actions checkout has failed before Lean execution; separate checkout-independent source snapshot compiled successfully. See the ledger. A successful finite check is not a formal proof or hardware validation.

The central object is the set of contracts valid for every model still consistent with evidence. Research target: a genuinely new, tight experiment/information complexity result for safe capability discovery and transfer under restricted sensing and actuation. Baselines are not novelty claims. Every iteration must report proofs, counterexamples, executed checks, limitations and remaining gates.
