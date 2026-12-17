import RelativeNoise

namespace PCT.Fleet
open PCT.Relative

theorem right_cancel {G : Type} (g : GroupLaws G) {a b z : G}
    (h : g.mul a z = g.mul b z) : a=b := by
  have hh := congrArg (fun v => g.mul v (g.inv z)) h
  change g.mul (g.mul a z) (g.inv z) =
    g.mul (g.mul b z) (g.inv z) at hh
  simpa only [g.assoc, g.mul_inv, g.mul_one] using hh

theorem left_cancel {G : Type} (g : GroupLaws G) {a b z : G}
    (h : g.mul z a = g.mul z b) : a=b := by
  have hh := congrArg (g.mul (g.inv z)) h
  change g.mul (g.inv z) (g.mul z a) =
    g.mul (g.inv z) (g.mul z b) at hh
  simpa only [← g.assoc, g.inv_mul, g.one_mul] using hh

theorem compensation {G : Type} (g : GroupLaws G) (a s t : G) :
    g.mul (g.mul (g.mul a s) (g.inv t)) t = g.mul a s := by
  rw [g.assoc (g.mul a s) (g.inv t) t, g.inv_mul, g.mul_one]

theorem compensation_changes_reference {G : Type} (g : GroupLaws G)
    (a s t : G) (hne : s≠t) :
    g.mul (g.mul a s) (g.inv t) ≠ a := by
  intro h
  have hh := compensation g a s t
  rw [h] at hh
  exact hne (left_cancel g hh).symm

theorem distinct_offsets_no_common_zero {G : Type} (g : GroupLaws G)
    (s t z : G) (hne : s≠t) :
    ¬ (g.mul s z=g.one ∧ g.mul t z=g.one) := by
  intro h
  exact hne (right_cancel g (h.1.trans h.2.symm))

def offsetWeight {G : Type} [DecidableEq G] (g : GroupLaws G)
    (s : G) (zs : List G) : Nat :=
  (zs.filter (fun z => decide (g.mul s z ≠ g.one))).length

theorem distinct_offset_weight_cover {G : Type} [DecidableEq G]
    (g : GroupLaws G) (s t : G) (zs : List G) (hne : s≠t) :
    zs.length ≤ offsetWeight g s zs + offsetWeight g t zs := by
  induction zs with
  | nil => simp [offsetWeight]
  | cons z zs ih =>
    have h := distinct_offsets_no_common_zero g s t z hne
    by_cases hs : g.mul s z = g.one <;> by_cases ht : g.mul t z = g.one
    · exact False.elim (h ⟨hs,ht⟩)
    · simp [offsetWeight,List.filter_cons,hs,ht] at ih ⊢
      omega
    · simp [offsetWeight,List.filter_cons,hs,ht] at ih ⊢
      omega
    · simp [offsetWeight,List.filter_cons,hs,ht] at ih ⊢
      omega

theorem ambiguous_component_majority {G : Type} [DecidableEq G]
    (g : GroupLaws G) (s t : G) (zs : List G)
    (hne : s≠t) (total budget : Nat)
    (hsize : budget < zs.length)
    (hpossible : total + offsetWeight g t zs ≤ budget + offsetWeight g s zs) :
    total < 2*offsetWeight g s zs := by
  have h := distinct_offset_weight_cover g s t zs hne
  omega

theorem two_large_ambiguous_impossible {a c total : Nat}
    (ha : total < 2*a) (hc : total < 2*c) (hs : a+c ≤ total) : False := by
  omega

def PairFeasible {G : Type} (g : GroupLaws G) (P : G → Prop)
    (a h : G) : Prop :=
  ∃ s, P s ∧ h=g.mul a s

-- With two possible normalized offsets, the absolute two-coordinate
-- relation has both single-coordinate alternatives at each center.
theorem pair_star {G : Type} (g : GroupLaws G) (P : G → Prop)
    (a s t : G) (hs : P s) (ht : P t) (hne : s≠t) :
    PairFeasible g P a (g.mul a s) ∧
    (∃ h, h≠g.mul a s ∧ PairFeasible g P a h) ∧
    (∃ a', a'≠a ∧ PairFeasible g P a' (g.mul a s)) := by
  refine ⟨⟨s,hs,rfl⟩, ?_, ?_⟩
  · refine ⟨g.mul a t, ?_, ⟨t,ht,rfl⟩⟩
    intro h
    exact hne (left_cancel g h).symm
  · refine ⟨g.mul (g.mul a s) (g.inv t), compensation_changes_reference g a s t hne, ?_⟩
    exact ⟨t,ht,(compensation g a s t).symm⟩

#print axioms distinct_offset_weight_cover
#print axioms ambiguous_component_majority
#print axioms pair_star
end PCT.Fleet
