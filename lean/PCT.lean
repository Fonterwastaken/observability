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

end PCT
