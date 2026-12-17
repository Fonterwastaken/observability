# External data audit — hydraulic reference sparsity

Source: Helwig, N., Pignanelli, E., Schütze, A. (2015), Condition monitoring of hydraulic systems, UCI Machine Learning Repository, https://doi.org/10.24432/C5CW21, CC BY 4.0. Dataset documentation: https://archive.ics.uci.edu/dataset/447/condition+monitoring+of+hydraulic+systems. An accessible mirror of profile.txt was read through GitHub: https://github.com/luishpinto/cm-hydraulic-data-set/blob/master/profile.txt, reported blob SHA-1 2e6d48cf40bf129168f9e5fca316279be8d00c47. No byte-for-byte comparison to the official archive was performed. Counts were computed from all 2,205 returned rows, not inferred from documentation. Python replication script is benchmarks/hydraulic_prior.py; the original calculation was executed in JavaScript.

Use the documented healthy reference for the four component labels [100,100,0,130] (cooler, valve, pump leakage, accumulator). Number of labels differing:

| Changed components | All cycles | Stable cycles (flag=0) |
|---:|---:|---:|
| 0 | 21 | 10 |
| 1 | 566 | 109 |
| 2 | 646 | 370 |
| 3 | 612 | 600 |
| 4 | 360 | 360 |

Total: 2205 cycles, 1449 stable. A budget k=1 relative to the healthy reference covers only 587/2205=26.62% of observed cycles, or 119/1449=8.21% of stable cycles. k=2 covers 1233/2205=55.92%. A hard worst-case k must be 4 on this data, which eliminates the sparse savings for four components.

Relative to the immediately preceding cycle, 2011 of 2204 adjacent transitions have zero changed labels and 193 have one; none have more. This reflects a controlled, ordered experimental design and serial correlation. It is not evidence that new real devices will have at most one changed mechanism. Using the previous true labels as free input would also be label leakage if evaluating a deployment where they are unavailable.

Conclusion: hard sparsity is not justified merely by the fact that equipment is legacy or from a known family. The reference selection and confidence/coverage premise are central. The profile contains experimental labels, not relative measurement semantics; no inference from raw sensor readings was performed. No hardware experiments or control claims are supported. Next: acquire authorized raw data and independent reference histories, pre-register held-out operating regimes, check a physical mapping to the relative channel model, and compare abstention and error rates. If no such mapping exists, do not claim R22A applies to this device family.
