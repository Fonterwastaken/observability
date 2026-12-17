import Std

namespace PCT.Transfer

-- The two candidate left shifts have disjoint identity locations.
-- Bool true means nonidentity; a pair has at least one nonidentity.
def weight (xs : List Bool) : Nat := (xs.filter id).length

def Cover : List Bool → List Bool → Prop
  | [], [] => True
  | x :: xs, y :: ys => (x || y) = true ∧ Cover xs ys
  | _, _ => False

theorem support_sum_ge_length (xs ys : List Bool) (hc : Cover xs ys) :
    xs.length ≤ weight xs + weight ys := by
  induction xs generalizing ys with
  | nil =>
    simp [weight]
  | cons x xs ih =>
    cases ys with
    | nil => simp [Cover] at hc
    | cons y ys =>
      have h := ih ys hc.2
      have hxy := hc.1
      cases x <;> cases y <;> simp [weight, List.filter_cons] at hxy h ⊢ <;> omega

-- If changing a block shift is possible, its minimum weight is a strict
-- majority of the global minimum. Express the replacement weight without
-- truncated subtraction: total + alternate <= budget + blockWeight.
theorem ambiguous_majority {total blockWeight alternate size budget : Nat}
    (hsize : budget < size)
    (hcover : size ≤ blockWeight + alternate)
    (hpossible : total + alternate ≤ budget + blockWeight) :
    total < 2 * blockWeight := by omega

-- At most one disjoint block can be ambiguous.
theorem unique_ambiguous {I : Type} (w size : I → Nat)
    (total budget : Nat)
    (hdisjoint : ∀ i j, i ≠ j → w i + w j ≤ total)
    (hsize : ∀ i, budget < size i)
    {i j : I}
    (hi : ∃ alt, size i ≤ w i + alt ∧ total + alt ≤ budget + w i)
    (hj : ∃ alt, size j ≤ w j + alt ∧ total + alt ≤ budget + w j) :
    i = j := by
  apply Classical.byContradiction
  intro hij
  obtain ⟨ai, hci, hpi⟩ := hi
  obtain ⟨aj, hcj, hpj⟩ := hj
  have h1 := ambiguous_majority (hsize i) hci hpi
  have h2 := ambiguous_majority (hsize j) hcj hpj
  have h3 := hdisjoint i j hij
  omega

-- The scalar cost conclusion follows from an exact certificate lower bound
-- and a constructive upper bound. These graph facts are not yet formalized.
theorem one_extra_cost {z a f : Nat}
    (hz : z ≤ a) (ha : a ≤ z + 1) (hf : a ≤ f) :
    z ≤ a ∧ a ≤ min f (z + 1) := by
  exact ⟨hz, Nat.le_min.mpr ⟨hf, ha⟩⟩

#print axioms support_sum_ge_length
#print axioms ambiguous_majority
#print axioms unique_ambiguous
#print axioms one_extra_cost

end PCT.Transfer
