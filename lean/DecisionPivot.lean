import Std

/- A binary star restriction of the multi-label decision problem.
   Center reports are false and each neighbor changes exactly one
   coordinate to true. A general policy can be restricted to these
   responses. Correctness is required at every feasible leaf. -/
namespace PCT.Decision

inductive Tree (I : Type) where
  | leaf (answer : Option I)
  | ask (q : I) (no yes : Tree I)

structure Counts (I : Type) where
  zeros : I → Nat
  ones : I → Nat
  errors : Nat

def inc {I : Type} [DecidableEq I] (f : I → Nat) (q : I) : I → Nat :=
  fun j => f j + if j = q then 1 else 0

def advance {I : Type} [DecidableEq I] (s : Counts I) (q : I) :
    Bool → Counts I
  | false => {s with zeros := inc s.zeros q}
  | true => {s with ones := inc s.ones q, errors := s.errors+1}

def LeafCorrect {I : Type} (b : Nat) (s : Counts I) (a : Option I) : Prop :=
  (s.errors ≤ b → a = none) ∧
  ∀ j, s.errors-s.ones j+s.zeros j ≤ b → a = some j

def Correct {I : Type} [DecidableEq I] (b : Nat) :
    Tree I → Counts I → Prop
  | .leaf a, s => LeafCorrect b s a
  | .ask q no yes, s =>
      Correct b no (advance s q false) ∧ Correct b yes (advance s q true)

-- From the actual truthful pivot prefix, answer the next b pivot
-- queries with the alternative label, then answer truthfully.
def pivotRun {I : Type} [DecidableEq I] (i : I) (b : Nat) :
    Tree I → Counts I → Counts I × Option I
  | .leaf a, s => (s,a)
  | .ask q no yes, s =>
      if q=i ∧ s.errors<b then pivotRun i b yes (advance s q true)
      else pivotRun i b no (advance s q false)

structure PivotInvariant {I : Type} (i : I) (b : Nat) (s : Counts I) : Prop where
  bounded : s.errors ≤ b
  concentrated : s.ones i = s.errors
  elsewhere : ∀ j, j ≠ i → s.ones j = 0
  pivotZeros : b ≤ s.zeros i
  spentBeforeExtra : b < s.zeros i → s.errors = b

theorem pivot_true {I : Type} [DecidableEq I] {i : I} {b : Nat} {s : Counts I}
    (h : PivotInvariant i b s) (hroom : s.errors<b) :
    PivotInvariant i b (advance s i true) := by
  refine ⟨?_, ?_, ?_, ?_, ?_⟩
  · simp [advance]; omega
  · simp [advance, inc, h.concentrated]
  · intro j hj
    simp [advance, inc, hj, h.elsewhere j hj]
  · exact h.pivotZeros
  · intro hz
    have hh := h.spentBeforeExtra hz
    omega

theorem pivot_false {I : Type} [DecidableEq I] {i q : I} {b : Nat} {s : Counts I}
    (h : PivotInvariant i b s) (hno : ¬ (q=i ∧ s.errors<b)) :
    PivotInvariant i b (advance s q false) := by
  refine ⟨h.bounded,h.concentrated,h.elsewhere,?_,?_⟩
  · have hh := h.pivotZeros
    simp only [advance, inc]
    omega
  · intro hz
    by_cases hq : q=i
    · have hnot : ¬ s.errors < b := fun he => hno ⟨hq,he⟩
      change s.errors=b
      have hh := h.bounded
      omega
    · have hiq : i ≠ q := Ne.symm hq
      simp [advance, inc, hiq] at hz
      exact h.spentBeforeExtra hz

theorem pivot_run_valid {I : Type} [DecidableEq I] (i : I) (b : Nat)
    (t : Tree I) (s : Counts I) (hc : Correct b t s) :
    LeafCorrect b (pivotRun i b t s).1 (pivotRun i b t s).2 := by
  induction t generalizing s with
  | leaf a => exact hc
  | ask q no yes ihNo ihYes =>
    change Correct b no (advance s q false) ∧ Correct b yes (advance s q true) at hc
    by_cases h : q=i ∧ s.errors<b
    · simpa [pivotRun,h] using ihYes (advance s q true) hc.2
    · simpa [pivotRun,h] using ihNo (advance s q false) hc.1

theorem pivot_run_invariant {I : Type} [DecidableEq I] (i : I) (b : Nat)
    (t : Tree I) (s : Counts I) (h : PivotInvariant i b s) :
    PivotInvariant i b (pivotRun i b t s).1 := by
  induction t generalizing s with
  | leaf a => exact h
  | ask q no yes ihNo ihYes =>
    by_cases hq : q=i ∧ s.errors<b
    · have hp := pivot_true h hq.2
      have hh := ihYes (advance s i true) hp
      simpa [pivotRun,hq,hq.1] using hh
    · have hp := pivot_false h hq
      simpa [pivotRun,hq] using ihNo (advance s q false) hp

theorem advance_zeros_mono {I : Type} [DecidableEq I]
    (s : Counts I) (q j : I) (a : Bool) :
    s.zeros j ≤ (advance s q a).zeros j := by
  cases a <;> simp only [advance,inc] <;> omega

theorem pivot_run_zeros_mono {I : Type} [DecidableEq I]
    (i j : I) (b : Nat) (t : Tree I) (s : Counts I) :
    s.zeros j ≤ (pivotRun i b t s).1.zeros j := by
  induction t generalizing s with
  | leaf a => exact Nat.le_refl _
  | ask q no yes ihNo ihYes =>
    by_cases h : q=i ∧ s.errors<b
    · have hh := Nat.le_trans (advance_zeros_mono s q j true) (ihYes (advance s q true))
      simpa [pivotRun,h] using hh
    · have hh := Nat.le_trans (advance_zeros_mono s q j false) (ihNo (advance s q false))
      simpa [pivotRun,h] using hh

-- A concrete adversarial run from ANY correct subtree at a truthful
-- pivot prefix must finish with 2b+1 pivot queries, every other
-- coordinate queried, and no loss of previous truthful queries.
theorem adversarial_pivot_path {I : Type} [DecidableEq I]
    (i : I) (b : Nat) (t : Tree I) (s : Counts I)
    (hc : Correct b t s) (he : s.errors=0)
    (ho : ∀ j, s.ones j=0) (hz : s.zeros i=b) :
    let f := (pivotRun i b t s).1
    f.errors=b ∧ 2*b+1 ≤ f.zeros i+f.ones i ∧
      (∀ j, j≠i → 1 ≤ f.zeros j) ∧
      (∀ j, s.zeros j ≤ f.zeros j) := by
  let f := (pivotRun i b t s).1
  have inv : PivotInvariant i b s := by
    refine ⟨by omega, by rw [he,ho], (fun j _ => ho j), by omega, ?_⟩
    intro h
    omega
  have hI := pivot_run_invariant i b t s inv
  have hC := pivot_run_valid i b t s hc
  have hnone := hC.1 hI.bounded
  have hbad : ∀ j, b < f.errors-f.ones j+f.zeros j := by
    intro j
    by_cases h : f.errors-f.ones j+f.zeros j ≤ b
    · have hsome := hC.2 j h
      rw [hnone] at hsome
      cases hsome
    · omega
  have hzi : b < f.zeros i := by
    have hh := hbad i
    have hcon : f.ones i=f.errors := hI.concentrated
    rw [hcon, Nat.sub_self, Nat.zero_add] at hh
    exact hh
  have hspent : f.errors=b := hI.spentBeforeExtra hzi
  have hon : f.ones i=f.errors := hI.concentrated
  change f.errors=b ∧ 2*b+1 ≤ f.zeros i+f.ones i ∧ (∀ j, j≠i → 1 ≤ f.zeros j) ∧ (∀ j, s.zeros j ≤ f.zeros j)
  refine ⟨hspent, by omega, ?_, ?_⟩
  · intro j hj
    have hh := hbad j
    have hj0 := hI.elsewhere j hj
    rw [hj0, Nat.sub_zero,hspent] at hh
    exact Nat.succ_le_of_lt (by omega : 0 < f.zeros j)
  · intro j
    exact pivot_run_zeros_mono i j b t s

#print axioms adversarial_pivot_path


def truthfulRun {I : Type} [DecidableEq I] :
    Tree I → Counts I → Counts I × Option I
  | .leaf a, s => (s,a)
  | .ask q no _, s => truthfulRun no (advance s q false)

theorem truthful_valid {I : Type} [DecidableEq I] (b : Nat)
    (t : Tree I) (s : Counts I) (hc : Correct b t s) :
    LeafCorrect b (truthfulRun t s).1 (truthfulRun t s).2 := by
  induction t generalizing s with
  | leaf a => exact hc
  | ask q no yes ihNo ihYes =>
    exact ihNo (advance s q false) hc.1

theorem truthful_preserves {I : Type} [DecidableEq I]
    (t : Tree I) (s : Counts I) :
    (truthfulRun t s).1.errors=s.errors ∧
    (∀ j, (truthfulRun t s).1.ones j=s.ones j) := by
  induction t generalizing s with
  | leaf a => exact ⟨rfl,fun _ => rfl⟩
  | ask q no yes ihNo ihYes =>
    exact ihNo (advance s q false)

theorem truthful_requires_queries {I : Type} [DecidableEq I] (b : Nat)
    (t : Tree I) (s : Counts I) (hc : Correct b t s)
    (he : s.errors=0) (ho : ∀ j,s.ones j=0) (i : I) :
    b < (truthfulRun t s).1.zeros i := by
  have hp := truthful_preserves t s
  have hC := truthful_valid b t s hc
  have hE := hp.1.trans he
  have hO := (hp.2 i).trans (ho i)
  have hnone := hC.1 (by omega)
  by_cases h : (truthfulRun t s).1.zeros i ≤ b
  · have hh : (truthfulRun t s).1.errors-(truthfulRun t s).1.ones i+
          (truthfulRun t s).1.zeros i ≤ b := by rw [hE,hO]; omega
    have hs := hC.2 i hh
    rw [hnone] at hs
    cases hs
  · omega

inductive TruthReach {I : Type} [DecidableEq I] :
    Tree I → Counts I → Tree I → Counts I → Prop where
  | refl (t : Tree I) (s : Counts I) : TruthReach t s t s
  | step {q : I} {no yes u : Tree I} {s v : Counts I}
      (rest : TruthReach no (advance s q false) u v) :
      TruthReach (.ask q no yes) s u v

theorem reach_correct {I : Type} [DecidableEq I] {t u : Tree I} {s v : Counts I}
    (b : Nat) (p : TruthReach t s u v) (hc : Correct b t s) :
    Correct b u v := by
  induction p with
  | refl => exact hc
  | step rest ih => exact ih hc.1

theorem reach_preserves {I : Type} [DecidableEq I] {t u : Tree I} {s v : Counts I}
    (p : TruthReach t s u v) :
    v.errors=s.errors ∧ (∀ j, v.ones j=s.ones j) := by
  induction p with
  | refl => exact ⟨rfl,fun _ => rfl⟩
  | step rest ih => exact ih

theorem truthful_pivot_prefix {I : Type} [DecidableEq I] (i : I) (b : Nat)
    (t : Tree I) (s : Counts I)
    (hstart : s.zeros i ≤ b)
    (hend : b < (truthfulRun t s).1.zeros i) :
    ∃ (no yes : Tree I) (v : Counts I),
      TruthReach t s (.ask i no yes) v ∧ v.zeros i=b := by
  induction t generalizing s with
  | leaf a =>
    change b < s.zeros i at hend
    omega
  | ask q no yes ihNo ihYes =>
    by_cases h : q=i ∧ s.zeros i=b
    · obtain ⟨rfl,hz⟩ := h
      exact ⟨no,yes,s,TruthReach.refl _ _,hz⟩
    · have hnext : (advance s q false).zeros i ≤ b := by
        by_cases hq : q=i
        · have hz : s.zeros i ≠ b := fun he => h ⟨hq,he⟩
          simp [advance,inc,hq]
          omega
        · have hh : i≠q := Ne.symm hq
          simpa [advance,inc,hh] using hstart
      have hlast : b < (truthfulRun no (advance s q false)).1.zeros i := hend
      obtain ⟨a,c,v,hr,hz⟩ := ihNo (advance s q false) hnext hlast
      exact ⟨a,c,v,TruthReach.step hr,hz⟩

-- The pivot prefix is obtained from the actual correct decision tree,
-- not supplied as an assumed numerical cost inequality.
theorem root_pivot_exists {I : Type} [DecidableEq I] (i : I) (b : Nat)
    (t : Tree I) (s : Counts I) (hc : Correct b t s)
    (he : s.errors=0) (ho : ∀ j,s.ones j=0) (hz : s.zeros i=0) :
    ∃ (no yes : Tree I) (v : Counts I),
      TruthReach t s (.ask i no yes) v ∧ v.zeros i=b ∧
      let f := (pivotRun i b (.ask i no yes) v).1
      f.errors=b ∧ 2*b+1 ≤ f.zeros i+f.ones i ∧
        (∀ j, j≠i → 1 ≤ f.zeros j) ∧
        (∀ j,v.zeros j ≤ f.zeros j) := by
  have hlast := truthful_requires_queries b t s hc he ho i
  obtain ⟨no,yes,v,hr,hvz⟩ := truthful_pivot_prefix i b t s (by omega) hlast
  have hpres := reach_preserves hr
  have hvC := reach_correct b hr hc
  have hvE := hpres.1.trans he
  have hvO : ∀ j,v.ones j=0 := fun j => (hpres.2 j).trans (ho j)
  exact ⟨no,yes,v,hr,hvz,adversarial_pivot_path i b _ v hvC hvE hvO hvz⟩

#print axioms root_pivot_exists


def Completed {I : Type} (b : Nat) (s : Counts I) (xs : List I) : Prop :=
  ∀ j, j ∈ xs → b < s.zeros j

-- On a truthful path, find the last coordinate of any designated subset
-- to reach the certification threshold. This avoids assuming a completion order.
theorem last_threshold_prefix {I : Type} [DecidableEq I] (xs : List I) (b : Nat)
    (t : Tree I) (s : Counts I)
    (hstart : ¬ Completed b s xs)
    (hend : Completed b (truthfulRun t s).1 xs) :
    ∃ (q : I) (no yes : Tree I) (v : Counts I),
      q ∈ xs ∧ TruthReach t s (.ask q no yes) v ∧ v.zeros q=b ∧
        (∀ j, j ∈ xs → j≠q → b < v.zeros j) := by
  classical
  induction t generalizing s with
  | leaf a => exact False.elim (hstart hend)
  | ask q no yes ihNo ihYes =>
    by_cases hnext : Completed b (advance s q false) xs
    · have hex : ∃ j, j∈xs ∧ s.zeros j ≤ b := by
        apply Classical.byContradiction
        intro hn
        apply hstart
        intro j hj
        by_cases h : s.zeros j ≤ b
        · exact False.elim (hn ⟨j,hj,h⟩)
        · omega
      obtain ⟨j,hj,hz⟩ := hex
      have hEq : j=q := by
        by_cases he : j=q
        · exact he
        · have hh := hnext j hj
          simp [advance,inc,he] at hh
          omega
      subst j
      have hh := hnext q hj
      simp [advance,inc] at hh
      refine ⟨q,no,yes,s,hj,TruthReach.refl _ _,by omega,?_⟩
      intro j hj hne
      have h := hnext j hj
      simpa [advance,inc,hne] using h
    · have hlast : Completed b (truthfulRun no (advance s q false)).1 xs := hend
      obtain ⟨p,a,c,v,hp,hr,hz,hh⟩ := ihNo (advance s q false) hnext hlast
      exact ⟨p,a,c,v,hp,TruthReach.step hr,hz,hh⟩

-- A cost bound on all admissible center paths. In the zero initial state
-- the errors count exactly the false reports on the center.
def CenterBound {I : Type} [DecidableEq I] (b : Nat)
    (cost : Counts I → Nat) (limit : Nat) : Tree I → Counts I → Prop
  | .leaf _, s => s.errors ≤ b → cost s ≤ limit
  | .ask q no yes, s =>
      CenterBound b cost limit no (advance s q false) ∧
      CenterBound b cost limit yes (advance s q true)

theorem reach_bound {I : Type} [DecidableEq I] {t u : Tree I} {s v : Counts I}
    (b : Nat) (cost : Counts I → Nat) (limit : Nat)
    (p : TruthReach t s u v) (hc : CenterBound b cost limit t s) :
    CenterBound b cost limit u v := by
  induction p with
  | refl => exact hc
  | step rest ih => exact ih hc.1

theorem pivot_run_bound {I : Type} [DecidableEq I] (i : I) (b : Nat)
    (cost : Counts I → Nat) (limit : Nat) (t : Tree I) (s : Counts I)
    (hc : CenterBound b cost limit t s) :
    (pivotRun i b t s).1.errors ≤ b → cost (pivotRun i b t s).1 ≤ limit := by
  induction t generalizing s with
  | leaf a => exact hc
  | ask q no yes ihNo ihYes =>
    by_cases h : q=i ∧ s.errors<b
    · simpa [pivotRun,h] using ihYes (advance s q true) hc.2
    · simpa [pivotRun,h] using ihNo (advance s q false) hc.1

-- The cost bound is now applied to an actual adversarial execution
-- of the decision tree, not to an assumed list of pivot inequalities.
theorem subset_pivot_counts {I : Type} [DecidableEq I] (xs : List I) (b : Nat)
    (t : Tree I) (s : Counts I) (cost : Counts I → Nat) (limit : Nat)
    (hc : Correct b t s) (hbound : CenterBound b cost limit t s)
    (he : s.errors=0) (ho : ∀ j,s.ones j=0) (hz : ∀ j,s.zeros j=0)
    (hne : ∃ j,j∈xs) :
    ∃ q, q∈xs ∧ ∃ f : Counts I, cost f ≤ limit ∧
      2*b+1 ≤ f.zeros q+f.ones q ∧
      (∀ j,j∈xs → j≠q → b+1 ≤ f.zeros j) ∧
      (∀ j,j≠q → 1 ≤ f.zeros j) := by
  have hstart : ¬ Completed b s xs := by
    intro h
    obtain ⟨j,hj⟩ := hne
    have hh := h j hj
    rw [hz] at hh
    omega
  have hend : Completed b (truthfulRun t s).1 xs :=
    fun j _ => truthful_requires_queries b t s hc he ho j
  obtain ⟨q,no,yes,v,hq,hr,hvz,hprior⟩ :=
    last_threshold_prefix xs b t s hstart hend
  have hp := reach_preserves hr
  have hvC := reach_correct b hr hc
  have hvE := hp.1.trans he
  have hvO : ∀ j,v.ones j=0 := fun j => (hp.2 j).trans (ho j)
  have hvB := reach_bound b cost limit hr hbound
  let f := (pivotRun q b (.ask q no yes) v).1
  have hF := adversarial_pivot_path q b (.ask q no yes) v hvC hvE hvO hvz
  have hfE : f.errors=b := hF.1
  have hfB : cost f ≤ limit := pivot_run_bound q b cost limit _ v hvB (by omega)
  refine ⟨q,hq,f,hfB,hF.2.1,?_,hF.2.2.1⟩
  intro j hj hne
  have hh := hprior j hj hne
  have hm : v.zeros j ≤ f.zeros j := hF.2.2.2 j
  omega

#print axioms subset_pivot_counts


def sumCost {I : Type} (price : I → Nat) (xs : List I) : Nat :=
  (xs.map price).sum

def paid {I : Type} (price : I → Nat) (xs : List I) (s : Counts I) : Nat :=
  (xs.map (fun j => (s.zeros j+s.ones j)*price j)).sum

theorem sum_append_nat (xs ys : List Nat) :
    (xs++ys).sum=xs.sum+ys.sum := by
  induction xs with
  | nil => simp
  | cons x xs ih => simp [List.sum_cons,ih,Nat.add_assoc]

theorem sumCost_append {I : Type} (price : I → Nat) (xs ys : List I) :
    sumCost price (xs++ys)=sumCost price xs+sumCost price ys := by
  simp [sumCost,List.map_append,sum_append_nat]

theorem paid_append {I : Type} (price : I → Nat) (xs ys : List I) (s : Counts I) :
    paid price (xs++ys) s=paid price xs s+paid price ys s := by
  simp [paid,List.map_append,sum_append_nat]

theorem paid_scaled {I : Type} (price : I → Nat) (xs : List I) (s : Counts I) (n : Nat)
    (h : ∀ j,j∈xs → n≤s.zeros j+s.ones j) :
    n*sumCost price xs ≤ paid price xs s := by
  induction xs with
  | nil => simp [sumCost,paid]
  | cons j xs ih =>
    have hh := Nat.mul_le_mul_right (price j) (h j List.mem_cons_self)
    have ht := ih (fun k hk => h k (List.mem_cons_of_mem _ hk))
    simp only [sumCost,paid,List.map_cons,List.sum_cons,Nat.mul_add]
    change n*(xs.map price).sum ≤
      (xs.map (fun j => (s.zeros j+s.ones j)*price j)).sum at ht
    omega

theorem paid_extra {I : Type} [DecidableEq I] (price : I → Nat)
    (xs : List I) (s : Counts I) (q : I) (n extra : Nat)
    (hq : q∈xs) (hbig : n+extra≤s.zeros q+s.ones q)
    (h : ∀ j,j∈xs → n≤s.zeros j+s.ones j) :
    n*sumCost price xs+extra*price q ≤ paid price xs s := by
  induction xs with
  | nil => simp at hq
  | cons j xs ih =>
    have ht := fun k hk => h k (List.mem_cons_of_mem _ hk)
    by_cases he : j=q
    · subst j
      have hh := Nat.mul_le_mul_right (price q) hbig
      have hr := paid_scaled price xs s n ht
      simp only [Nat.add_mul] at hh
      simp only [sumCost,paid,List.map_cons,List.sum_cons,Nat.mul_add,Nat.add_mul]
      change n*(xs.map price).sum ≤
        (xs.map (fun j => (s.zeros j+s.ones j)*price j)).sum at hr
      simp only [Nat.add_mul] at hr
      omega
    · have hqTail : q∈xs := by
        rcases List.mem_cons.mp hq with hEq | hmem
        · exact False.elim (he hEq.symm)
        · exact hmem
      have hr := ih hqTail ht
      have hh := Nat.mul_le_mul_right (price j) (h j List.mem_cons_self)
      simp only [sumCost,paid,List.map_cons,List.sum_cons,Nat.mul_add]
      change n*(xs.map price).sum+extra*price q ≤
        (xs.map (fun j => (s.zeros j+s.ones j)*price j)).sum at hr
      omega

-- For any cost-ordered prefix ending at i, use its last-completed
-- coordinate as pivot. The pivot price is at least price i.
theorem weighted_split_lower {I : Type} [DecidableEq I] (price : I → Nat)
    (earlier later : List I) (i : I) (b limit : Nat)
    (t : Tree I) (s : Counts I)
    (hc : Correct b t s)
    (hbound : CenterBound b (paid price (earlier++i::later)) limit t s)
    (he : s.errors=0) (ho : ∀ j,s.ones j=0) (hz : ∀ j,s.zeros j=0)
    (hmin : ∀ j,j∈earlier → price i≤price j) :
    (b+1)*sumCost price earlier+(2*b+1)*price i+sumCost price later≤limit := by
  let top := earlier++[i]
  have hne : ∃ j,j∈top := ⟨i, by simp [top]⟩
  obtain ⟨q,hq,f,hf,hbig,hprev,hothers⟩ :=
    subset_pivot_counts top b t s (paid price (earlier++i::later)) limit
      hc hbound he ho hz hne
  have ht : ∀ j,j∈top → b+1≤f.zeros j+f.ones j := by
    intro j hj
    by_cases h : j=q
    · subst j
      omega
    · have hh := hprev j hj h
      omega
  have htop := paid_extra price top f q (b+1) b hq (by omega) ht
  have hlast : ∀ j,j∈later → 1≤f.zeros j+f.ones j := by
    intro j hj
    by_cases h : j=q
    · subst j
      omega
    · have hh := hothers j h
      omega
  have htail := paid_scaled price later f 1 hlast
  have hqPrice : price i≤price q := by
    have hh : q∈earlier++[i] := hq
    rcases List.mem_append.mp hh with h | h
    · exact hmin q h
    · simp at h
      subst q
      exact Nat.le_refl _
  have hm := Nat.mul_le_mul_left b hqPrice
  have happ : earlier++i::later=top++later := by simp [top,List.append_assoc]
  rw [happ,paid_append] at hf
  have hs : sumCost price top=sumCost price earlier+price i := by
    simp [top,sumCost,List.map_append,sum_append_nat]
  rw [hs] at htop
  have htwo : 2*b=b+b := by omega
  rw [htwo]
  simp only [Nat.mul_add,Nat.add_mul,Nat.one_mul] at htop htail ⊢
  omega

#print axioms weighted_split_lower

end PCT.Decision
