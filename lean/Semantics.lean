import Std

namespace PCT.Semantics

-- Exact projection: the least possible weight of the outside context
-- is achieved and independent of the chosen local candidate.
theorem projection_iff {A B : Type} (F : A → Prop) (G : B → Prop)
    (w : A → Nat) (v : B → Nat) (h : A) (outside budget : Nat)
    (lower : ∀ g, G g → outside ≤ v g)
    (attained : ∃ g, G g ∧ v g = outside) :
    (∃ g, F h ∧ G g ∧ w h + v g ≤ budget) ↔
      F h ∧ w h + outside ≤ budget := by
  constructor
  · intro hx
    obtain ⟨g, hf, hg, hb⟩ := hx
    have hl := lower g hg
    exact ⟨hf, by omega⟩
  · intro hx
    obtain ⟨g, hg, hv⟩ := attained
    exact ⟨g, hx.1, hg, by rw [hv]; exact hx.2⟩

theorem separation_bound {a other d slack : Nat}
    (hpair : d ≤ a + other) (hfeasible : other ≤ a + slack) :
    d ≤ 2*a + slack := by omega

theorem semantic_majority {a other total budget d : Nat}
    (hd : budget < d) (hpair : d ≤ a+other)
    (hfeasible : total + other ≤ budget + a) :
    total < 2*a := by omega

-- Robust local grounding: an answer appearing more than the remaining
-- total error budget times cannot be a false answer.
theorem repeated_label_sound {L : Type} {answer truth : L}
    {occurrences budget : Nat}
    (hfalse : answer ≠ truth → occurrences ≤ budget)
    (hcount : budget < occurrences) : answer = truth := by
  apply Classical.byContradiction
  intro hn
  have h := hfalse hn
  omega

-- Each leaf must distinguish the center from its single-block neighbor.
-- A transcript with both worlds compatible cannot certify that label.
def Compatible (b mismatches : Nat) : Prop := mismatches ≤ b

def LabelCertain {L : Type} (b : Nat) (label : Bool → L)
    (mismatches : Bool → Nat) : Prop :=
  ∀ x y, Compatible b (mismatches x) →
    Compatible b (mismatches y) → label x = label y

theorem two_world_obstruction {L : Type} (b : Nat)
    (label : Bool → L) (mismatches : Bool → Nat)
    (hne : label false ≠ label true)
    (h0 : mismatches false ≤ b) (h1 : mismatches true ≤ b) :
    ¬ LabelCertain b label mismatches := by
  intro h
  exact hne (h false true h0 h1)

-- At the adversarial pivot: b center answers and at most b alternate
-- answers leave the two star worlds compatible. Other block responses
-- agree in both worlds. Thus another center answer is necessary after
-- the adversary spends b errors.
theorem pivot_obstruction {L : Type} (b nAlt : Nat) (label : Bool → L)
    (hne : label false ≠ label true) (h : nAlt ≤ b) :
    ¬ LabelCertain b label (fun w => if w then b else nAlt) := by
  apply two_world_obstruction b label _ hne
  · simpa using h
  · simp

-- The optimum premium for a fixed order of weighted local anchors.
def premium : List Nat → Nat
  | [] => 0
  | c :: cs => max (c - cs.sum) (premium cs)

theorem tail_premium_le (c : Nat) (cs : List Nat) :
    premium cs ≤ premium (c::cs) := by
  simp only [premium]
  omega

theorem cost_le_tail_plus_premium (c : Nat) (cs : List Nat) :
    c ≤ cs.sum + premium (c::cs) := by
  have h : c - cs.sum ≤ premium (c::cs) := by
    simp only [premium]
    omega
  omega

theorem adjacent_exchange (a b : Nat) (tail : List Nat) (hab : a ≤ b) :
    premium (b::a::tail) ≤ premium (a::b::tail) := by
  simp only [premium, List.sum_cons]
  omega

def insertCost (a : Nat) : List Nat → List Nat
  | [] => [a]
  | b::bs => if b ≤ a then a::b::bs else b::insertCost a bs

def sortCosts : List Nat → List Nat
  | [] => []
  | a::as => insertCost a (sortCosts as)

theorem insert_sum (a : Nat) (cs : List Nat) :
    (insertCost a cs).sum = a + cs.sum := by
  induction cs with
  | nil => simp [insertCost]
  | cons c cs ih =>
    by_cases h : c ≤ a
    · simp [insertCost, h]
    · simp [insertCost, h, ih]
      omega

theorem insert_premium_le (a : Nat) (cs : List Nat) :
    premium (insertCost a cs) ≤ premium (a::cs) := by
  induction cs with
  | nil => simp [insertCost]
  | cons c cs ih =>
    by_cases h : c ≤ a
    · simp [insertCost, h]
    · rw [insertCost, if_neg h]
      have hsum := insert_sum a cs
      have hstep : premium (c::insertCost a cs) ≤ premium (c::a::cs) := by
        simp only [premium, List.sum_cons]
        rw [hsum]
        simp only [premium] at ih
        omega
      exact Nat.le_trans hstep (adjacent_exchange a c cs (by omega))

theorem sort_sum (cs : List Nat) : (sortCosts cs).sum = cs.sum := by
  induction cs with
  | nil => rfl
  | cons c cs ih => simp [sortCosts, insert_sum, ih]

theorem sort_premium_le (cs : List Nat) : premium (sortCosts cs) ≤ premium cs := by
  induction cs with
  | nil => exact Nat.le_refl _
  | cons c cs ih =>
    change premium (insertCost c (sortCosts cs)) ≤ premium (c::cs)
    apply Nat.le_trans (insert_premium_le c (sortCosts cs))
    simp only [premium, sort_sum]
    omega

-- Cost of the sequential policy: each pair is (anchor cost, actual lies
-- in that block). The next block uses the remaining budget.
def sequentialCost : List (Nat × Nat) → Nat → Nat
  | [], _ => 0
  | (c,l)::xs, b => (b+1+l)*c + sequentialCost xs (b-l)

theorem sequential_step (remaining spent c s tailD d : Nat)
    (hc : c ≤ s+d) (ht : tailD ≤ d) :
    (remaining+spent+1+spent)*c + (remaining+1)*s + remaining*tailD ≤
      (remaining+spent+1)*(c+s) + (remaining+spent)*d := by
  have h1 := Nat.mul_le_mul_left spent hc
  have h2 := Nat.mul_le_mul_left remaining ht
  simp only [Nat.mul_add, Nat.add_mul, Nat.one_mul] at h1 h2 ⊢
  omega

theorem sequential_bound (xs : List (Nat × Nat)) (b : Nat)
    (h : (xs.map Prod.snd).sum ≤ b) :
    sequentialCost xs b ≤
      (b+1)*(xs.map Prod.fst).sum + b*premium (xs.map Prod.fst) := by
  induction xs generalizing b with
  | nil => simp [sequentialCost, premium]
  | cons x xs ih =>
    rcases x with ⟨c,l⟩
    simp only [List.map_cons, List.sum_cons] at h
    have hl : l ≤ b := by omega
    have htail : (xs.map Prod.snd).sum ≤ b-l := by omega
    have H := ih (b-l) htail
    have hp := sequential_step (b-l) l c (xs.map Prod.fst).sum
      (premium (xs.map Prod.fst)) (premium (c::xs.map Prod.fst))
      (cost_le_tail_plus_premium c (xs.map Prod.fst))
      (tail_premium_le c (xs.map Prod.fst))
    have hb : b-l+l=b := Nat.sub_add_cancel hl
    rw [hb] at hp
    simp only [sequentialCost, List.map_cons, List.sum_cons]
    calc
      (b+1+l)*c + sequentialCost xs (b-l)
          ≤ (b+1+l)*c + ((b-l+1)*(xs.map Prod.fst).sum +
              (b-l)*premium (xs.map Prod.fst)) := Nat.add_le_add_left H _
      _ ≤ (b+1)*(c+(xs.map Prod.fst).sum) +
          b*premium (c::xs.map Prod.fst) := by simpa [Nat.add_assoc] using hp

#print axioms projection_iff
#print axioms semantic_majority
#print axioms repeated_label_sound
#print axioms pivot_obstruction
#print axioms adjacent_exchange
#print axioms sort_premium_le
#print axioms sequential_bound


-- Cost lower bound from the adversarial completion pivot.
-- The preceding transcript argument supplies the baseline and pivot
-- inequalities for any correct finite adaptive policy.
theorem pivot_head_bound (b priorCost c laterCost cost : Nat)
    (base : (b+1)*(priorCost+c+laterCost) ≤ cost)
    (pivot : (b+1)*priorCost+(2*b+1)*c+laterCost ≤ cost) :
    (b+1)*(priorCost+c+laterCost)+b*(c-laterCost) ≤ cost := by
  by_cases h : laterCost ≤ c
  · have hmul := congrArg (fun x : Nat => b*x) (Nat.sub_add_cancel h)
    change b*((c-laterCost)+laterCost) = b*c at hmul
    have htwo : 2*b = b+b := by omega
    rw [htwo] at pivot
    simp only [Nat.mul_add, Nat.add_mul, Nat.one_mul] at hmul pivot ⊢
    omega
  · have hz : c-laterCost = 0 := by omega
    simpa [hz] using base

def pivotCosts (b priorCost : Nat) : List Nat → List Nat
  | [] => []
  | c::cs => ((b+1)*priorCost+(2*b+1)*c+cs.sum) ::
      pivotCosts b (priorCost+c) cs

theorem all_pivots_lower (cs : List Nat) (b priorCost cost : Nat)
    (base : (b+1)*(priorCost+cs.sum) ≤ cost)
    (pivots : ∀ q, q ∈ pivotCosts b priorCost cs → q ≤ cost) :
    (b+1)*(priorCost+cs.sum)+b*premium cs ≤ cost := by
  induction cs generalizing priorCost with
  | nil => simpa [premium] using base
  | cons c cs ih =>
    have hp : (b+1)*priorCost+(2*b+1)*c+cs.sum ≤ cost :=
      pivots _ (by simp [pivotCosts])
    have hb : (b+1)*(priorCost+c+cs.sum) ≤ cost := by
      simpa [List.sum_cons, Nat.add_assoc] using base
    have hh := pivot_head_bound b priorCost c cs.sum cost hb hp
    have ht := ih (priorCost+c) hb (fun q hq => pivots q (by
      simp only [pivotCosts, List.mem_cons]
      exact Or.inr hq))
    simp only [premium, List.sum_cons]
    by_cases h : c-cs.sum ≤ premium cs
    · rw [Nat.max_eq_right h]
      simpa [Nat.add_assoc] using ht
    · have h' : premium cs ≤ c-cs.sum := by omega
      rw [Nat.max_eq_left h']
      simpa [Nat.add_assoc] using hh

theorem sorted_pivot_lower (cs : List Nat) (b cost : Nat)
    (base : (b+1)*cs.sum ≤ cost)
    (pivots : ∀ q, q ∈ pivotCosts b 0 cs → q ≤ cost) :
    (b+1)*(sortCosts cs).sum + b*premium (sortCosts cs) ≤ cost := by
  have hb : (b+1)*(0+cs.sum) ≤ cost := by simpa using base
  have h := all_pivots_lower cs b 0 cost hb pivots
  rw [sort_sum]
  have hm := Nat.mul_le_mul_left b (sort_premium_le cs)
  have hc := Nat.add_le_add_left hm ((b+1)*cs.sum)
  exact Nat.le_trans hc (by simpa using h)

#print axioms pivot_head_bound
#print axioms all_pivots_lower
#print axioms sorted_pivot_lower

end PCT.Semantics
