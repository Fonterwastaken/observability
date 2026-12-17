# R22A — Bounded-noise relative sensing: one-extra-anchor support theorem

Status: self-reviewed proof, restricted static real-valued model; novelty not cleared. This theorem concerns detection of changed coordinates, not arbitrary numerical parameter estimation, identification of device semantics, or authorization of physical control.

## Model
A trusted reference induces real residuals x_v, each either zero or |x_v| >= Delta > 0. At most k coordinates differ from zero. The measurement graph and absolute/relative channel semantics are independently validated. A relative measurement on oriented edge uv reports r_e=x_v-x_u+eta_e with |eta_e|<=epsilon_e; an absolute measurement reports r_v=x_v+eta_v with |eta_v|<=alpha_v. Errors are arbitrary within the stated bounds, not assumed independent or random. Only static, non-state-changing measurements are considered. The task is recovery of the support on target T (not the amplitudes). A nonzero residual may have either sign.

Choose disjoint connected blocks C contained in T of size >=k+1, each with a measured spanning tree, and measure remaining target coordinates directly. For a block, define weighted tree distance d_C(u,v)=sum of epsilon_e along its path, diameter D_C=max d_C(u,v), and radius at proposed anchor a, R_C(a)=max_v d_C(a,v). Require strict margins:
- Delta > 2 D_C for every block;
- every block has an available anchor a with Delta > 2(alpha_a+R_C(a));
- every uncovered target v has Delta > 2 alpha_v.
The second condition implies the first when D_C<=2R_C(a) only if a stronger margin holds; retain both explicitly.

## Lemma: separated support patterns have disjoint zero locations
If x,y are compatible with the same block observations, put d_v=x_v-y_v. On each edge |d_v-d_u|<=2 epsilon_e by subtracting the two error intervals. Along a tree path |d_v-d_w|<=2 d_C(v,w). If their support patterns differ at some v, one is zero there and the other has magnitude >=Delta, so |d_v|>=Delta. If they shared a zero at w, d_w=0, contradicting Delta>2D_C. Hence no vertex can be zero in both, and |supp(x)|+|supp(y)|>=|C|. The conclusion is about different supports; compatible amplitudes with identical support may be arbitrarily numerous.

## Theorem: one extra noisy anchor is sufficient
Under these assumptions there is a sound exact support recovery procedure using the chosen spanning-tree and uncovered-vertex measurements plus at most one absolute measurement. It uses no stochastic assumption. If the true residual vector is not in the model class, the guarantee is void; an empty feasible set must cause abstention.

Proof: independent block constraints plus the global support budget factor before imposing that budget. For every block choose a feasible minimum-support representative and write its support size a_C. The uncovered coordinates have uniquely determined support by their margin. Write a for the sum of all these minima and the uncovered support count. If a>k or a local feasible set is empty, the modeled observations are inconsistent. Otherwise the minimum support is attained (only finitely many possible integer support sizes) and the true vector is among feasible assignments under the premises. If a block admits another support pattern in a global feasible assignment, its weight b_C satisfies a-a_C+b_C<=k. The lemma gives a_C+b_C>=|C|>=k+1. Therefore 2a_C>=a+1. Two distinct blocks cannot satisfy this because their weights sum to <=a. Thus all but at most one block have unique feasible support. Measure the selected anchor of the remaining block if necessary. Any two compatible assignments now satisfy |d_anchor|<=2 alpha_a and consequently |d_v|<=2(alpha_a+R_C(a))<Delta for every v in C. Different support at any v would require |d_v|>=Delta. Thus its support is unique as well. If the new feasible set is empty, abstain. QED.

With unit costs, the number of measurements is at most |T|-b+1 where b is the count of chosen disjoint blocks (and |T|-b on the noiseless all-zero history if it remains compatible only with zero supports). This is an upper bound for a validated block architecture, not a new optimum characterization for arbitrary noise. Weighted costs follow by adding the most expensive chosen anchor cost. The ideal exact group theorem is not needed to establish this proof.

## What the margin buys and what it cannot buy
- For uniform relative error epsilon and tree hop diameter d, Delta>2 epsilon d is required. Long measurement chains can erase the advantage even if graph connectivity is high.
- For a path block of size k+1, d=k; a small threshold relative to accumulated error invalidates the certificate. Short-diameter blocks can be preferable even if they have the same packing count.
- Absolute anchor error and radius jointly bound distinguishability. An anchor far from the ambiguous component is not an automatic substitute.
- Strict inequalities matter. Single edge with Delta=2 epsilon can admit x=(Delta,0), y=(0,0) under a common report. For an absolute channel with Delta=2 alpha, both zero and Delta can give the same reading. The model cannot certify arbitrarily small changes.
- A sparsity prior is a substantive assumption: with two equal nonzero residuals and k=1, an identity relative reading is indistinguishable from the true all-zero reading, and a model-relative certificate can be wrong without detectable inconsistency. More measurements or independently validated coverage is necessary. A classifier's confidence cannot establish this prior.

## Implementability
For finite calibrated residual alphabets, exact local feasibility can be enumerated or solved as a finite constraint problem. For real residuals, support enumeration plus linear feasibility with sign choices yields an exact theoretical decision procedure (exponential in general). Practical solvers need independently verified interval bounds. No claim that arbitrary raw electrical/acoustic/vibration signals yield additive relative channels.

## Nearest prior art
Set-membership fault diagnosis and identifiability of bounded-uncertainty nonlinear systems precede this work (https://www.sciencedirect.com/science/article/pii/S1367578813000114). Pairwise graph synchronization and graph-cut recovery also precede it. The candidate contribution is the sparse-budget majority argument combined with a path-error margin yielding at most one extra absolute measurement for support recovery. No complete novelty clearance or physical validation has been performed.
