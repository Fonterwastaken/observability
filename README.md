# Observability — Physical Capability Theory

Research program for automatic, evidence-backed discovery and transfer of physical device capabilities, including legacy infrastructure. Industry-neutral; Pulse is a potential implementation, not a mathematical assumption.

**Status: research foundations, not a validated breakthrough.** No deployment authorization or safety certification is implied by any result. Real equipment requires authorized interfaces, known safety envelopes, qualified review and appropriate validation.

- [Mathematical development R1–R10](research/foundations.md)
- [Reproducible finite-model checks](tests/check.mjs)
- [Roadmap and publication gates](research/ROADMAP.md)
- [Prior art and novelty ledger](research/PRIOR_ART.md)
- [Lean core](lean/PCT.lean) (compilation status tracked separately)

Run the finite-model checks with Node.js: `node tests/check.mjs`.

The central object is the set of contracts valid for every model still consistent with evidence. The research target is a genuinely new, tight information/experiment complexity result for safe capability discovery and transfer under realistic restricted sensing and actuation. Baseline results are not claims of novelty. Every future iteration must report proofs, counterexamples, executed checks, limitations and the remaining gates.
