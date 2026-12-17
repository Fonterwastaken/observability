import Std

/- Core logic only. Finite combinatorial and complexity theorems remain to formalize.
   Compilation must be verified before claiming a Lean certificate. -/
namespace PCT

def Subset {α : Type} (A B : α → Prop) : Prop :=
  ∀ x, A x → B x

def Certified {H K : Type} (V : H → Prop) (valid : H → K → Prop)
    (k : K) : Prop :=
  (∃ h, V h) ∧ ∀ h, V h → valid h k

theorem certified_sound {H K : Type} {V : H → Prop} {valid : H → K → Prop}
    {k : K} {h : H} (hv : V h) (hc : Certified V valid k) : valid h k :=
  hc.2 h hv

theorem certified_monotone {H K : Type} {V W : H → Prop}
    {valid : H → K → Prop} {k : K} (hs : Subset W V)
    (hne : ∃ h, W h) (hc : Certified V valid k) : Certified W valid k :=
  ⟨hne, fun h hh => hc.2 h (hs h hh)⟩

def SafeAt {H E : Type} (V : H → Prop) (safe : E → H → Prop) (e : E) :
    Prop := ∀ h, V h → safe e h

def Pure {H L : Type} (B : H → Prop) (label : H → L) : Prop :=
  ∀ h g, B h → B g → label h = label g

def Trap {H E Y L : Type} (B : H → Prop) (safe : E → H → Prop)
    (q : E → H → Y) (label : H → L) : Prop :=
  ¬ Pure B label ∧
  ∀ e, SafeAt B safe e → ∀ h g, B h → B g → q e h = q e g

def Update {H E Y : Type} (V : H → Prop) (q : E → H → Y) (e : E)
    (y : Y) : H → Prop := fun h => V h ∧ q e h = y

theorem safe_restrict {H E : Type} {B V : H → Prop} {safe : E → H → Prop}
    {e : E} (hs : Subset B V) (he : SafeAt V safe e) :
    SafeAt B safe e :=
  fun h hh => he h (hs h hh)

theorem trap_preserved {H E Y L : Type} {B V : H → Prop}
    {safe : E → H → Prop} {q : E → H → Y} {label : H → L}
    {e : E} {h : H} (ht : Trap B safe q label) (hs : Subset B V)
    (he : SafeAt V safe e) (hh : B h) : Subset B (Update V q e (q e h)) := by
  intro g hg
  exact ⟨hs g hg, ht.2 e (safe_restrict hs he) g h hg hh⟩

theorem mixed_superset {H L : Type} {B V : H → Prop} {label : H → L}
    (hm : ¬ Pure B label) (hs : Subset B V) : ¬ Pure V label := by
  intro hp
  apply hm
  intro h g hh hg
  exact hp h g (hs h hh) (hs g hg)

inductive Trace {H E Y : Type} (safe : E → H → Prop) (q : E → H → Y)
    (h : H) : (H → Prop) → (H → Prop) → Prop where
  | nil (V : H → Prop) : Trace safe q h V V
  | step {V W : H → Prop} (e : E) (he : SafeAt V safe e)
      (rest : Trace safe q h (Update V q e (q e h)) W) : Trace safe q h V W

theorem trap_trace {H E Y L : Type} {B V W : H → Prop}
    {safe : E → H → Prop} {q : E → H → Y} {label : H → L}
    {h : H} (ht : Trap B safe q label) (hh : B h)
    (tr : Trace safe q h V W) (hs : Subset B V) : Subset B W := by
  induction tr with
  | nil => exact hs
  | step e he rest ih => exact ih (trap_preserved ht hs he hh)

theorem trap_impossible {H E Y L : Type} {B V W : H → Prop}
    {safe : E → H → Prop} {q : E → H → Y} {label : H → L}
    {h : H} (ht : Trap B safe q label) (hh : B h)
    (tr : Trace safe q h V W) (hs : Subset B V) : ¬ Pure W label :=
  mixed_superset ht.1 (trap_trace ht hh tr hs)

def Contract {X : Type} (P G : X → Prop) (R : X → X → Prop) : Prop :=
  ∀ x y, P x → R x y → G y

def Seq {X : Type} (R T : X → X → Prop) : X → X → Prop :=
  fun x z => ∃ y, R x y ∧ T y z

-- Postcondition composition only; termination/safety must be separately proved.
theorem compose_contract {X : Type} {P Q G : X → Prop}
    {R T : X → X → Prop} (h1 : Contract P Q R) (h2 : Contract Q G T) :
    Contract P G (Seq R T) := by
  intro x z hx hz
  obtain ⟨y, hr, ht⟩ := hz
  exact h2 y z (h1 x y hx hr) ht

#print axioms certified_monotone
#print axioms trap_impossible
#print axioms compose_contract

/- Finite list strategy: sufficiency and necessity of the mixed-belief cover.
   Lists may contain duplicates; strict length descent still holds. -/
theorem pct_filter_length_le {A : Type} (p : A → Bool) (xs : List A) :
    (xs.filter p).length ≤ xs.length := by
  induction xs with
  | nil => simp
  | cons x xs ih =>
    cases hp : p x <;> simp [List.filter_cons, hp] <;> omega

theorem pct_filter_length_lt {A : Type} (p : A → Bool) (xs : List A)
    (x : A) (hx : x ∈ xs) (hp : p x = false) :
    (xs.filter p).length < xs.length := by
  induction xs with
  | nil => simp at hx
  | cons a xs ih =>
    simp only [List.mem_cons] at hx
    rcases hx with rfl | hx
    · have hle := pct_filter_length_le p xs
      simp [List.filter_cons, hp] <;> omega
    · have hlt := ih hx
      cases ha : p a
      · have ht : (xs.filter p).length < xs.length + 1 := by omega
        simpa [List.filter_cons, ha] using ht
      · simpa [List.filter_cons, ha] using Nat.succ_lt_succ hlt

def Splits {H E Y : Type} (safe : E → H → Prop) (q : E → H → Y)
    (B : List H) (e : E) : Prop :=
  SafeAt (fun h => h ∈ B) safe e ∧
  ∃ x y, x ∈ B ∧ y ∈ B ∧ q e x ≠ q e y

inductive Plan {H E Y L : Type} [DecidableEq Y]
    (safe : E → H → Prop) (q : E → H → Y) (label : H → L) :
    List H → Prop where
  | done (B : List H) (hp : Pure (fun h => h ∈ B) label) :
      Plan safe q label B
  | step (B : List H) (e : E) (he : SafeAt (fun h => h ∈ B) safe e)
      (branches : ∀ h, h ∈ B →
        Plan safe q label (B.filter (fun g => decide (q e g = q e h)))) :
      Plan safe q label B

theorem plan_of_splits {H E Y L : Type} [DecidableEq Y]
    {safe : E → H → Prop} {q : E → H → Y} {label : H → L}
    (root : List H)
    (hsplit : ∀ B : List H,
      Subset (fun h => h ∈ B) (fun h => h ∈ root) →
      ¬ Pure (fun h => h ∈ B) label → ∃ e, Splits safe q B e) :
    Plan safe q label root := by
  classical
  have aux : ∀ n (B : List H), B.length ≤ n →
      Subset (fun h => h ∈ B) (fun h => h ∈ root) →
      Plan safe q label B := by
    intro n
    induction n with
    | zero =>
      intro B hn hs
      cases B with
      | nil =>
        apply Plan.done
        intro h g hh hg
        simp at hh
      | cons a B => simp at hn
    | succ n ih =>
      intro B hn hs
      by_cases hp : Pure (fun h => h ∈ B) label
      · exact Plan.done B hp
      · obtain ⟨e, he, x, y, hx, hy, hxy⟩ := hsplit B hs hp
        apply Plan.step B e he
        intro h hh
        obtain ⟨g, hg, hneq⟩ : ∃ g, g ∈ B ∧ q e g ≠ q e h := by
          by_cases hxh : q e x = q e h
          · exact ⟨y, hy, fun hyh => hxy (hxh.trans hyh.symm)⟩
          · exact ⟨x, hx, hxh⟩
        have hfalse : decide (q e g = q e h) = false := by simp [hneq]
        have hlt := pct_filter_length_lt (fun z => decide (q e z = q e h)) B g hg hfalse
        apply ih _ (by omega)
        intro z hz
        exact hs z (List.mem_filter.mp hz).1
  exact aux root.length root (Nat.le_refl _) (fun _ h => h)

theorem plan_excludes_trap {H E Y L : Type} [DecidableEq Y]
    {safe : E → H → Prop} {q : E → H → Y} {label : H → L}
    {B : List H} {W : H → Prop} {h : H}
    (ht : Trap W safe q label) (hh : W h)
    (d : Plan safe q label B) (hs : Subset W (fun g => g ∈ B)) :
    False := by
  induction d with
  | done B hp => exact (mixed_superset ht.1 hs) hp
  | step B e he branches ih =>
    have hB := hs h hh
    apply ih h hB
    intro g hg
    have hq := ht.2 e (safe_restrict hs he) g h hg hh
    exact List.mem_filter.mpr ⟨hs g hg, by simp [hq]⟩

theorem plan_iff_mixed_belief_cover {H E Y L : Type} [DecidableEq Y]
    {safe : E → H → Prop} {q : E → H → Y} {label : H → L}
    (root : List H) :
    Plan safe q label root ↔
      (∀ B : List H, Subset (fun h => h ∈ B) (fun h => h ∈ root) →
        ¬ Pure (fun h => h ∈ B) label → ∃ e, Splits safe q B e) := by
  classical
  constructor
  · intro d B hs hm
    apply Classical.byContradiction
    intro hn
    have ht : Trap (fun h => h ∈ B) safe q label := by
      refine ⟨hm, ?_⟩
      intro e he h g hh hg
      apply Classical.byContradiction
      intro hneq
      exact hn ⟨e, he, h, g, hh, hg, hneq⟩
    have hne : ∃ h, h ∈ B := by
      apply Classical.byContradiction
      intro hempty
      apply hm
      intro h g hh hg
      exact False.elim (hempty ⟨h, hh⟩)
    obtain ⟨h, hh⟩ := hne
    exact plan_excludes_trap ht hh d hs
  · exact plan_of_splits root

#print axioms plan_iff_mixed_belief_cover

end PCT
