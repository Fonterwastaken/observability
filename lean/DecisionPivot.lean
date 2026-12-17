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

end PCT.Decision
