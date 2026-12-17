import Std

namespace PCT.Relative

-- Explicit algebraic laws are theorem parameters, not global axioms.
structure GroupLaws (G : Type) where
  one : G
  mul : G → G → G
  inv : G → G
  assoc : ∀ a b c, mul (mul a b) c = mul a (mul b c)
  one_mul : ∀ a, mul one a = a
  mul_one : ∀ a, mul a one = a
  inv_mul : ∀ a, mul (inv a) a = one
  mul_inv : ∀ a, mul a (inv a) = one

def relative {G : Type} (g : GroupLaws G) (a b : G) : G :=
  g.mul (g.inv a) b

def displacement {G : Type} (g : GroupLaws G) (x y : G) : G :=
  g.mul y (g.inv x)

theorem cancel_relative {G : Type} (g : GroupLaws G) (a b : G) :
    g.mul a (relative g a b) = b := by
  unfold relative
  rw [← g.assoc, g.mul_inv, g.one_mul]

theorem equal_relative_displacement {G : Type} (g : GroupLaws G)
    {xu xv yu yv : G} (h : relative g xu xv = relative g yu yv) :
    displacement g xu yu = displacement g xv yv := by
  have hv : yv = g.mul (g.mul yu (g.inv xu)) xv := by
    calc
      yv = g.mul yu (relative g yu yv) := (cancel_relative g yu yv).symm
      _ = g.mul yu (relative g xu xv) := congrArg (g.mul yu) h.symm
      _ = g.mul (g.mul yu (g.inv xu)) xv := (g.assoc yu (g.inv xu) xv).symm
  unfold displacement
  rw [hv, g.assoc (g.mul yu (g.inv xu)) xv (g.inv xv), g.mul_inv, g.mul_one]

theorem displacement_one_iff {G : Type} (g : GroupLaws G) (x y : G) :
    displacement g x y = g.one ↔ x = y := by
  constructor
  · intro h
    have hc := congrArg (fun z => g.mul z x) h
    change g.mul (g.mul y (g.inv x)) x = g.mul g.one x at hc
    rw [g.assoc, g.inv_mul, g.mul_one, g.one_mul] at hc
    exact hc.symm
  · intro h
    subst y
    exact g.mul_inv x

inductive Walk {V : Type} (E : V → V → Prop) : V → V → Prop where
  | refl (v : V) : Walk E v v
  | step {u v w : V} (he : E u v) (tail : Walk E v w) : Walk E u w

theorem walk_displacement {V G : Type} (g : GroupLaws G) {E : V → V → Prop}
    (x y : V → G)
    (same : ∀ u v, E u v → relative g (x u) (x v) = relative g (y u) (y v))
    {u v : V} (path : Walk E u v) :
    displacement g (x u) (y u) = displacement g (x v) (y v) := by
  induction path with
  | refl => rfl
  | step he tail ih =>
    exact (equal_relative_displacement g (same _ _ he)).trans ih

theorem anchored_walk_unique {V G : Type} (g : GroupLaws G) {E : V → V → Prop}
    (x y : V → G)
    (same : ∀ u v, E u v → relative g (x u) (x v) = relative g (y u) (y v))
    {u v : V} (path : Walk E u v) (anchor : x u = y u) : x v = y v := by
  apply (displacement_one_iff g (x v) (y v)).mp
  rw [← walk_displacement g x y same path]
  exact (displacement_one_iff g (x u) (y u)).mpr anchor

theorem nonidentity_displacement_no_common_zero {G : Type} (g : GroupLaws G)
    {x y : G} (hd : displacement g x y ≠ g.one) :
    ¬ (x = g.one ∧ y = g.one) := by
  intro h
  exact hd ((displacement_one_iff g x y).mpr (h.1.trans h.2.symm))

#print axioms equal_relative_displacement
#print axioms walk_displacement
#print axioms anchored_walk_unique

end PCT.Relative

namespace PCT.Noise

-- Integer-scaled sensor model. The paper's real-valued proof is not
-- automatically formalized by these integer inequalities.
def Bounded (z r : Int) : Prop := -r ≤ z ∧ z ≤ r

theorem shared_reading_difference {a b reading err : Int}
    (ha : Bounded (reading - a) err)
    (hb : Bounded (reading - b) err) : Bounded (a - b) (2 * err) := by
  unfold Bounded at *
  omega

theorem shared_edge_difference {xu xv yu yv reading err : Int}
    (hx : Bounded (reading - (xv - xu)) err)
    (hy : Bounded (reading - (yv - yu)) err) :
    Bounded ((xv - yv) - (xu - yu)) (2 * err) := by
  unfold Bounded at *
  omega

inductive Chain {V : Type} (d : V → Int) : V → V → Int → Prop where
  | refl (v : V) : Chain d v v 0
  | step {u v w : V} {r s : Int}
      (he : Bounded (d v - d u) r)
      (rest : Chain d v w s) : Chain d u w (r + s)

theorem chain_bound {V : Type} {d : V → Int} {u v : V} {r : Int}
    (p : Chain d u v r) : Bounded (d v - d u) r := by
  induction p with
  | refl => unfold Bounded; omega
  | step he rest ih => unfold Bounded at *; omega

def Gap (x delta : Int) : Prop := x = 0 ∨ delta ≤ x ∨ x ≤ -delta

theorem close_gap_same_support {x y delta r : Int}
    (hx : Gap x delta) (hy : Gap y delta) (hr : r < delta)
    (hc : Bounded (x-y) r) : x = 0 ↔ y = 0 := by
  unfold Gap at *
  unfold Bounded at hc
  constructor
  · intro hz
    rcases hy with hy | hy | hy <;> omega
  · intro hz
    rcases hx with hx | hx | hx <;> omega

theorem shared_zero_forces_support {V : Type} (x y : V → Int)
    {u v : V} {delta r : Int}
    (hu : x u = 0 ∧ y u = 0)
    (p : Chain (fun w => x w - y w) u v r)
    (hr : r < delta) (hx : Gap (x v) delta) (hy : Gap (y v) delta) :
    x v = 0 ↔ y v = 0 := by
  have hb := chain_bound p
  have hc : Bounded (x v - y v) r := by
    unfold Bounded at *
    rcases hu with ⟨hxu, hyu⟩
    omega
  exact close_gap_same_support hx hy hr hc

theorem noisy_anchor_forces_support {V : Type} (x y : V → Int)
    {u v : V} {delta r a : Int}
    (ha : Bounded (x u - y u) a)
    (p : Chain (fun w => x w - y w) u v r)
    (hr : a+r < delta) (hx : Gap (x v) delta) (hy : Gap (y v) delta) :
    x v = 0 ↔ y v = 0 := by
  have hb := chain_bound p
  have hc : Bounded (x v - y v) (a+r) := by
    unfold Bounded at *
    omega
  exact close_gap_same_support hx hy hr hc

#print axioms shared_edge_difference
#print axioms chain_bound
#print axioms shared_zero_forces_support
#print axioms noisy_anchor_forces_support

end PCT.Noise
