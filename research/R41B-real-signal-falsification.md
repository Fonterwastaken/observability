# R41B — Real-data falsification of simple signature transfer

## Data and reproducibility
Fonollosa, J. (2016), Twin gas sensor arrays, UCI, DOI 10.24432/C5MW3K, five replicated eight-channel MOX boards, 640 experimental recordings, four gases and ten concentration levels. The original paper is Fonollosa et al., Sensors and Actuators B: Chemical 236 (2016), 1044–1053, DOI 10.1016/j.snb.2016.05.089. The UCI page contains both a CC BY 4.0 statement and a research-only notice; use here is research-only pending clarification. No raw data redistributed. Official archive SHA-256 e8801de3a98d3db2b48fccf0be4d681879a1441f5732ac6fbee1c48a05b49167 in both CI runs.

## Experiment 1: held-out gas, initial descriptor
The script benchmarks/twin_gas_mapping.py aggregates repetitions per board/gas/concentration. It uses log late/early median resistance ratios per channel, leaves one gas out, sets a pair-specific maximum true-match discrepancy using the other three gases, and enumerates all 8! permutations on the held-out gas. Known channel identity is used for training threshold and evaluation; therefore this is not unsupervised calibration. Fixed alignment identity is a perfect trivial baseline because boards share their documented channel ordering. Forty folds (ten board pairs times four gases) are correlated, not independent samples.

Verified workflow run 50124254848, job 154554261795, source commit 5c23157209b1c564e26b52f775f3c6571981671b387556c36d7a55142dd1314c. Full result: benchmarks/results/twin_gas_mapping_run50124254848.json.

- 638 valid recordings, 2 skipped by descriptor validity checks; 200 board/gas/concentration conditions.
- True permutation in candidate set: 30/40. Missing in 10/40 (including nonempty but incorrect candidate sets).
- Unique correct full mappings: 0/40; unique wrong: 0/40; abstentions: 40/40.
- Unique correct bottleneck-nearest mapping: 0/40.

Interpretation: a threshold fitted from other gases is not a hard physical error bound. Coverage failed, and no full mapping was certified.

## Experiment 2: exploratory correction, same data
The source experiment uses clean air during 0–50 seconds, gas exposure during 50–150 seconds, and recovery during 150–600 seconds (paper §2, page 9, Fig. 2 page 14, preprint https://diposit.ub.edu/server/api/core/bitstreams/848addff-da93-447e-b1f3-3e609143ccf7/content). The initial feature used the recovery endpoint rather than exposure. A post-hoc protocol-based correction compares median resistance over 110–150 s to baseline 10–45 s, keeping the same train/test gas split and matching procedure. We additionally project each candidate permutation set onto each channel to measure partial singleton predictions. This is exploratory because it follows inspection of the first test on the same dataset.

Verified workflow run 50124847437, job 154556341170, source commit 86ddacf5f3ec55f77c348b85c91f16f53606b5e646843577dcb3f8cda05736f5. Full result: benchmarks/results/twin_gas_exposure_run50124847437.json.

- 639 valid recordings, 1 skipped; 200 conditions.
- True permutation covered: 30/40. Full correct or wrong unique mappings: 0/40 each; abstentions: 40/40.
- Partial singleton predictions: 13/320, all 13 correct on these folds. This is empirical 4.0625% coverage of channel-level tasks, not a statistical guarantee; the original true-permutation coverage still failed on ten folds.
- Unique correct bottleneck-nearest mapping: 0/40.

## Decision
These data do NOT validate the finite-group common-template assumption with reliable bounded errors. The mathematical guarantee remains conditional. Physical device similarity is insufficient to establish the required premise. Even perfect full mapping would not establish safe control or sparse fleet coverage. Do not select a post-hoc winning feature and report it as independent validation.

## Next preregistered tests
Freeze feature/action/error family on separate development devices. Compare exact known channel identities, direct acquisition, distance matching, and established calibration-transfer methods (e.g. direct standardization for concentration prediction, noting this is a different target from channel identification). Test on new hardware or independent data not used to select descriptors; hold out entire boards and operating regimes. Measure coverage of the true map, full/partial correct and incorrect issuance, abstention, acquisition time and actual calibration cost. Include unknown permutations, perturbations, missing channels, correlated faults, violated common-reference budgets, and independent physical ground truth. Treat inferred labels as read-only until separate contract and safety validation. No arbitrary hard bounds inferred from finite sample maxima.
