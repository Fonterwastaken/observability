# R24–R25 — Offline read-only reference interface

Source: src/noisy-support.mjs. No dependencies other than a recent Node.js with BigInt. Does not access hardware or generate commands. It implements model-relative support discovery in R22A using integer-scaled values and exact difference constraints. Because a system of difference constraints with integer constants is feasible over the reals iff feasible over the integers, the sign-pattern feasibility check is not restricted to an arbitrary amplitude alphabet. It enumerates up to k nonzero signs per block and uses negative-cycle detection. Complexity is exponential in block size; maxBlock defaults to 9 and is capped at 13. This is a correctness-first reference, not a scalable production solver.

Example (two possible single-change configurations; ambiguity resolved by one independent anchor):

```js
import {discoverSupport,readOnlyDescription} from "./src/noisy-support.mjs";
const args={
 k:1, delta:7,
 blocks:[{id:"pair",size:2,
          edges:[{u:0,v:1,value:8,error:1}],
          anchor:{v:0,error:1}}]
};
const first=discoverSupport(args); // needs_anchor
args.blocks[0].anchor.value=0; // independently measured, example only
const second=discoverSupport(args); // identifies vertex 1 as changed
console.log(readOnlyDescription(second)); // actions: []
```

All inputs are exact integer-scaled numbers or BigInts. Caller supplies a validated partition into disjoint physical component blocks, channel semantics and certified noise bounds, a trusted reference, justified sparsity prior, and unit conversion. The library validates internal tree and gap inequalities, not external correctness of those assumptions. Input shape errors fail with an exception; empty feasible model returns inconsistent. Consumers must abstain on either. Model mismatch may be silent. The result is not a W3C Thing Description, safety certificate, actuator binding or production API. No physical writes are implemented.

Future integration: store provenance, calibration expiry and a physical component identifier for each block; use authorization and independent contract validation for any write. W3C WoT Thing Description 1.1 is an interoperability target after an actual verified capability exists. License and package release are undecided.
