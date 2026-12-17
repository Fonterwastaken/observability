import Semantics
import DecisionPivot

namespace PCT.Decision

theorem truthful_bound {I : Type} [DecidableEq I] (b : Nat)
    (cost : Counts I → Nat) (limit : Nat) (t : Tree I) (s : Counts I)
    (hc : CenterBound b cost limit t s) :
    (truthfulRun t s).1.errors ≤ b → cost (truthfulRun t s).1 ≤ limit := by
  induction t generalizing s with
  | leaf a => exact hc
  | ask q no yes ihNo ihYes => exact ihNo (advance s q false) hc.1

theorem truthful_cost_lower {I : Type} [DecidableEq I] (price : I → Nat)
    (xs : List I) (b limit : Nat) (t : Tree I) (s : Counts I)
    (hc : Correct b t s)
    (hbound : CenterBound b (paid price xs) limit t s)
    (he : s.errors=0) (ho : ∀ j,s.ones j=0) :
    (b+1)*sumCost price xs ≤ limit := by
  let f := (truthfulRun t s).1
  have hp := truthful_preserves t s
  have hE : f.errors=0 := hp.1.trans he
  have hB : paid price xs f ≤ limit :=
    truthful_bound b (paid price xs) limit t s hbound (by omega)
  have hq : ∀ j,j∈xs → b+1≤f.zeros j+f.ones j := by
    intro j hj
    have hh : b<f.zeros j := truthful_requires_queries b t s hc he ho j
    omega
  exact Nat.le_trans (paid_scaled price xs f (b+1) hq) hB

-- Every entry of pivotCosts is supplied by the actual split theorem.
theorem splits_supply_pivots {I : Type} (price : I → Nat)
    (xs earlier : List I) (b limit : Nat)
    (h : ∀ (l : List I) (i : I) (r : List I),
      earlier++xs=l++i::r →
      (b+1)*sumCost price l+(2*b+1)*price i+sumCost price r≤limit) :
    ∀ q, q∈PCT.Semantics.pivotCosts b (sumCost price earlier) (xs.map price) →
      q≤limit := by
  induction xs generalizing earlier with
  | nil =>
    intro q hq
    simp [PCT.Semantics.pivotCosts] at hq
  | cons i xs ih =>
    intro q hq
    simp only [List.map_cons,PCT.Semantics.pivotCosts,List.mem_cons] at hq
    rcases hq with hhead | htail
    · subst q
      exact h earlier i xs rfl
    · have hsum : sumCost price (earlier++[i])=sumCost price earlier+price i := by
        simp [sumCost,List.map_append,List.sum_append]
      rw [← hsum] at htail
      apply ih (earlier++[i]) (fun l j r heq => h l j r (by
        simpa [List.append_assoc] using heq)) q htail

-- End-to-end lower bound for the binary star decision-tree model, with
-- integer query costs and an explicitly nonincreasing coordinate list.
-- xs is the accounting list (for the physical model it lists each
-- relevant coordinate exactly once). The center-path bound is the
-- actual worst-case budget, not a hypothesis about individual pivots.
theorem weighted_minimax_lower {I : Type} [DecidableEq I] (price : I → Nat)
    (xs : List I) (b limit : Nat) (t : Tree I) (s : Counts I)
    (hc : Correct b t s)
    (hbound : CenterBound b (paid price xs) limit t s)
    (he : s.errors=0) (ho : ∀ j,s.ones j=0) (hz : ∀ j,s.zeros j=0)
    (horder : ∀ (l : List I) (i : I) (r : List I),
      xs=l++i::r → ∀ j,j∈l → price i≤price j) :
    (b+1)*sumCost price xs+b*PCT.Semantics.premium (xs.map price)≤limit := by
  have hbase := truthful_cost_lower price xs b limit t s hc hbound he ho
  have hsplit : ∀ (l : List I) (i : I) (r : List I),
      []++xs=l++i::r →
      (b+1)*sumCost price l+(2*b+1)*price i+sumCost price r≤limit := by
    intro l i r h
    have hs : xs=l++i::r := h
    have hb : CenterBound b (paid price (l++i::r)) limit t s := by
      rw [← hs]
      exact hbound
    exact weighted_split_lower price l r i b limit t s hc hb he ho hz (horder l i r hs)
  have hp := splits_supply_pivots price xs [] b limit hsplit
  have hp0 : ∀ q,q∈PCT.Semantics.pivotCosts b 0 (xs.map price) → q≤limit := by
    simpa [sumCost] using hp
  have hb : (b+1)*(0+(xs.map price).sum)≤limit := by
    simpa [sumCost] using hbase
  have h := PCT.Semantics.all_pivots_lower (xs.map price) b 0 limit hb hp0
  simpa [sumCost] using h

#print axioms weighted_minimax_lower

end PCT.Decision
