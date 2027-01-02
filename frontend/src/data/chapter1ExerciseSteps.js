// Real step-by-step worked solutions for all 44 Chapter 1 Exercises (exercise-0 to exercise-43)
// in English, Tamil, and Tanglish so Step 2 reveals one clear step at a time just like Examples.

const buildExSteps = (en, ta, tg, fEn, fTa, fTg) => ({
  steps_en: en,
  steps_ta: ta || en,
  steps_tg: tg || en,
  final_en: fEn,
  final_ta: fTa || fEn,
  final_tg: fTg || fEn,
});

export const CHAPTER1_EXERCISE_STEPS = {
  // === 1.1 CARTESIAN PRODUCT ===
  "exercise-0": buildExSteps(
    [
      "Part (i): Given A = {2, -2, 3} and B = {1, -4}.",
      "A × B = {(2,1), (2,-4), (-2,1), (-2,-4), (3,1), (3,-4)} (6 pairs).",
      "A × A = {(2,2), (2,-2), (2,3), (-2,2), (-2,-2), (-2,3), (3,2), (3,-2), (3,3)} (9 pairs).",
      "B × A = {(1,2), (1,-2), (1,3), (-4,2), (-4,-2), (-4,3)} (6 pairs).",
      "Part (ii): A = B = {p, q} ⇒ A × B = A × A = B × A = {(p,p), (p,q), (q,p), (q,q)}.",
      "Part (iii): A = {m, n}, B = ∅ ⇒ A × B = ∅, B × A = ∅, A × A = {(m,m), (m,n), (n,m), (n,n)}.",
    ],
    [
      "பகுதி (i): A = {2, -2, 3}, B = {1, -4}.",
      "A × B = {(2,1), (2,-4), (-2,1), (-2,-4), (3,1), (3,-4)} (6 ஜோடிகள்).",
      "A × A = {(2,2), (2,-2), (2,3), (-2,2), (-2,-2), (-2,3), (3,2), (3,-2), (3,3)} (9 ஜோடிகள்).",
      "B × A = {(1,2), (1,-2), (1,3), (-4,2), (-4,-2), (-4,3)} (6 ஜோடிகள்).",
      "பகுதி (ii): A = B = {p, q} ⇒ A × B = A × A = B × A = {(p,p), (p,q), (q,p), (q,q)}.",
      "பகுதி (iii): B = ∅ ⇒ A × B = ∅, B × A = ∅, A × A = {(m,m), (m,n), (n,m), (n,n)}.",
    ],
    [
      "Part (i): A = {2, -2, 3} & B = {1, -4} kuduthurukanga.",
      "A × B = {(2,1), (2,-4), (-2,1), (-2,-4), (3,1), (3,-4)} (6 pairs).",
      "A × A = {(2,2), (2,-2), (2,3), (-2,2), (-2,-2), (-2,3), (3,2), (3,-2), (3,3)} (9 pairs).",
      "B × A = {(1,2), (1,-2), (1,3), (-4,2), (-4,-2), (-4,3)} (6 pairs).",
      "Part (ii): A = B = {p, q} na ellame {(p,p), (p,q), (q,p), (q,q)} dhaan.",
      "Part (iii): B = ∅ na A × B = ∅, B × A = ∅, and A × A = {(m,m), (m,n), (n,m), (n,n)}.",
    ],
    "All three parts (i), (ii), (iii) solved!",
    "மூன்று பகுதிகளும் தீர்க்கப்பட்டன!",
    "Ella 3 parts-um solve aayiduchu!"
  ),
  "exercise-1": buildExSteps(
    [
      "Given A = {1, 2, 3} and B = {x | x is a prime number less than 10}.",
      "List primes < 10: B = {2, 3, 5, 7}.",
      "A × B = {(1,2),(1,3),(1,5),(1,7), (2,2),(2,3),(2,5),(2,7), (3,2),(3,3),(3,5),(3,7)}.",
      "B × A = {(2,1),(2,2),(2,3), (3,1),(3,2),(3,3), (5,1),(5,2),(5,3), (7,1),(7,2),(7,3)}.",
    ],
    [
      "A = {1, 2, 3}, B = 10-க்குக் குறைவான பகா எண்கள் = {2, 3, 5, 7}.",
      "A × B = {(1,2),(1,3),(1,5),(1,7), (2,2),(2,3),(2,5),(2,7), (3,2),(3,3),(3,5),(3,7)}.",
      "B × A = {(2,1),(2,2),(2,3), (3,1),(3,2),(3,3), (5,1),(5,2),(5,3), (7,1),(7,2),(7,3)}.",
    ],
    [
      "A = {1, 2, 3}. 10-ku kuraivaana prime numbers B = {2, 3, 5, 7}.",
      "A × B = {(1,2),(1,3),(1,5),(1,7), (2,2),(2,3),(2,5),(2,7), (3,2),(3,3),(3,5),(3,7)} (12 pairs).",
      "B × A = {(2,1),(2,2),(2,3), (3,1),(3,2),(3,3), (5,1),(5,2),(5,3), (7,1),(7,2),(7,3)} (12 pairs).",
    ],
    "n(A × B) = n(B × A) = 12 pairs.",
    "n(A × B) = n(B × A) = 12 ஜோடிகள்.",
    "n(A × B) = n(B × A) = 12 pairs."
  ),
  "exercise-2": buildExSteps(
    [
      "Given B × A = {(-2, 3), (-2, 4), (0, 3), (0, 4), (3, 3), (3, 4)}.",
      "In B × A, the FIRST coordinates belong to set B: -2, 0, 3.",
      "The SECOND coordinates belong to set A: 3, 4.",
    ],
    [
      "கொடுக்கப்பட்டது: B × A = {(-2, 3), (-2, 4), (0, 3), (0, 4), (3, 3), (3, 4)}.",
      "முதல் எண்கள் கணம் B = {-2, 0, 3}.",
      "இரண்டாவது எண்கள் கணம் A = {3, 4}.",
    ],
    [
      "B × A = {(-2, 3), (-2, 4), (0, 3), (0, 4), (3, 3), (3, 4)}.",
      "B × A-la FIRST numbers ellam B: {-2, 0, 3}.",
      "SECOND numbers ellam A: {3, 4}.",
    ],
    "A = {3, 4} and B = {-2, 0, 3}.",
    "A = {3, 4} மற்றும் B = {-2, 0, 3}.",
    "A = {3, 4} & B = {-2, 0, 3}."
  ),
  "exercise-3": buildExSteps(
    [
      "Given A = {5, 6}, B = {4, 5, 6}, C = {5, 6, 7}.",
      "LHS: A × A = {(5, 5), (5, 6), (6, 5), (6, 6)}.",
      "B × B has 9 pairs (from {4, 5, 6}) and C × C has 9 pairs (from {5, 6, 7}).",
      "RHS: Common pairs in (B × B) ∩ (C × C) are {(5, 5), (5, 6), (6, 5), (6, 6)}.",
    ],
    [
      "A = {5, 6}, B = {4, 5, 6}, C = {5, 6, 7}.",
      "LHS: A × A = {(5, 5), (5, 6), (6, 5), (6, 6)}.",
      "RHS: (B × B) ∩ (C × C) = {(5, 5), (5, 6), (6, 5), (6, 6)}.",
    ],
    [
      "A = {5, 6}, B = {4, 5, 6}, C = {5, 6, 7}.",
      "LHS: A × A = {(5, 5), (5, 6), (6, 5), (6, 6)}.",
      "RHS: B × B & C × C rendulayum common pairs = {(5, 5), (5, 6), (6, 5), (6, 6)}.",
    ],
    "LHS = RHS: A × A = (B × B) ∩ (C × C) verified!",
    "LHS = RHS நிரூபிக்கப்பட்டது!",
    "LHS = RHS verified!"
  ),
  "exercise-4": buildExSteps(
    [
      "Given A = {1, 2, 3}, B = {2, 3, 5}, C = {3, 4}, D = {1, 3, 5}.",
      "Find intersections: A ∩ C = {3}, and B ∩ D = {3, 5}.",
      "LHS: (A ∩ C) × (B ∩ D) = {3} × {3, 5} = {(3, 3), (3, 5)}.",
      "RHS: A × B has 9 pairs, C × D has 6 pairs; their common pairs (A × B) ∩ (C × D) = {(3, 3), (3, 5)}.",
    ],
    [
      "A ∩ C = {3}, B ∩ D = {3, 5}.",
      "LHS: (A ∩ C) × (B ∩ D) = {(3, 3), (3, 5)}.",
      "RHS: (A × B) ∩ (C × D) = {(3, 3), (3, 5)}.",
    ],
    [
      "Modhalla brackets: A ∩ C = {3}, B ∩ D = {3, 5}.",
      "LHS: {3} × {3, 5} = {(3, 3), (3, 5)}.",
      "RHS: A × B & C × D rendulayum common pairs = {(3, 3), (3, 5)}.",
    ],
    "LHS = RHS = {(3, 3), (3, 5)} — True!",
    "LHS = RHS = {(3, 3), (3, 5)} — உண்மை!",
    "LHS = RHS = {(3, 3), (3, 5)} — True!"
  ),
  "exercise-5": buildExSteps(
    [
      "First list the sets: A = {0, 1} (whole < 2), B = {2, 3, 4} (1 < x ≤ 4), C = {3, 5}.",
      "Part (i): B ∪ C = {2, 3, 4, 5} ⇒ LHS: A × (B ∪ C) = {(0,2),(0,3),(0,4),(0,5),(1,2),(1,3),(1,4),(1,5)}.",
      "Part (i) RHS: (A × B) ∪ (A × C) gives the exact same 8 pairs!",
      "Part (ii): B ∩ C = {3} ⇒ LHS: A × (B ∩ C) = {(0,3), (1,3)} = (A × B) ∩ (A × C).",
      "Part (iii): A ∪ B = {0, 1, 2, 3, 4} ⇒ LHS: (A ∪ B) × C = 10 pairs = (A × C) ∪ (B × C).",
    ],
    [
      "கணங்கள்: A = {0, 1}, B = {2, 3, 4}, C = {3, 5}.",
      "பகுதி (i): B ∪ C = {2, 3, 4, 5} ⇒ A × (B ∪ C) = (A × B) ∪ (A × C) (8 ஜோடிகள்).",
      "பகுதி (ii): B ∩ C = {3} ⇒ A × (B ∩ C) = {(0,3), (1,3)} = (A × B) ∩ (A × C).",
      "பகுதி (iii): A ∪ B = {0, 1, 2, 3, 4} ⇒ (A ∪ B) × C = (A × C) ∪ (B × C) (10 ஜோடிகள்).",
    ],
    [
      "First sets list pannunga: A = {0, 1}, B = {2, 3, 4}, C = {3, 5}.",
      "Part (i): B ∪ C = {2, 3, 4, 5} ⇒ A × (B ∪ C) la 8 pairs = (A × B) ∪ (A × C).",
      "Part (ii): B ∩ C = {3} ⇒ A × (B ∩ C) = {(0,3), (1,3)} = (A × B) ∩ (A × C).",
      "Part (iii): A ∪ B = {0, 1, 2, 3, 4} ⇒ (A ∪ B) × C la 10 pairs = (A × C) ∪ (B × C).",
    ],
    "All three distributive properties (i), (ii), (iii) are verified!",
    "மூன்று பங்கீட்டுப் பண்புகளும் நிரூபிக்கப்பட்டன!",
    "Ellaa 3 properties-um LHS = RHS verified!"
  ),
  "exercise-6": buildExSteps(
    [
      "List sets: A = {1, 2, 3, 4, 5, 6, 7}, B = {2, 3, 5, 7}, C = {2}.",
      "Part (i): A ∩ B = {2, 3, 5, 7} ⇒ LHS: (A ∩ B) × C = {(2,2), (3,2), (5,2), (7,2)}.",
      "Part (i) RHS: (A × C) ∩ (B × C) = {(2,2), (3,2), (5,2), (7,2)} = LHS!",
      "Part (ii): B - C = {3, 5, 7} ⇒ LHS: A × (B - C) = 7 × 3 = 21 pairs.",
      "Part (ii) RHS: (A × B) - (A × C) removes the 7 pairs ending in 2 from 28 pairs = 21 pairs = LHS!",
    ],
    [
      "கணங்கள்: A = {1..7}, B = {2, 3, 5, 7}, C = {2}.",
      "பகுதி (i): A ∩ B = {2, 3, 5, 7} ⇒ (A ∩ B) × C = {(2,2), (3,2), (5,2), (7,2)} = (A × C) ∩ (B × C).",
      "பகுதி (ii): B - C = {3, 5, 7} ⇒ A × (B - C) = 21 ஜோடிகள் = (A × B) - (A × C).",
    ],
    [
      "Sets: A = {1..7}, B = {2, 3, 5, 7}, C = {2}.",
      "Part (i): A ∩ B = {2, 3, 5, 7} ⇒ (A ∩ B) × C = {(2,2), (3,2), (5,2), (7,2)} = RHS!",
      "Part (ii): B - C = {3, 5, 7} ⇒ A × (B - C) la 7 × 3 = 21 pairs = (A × B) - (A × C)!",
    ],
    "Both (i) and (ii) are verified (LHS = RHS)!",
    "(i) மற்றும் (ii) இரண்டும் நிரூபிக்கப்பட்டன!",
    "Both (i) & (ii) LHS = RHS verified!"
  ),

  // === 1.2 RELATIONS ===
  "exercise-7": buildExSteps(
    [
      "Given A = {1, 2, 3, 7} and B = {3, 0, -1, 7}.",
      "Check R₁ = {(2,1),(7,1)}: 1 ∉ B ⇒ NOT a relation.",
      "Check R₂ = {(-1,1)}: -1 ∉ A and 1 ∉ B ⇒ NOT a relation.",
      "Check R₃ = {(2,-1),(7,7),(1,3)}: 2,7,1 ∈ A and -1,7,3 ∈ B ⇒ R₃ IS a relation!",
      "Check R₄ = {(7,-1),(0,3),(3,3),(0,7)}: 0 ∉ A ⇒ NOT a relation.",
    ],
    [
      "A = {1, 2, 3, 7}, B = {3, 0, -1, 7}.",
      "R₁: 1 ∉ B ⇒ உறவு அல்ல. R₂: -1 ∉ A ⇒ உறவு அல்ல.",
      "R₃ = {(2,-1),(7,7),(1,3)}: அனைத்தும் A × B-ல் உள்ளன ⇒ R₃ ஒரு உறவு!",
      "R₄: 0 ∉ A ⇒ உறவு அல்ல.",
    ],
    [
      "A = {1, 2, 3, 7}, B = {3, 0, -1, 7}.",
      "R₁: 1 ∉ B ⇒ Relation illa. R₂: -1 ∉ A ⇒ Relation illa.",
      "R₃ = {(2,-1),(7,7),(1,3)}: Ella pairs-um A × B kulla irukku ⇒ R₃ Relation!",
      "R₄: 0 ∉ A ⇒ Relation illa.",
    ],
    "Only R₃ is a relation from A to B.",
    "R₃ மட்டுமே A-லிருந்து B-க்கு உறவு ஆகும்.",
    "R₃ mattum dhaan A to B relation."
  ),
  "exercise-8": buildExSteps(
    [
      "Given A = {1, 2, 3, ..., 45} and R = 'is square of a number' on A.",
      "List valid (x, x²) with x² ≤ 45: 1²=1, 2²=4, 3²=9, 4²=16, 5²=25, 6²=36.",
      "Stop at 6 because 7² = 49 > 45 (not in A).",
      "So R = {(1,1), (2,4), (3,9), (4,16), (5,25), (6,36)} ⊆ A × A.",
    ],
    [
      "A = {1, 2, ..., 45}. x² ≤ 45 வரை உள்ள வர்க்க ஜோடிகளை எழுதுவோம்.",
      "1²=1, 2²=4, 3²=9, 4²=16, 5²=25, 6²=36. (7²=49 > 45 என்பதால் 6 உடன் நிறுத்தவும்).",
      "R = {(1,1), (2,4), (3,9), (4,16), (5,25), (6,36)}.",
    ],
    [
      "A = {1..45}. x² ≤ 45 varaikkum squares ezhudhungaa: 1, 4, 9, 16, 25, 36.",
      "7² = 49 > 45 (A-la illa), so 6 varaikkum stop pannunga.",
      "R = {(1,1), (2,4), (3,9), (4,16), (5,25), (6,36)}.",
    ],
    "Domain = {1, 2, 3, 4, 5, 6}, Range = {1, 4, 9, 16, 25, 36}.",
    "மதிப்பகம் = {1, 2, 3, 4, 5, 6}, வீச்சகம் = {1, 4, 9, 16, 25, 36}.",
    "Domain = {1, 2, 3, 4, 5, 6}, Range = {1, 4, 9, 16, 25, 36}."
  ),
  "exercise-9": buildExSteps(
    [
      "Given R = {(x, y) | y = x + 3, x ∈ {0, 1, 2, 3, 4, 5}}.",
      "Plug each x into y = x + 3: 0→3, 1→4, 2→5, 3→6, 4→7, 5→8.",
      "Domain = all x values = {0, 1, 2, 3, 4, 5}.",
      "Range = all y values = {3, 4, 5, 6, 7, 8}.",
    ],
    [
      "y = x + 3-ல் x = 0, 1, 2, 3, 4, 5 என இடுவோம்:",
      "y = 3, 4, 5, 6, 7, 8.",
      "மதிப்பகம் = {0, 1, 2, 3, 4, 5}, வீச்சகம் = {3, 4, 5, 6, 7, 8}.",
    ],
    [
      "y = x + 3-la x = 0..5 podunga: 0→3, 1→4, 2→5, 3→6, 4→7, 5→8.",
      "Domain = {0, 1, 2, 3, 4, 5}.",
      "Range = {3, 4, 5, 6, 7, 8}.",
    ],
    "Domain = {0, 1, 2, 3, 4, 5} and Range = {3, 4, 5, 6, 7, 8}.",
    "மதிப்பகம் = {0, 1, 2, 3, 4, 5}, வீச்சகம் = {3, 4, 5, 6, 7, 8}.",
    "Domain = {0..5}, Range = {3..8}."
  ),
  "exercise-10": buildExSteps(
    [
      "Part (i): x = 2y with x ∈ {2,3,4,5}, y ∈ {1,2,3,4}.",
      "y=1 ⇒ x=2 ✓; y=2 ⇒ x=4 ✓; y=3 ⇒ x=6 (not in set ✗) ⇒ Roster = {(2,1), (4,2)}.",
      "Part (ii): y = x + 3 with x, y ∈ ℕ < 10 ({1..9}).",
      "x=1→4, 2→5, 3→6, 4→7, 5→8, 6→9 (x=7→10 ≥ 10 stops) ⇒ Roster = {(1,4),(2,5),(3,6),(4,7),(5,8),(6,9)}.",
    ],
    [
      "பகுதி (i): x = 2y ⇒ {(2, 1), (4, 2)}.",
      "பகுதி (ii): y = x + 3 (x, y < 10) ⇒ {(1,4), (2,5), (3,6), (4,7), (5,8), (6,9)}.",
    ],
    [
      "Part (i): x = 2y ⇒ y=1→(2,1), y=2→(4,2) (y=3→x=6 set-la illa).",
      "Part (ii): y = x + 3 (< 10) ⇒ {(1,4), (2,5), (3,6), (4,7), (5,8), (6,9)}.",
    ],
    "(i) {(2,1), (4,2)}; (ii) {(1,4), (2,5), (3,6), (4,7), (5,8), (6,9)}.",
    "(i) {(2,1), (4,2)}; (ii) {(1,4), (2,5), (3,6), (4,7), (5,8), (6,9)}.",
    "(i) {(2,1), (4,2)}; (ii) {(1,4), (2,5), (3,6), (4,7), (5,8), (6,9)}."
  ),
  "exercise-11": buildExSteps(
    [
      "xRy means 'x is the salary of person y', so write each pair as (salary, person).",
      "Assistants (₹10,000): (10000, A₁), (10000, A₂), (10000, A₃), (10000, A₄), (10000, A₅).",
      "Clerks (₹25,000): (25000, C₁), (25000, C₂), (25000, C₃), (25000, C₄).",
      "Managers (₹50,000): (50000, M₁), (50000, M₂), (50000, M₃); Executives: (100000, E₁), (100000, E₂).",
    ],
    [
      "xRy = (சம்பளம், நபர்) என ஜோடியாக எழுதுவோம்:",
      "(10000, A₁)...(10000, A₅), (25000, C₁)...(25000, C₄),",
      "(50000, M₁)...(50000, M₃), (100000, E₁), (100000, E₂).",
    ],
    [
      "xRy na (salary, person) pair pannunga:",
      "(10000, A₁)..(10000, A₅), (25000, C₁)..(25000, C₄),",
      "(50000, M₁)..(50000, M₃), (100000, E₁), (100000, E₂) — motham 14 pairs.",
    ],
    "R contains 14 ordered pairs (salary, employee).",
    "R-ல் மொத்தம் 14 வரிசை ஜோடிகள் உள்ளன.",
    "R-la 14 ordered pairs irukku."
  ),

  // === 1.3 FUNCTIONS ===
  "exercise-12": buildExSteps(
    [
      "Given f = {(x, y) | x, y ∈ ℕ and y = 2x}.",
      "For x = 1, 2, 3, ... we get y = 2, 4, 6, ...",
      "Domain = ℕ = {1, 2, 3, ...}; Co-domain = ℕ = {1, 2, 3, ...}; Range = {2, 4, 6, ...}.",
      "Every x ∈ ℕ has a unique output 2x ∈ ℕ, so YES, f is a function.",
    ],
    [
      "y = 2x, x, y ∈ ℕ ⇒ f = {(1,2), (2,4), (3,6), ...}.",
      "மதிப்பகம் = ℕ, துணை மதிப்பகம் = ℕ, வீச்சகம் = {2, 4, 6, ...}.",
      "ஒவ்வொரு x-க்கும் ஒரே ஒரு வெளியீடு உள்ளதால் f ஒரு சார்பு ஆகும்.",
    ],
    [
      "y = 2x ⇒ (1,2), (2,4), (3,6), ...",
      "Domain = ℕ, Co-domain = ℕ, Range = {2, 4, 6, ...}.",
      "Ovvoru x-kum unique output irukku, so f oru Function!",
    ],
    "Yes, f is a function; Range = {2, 4, 6, ...}.",
    "ஆம், f ஒரு சார்பு; வீச்சகம் = {2, 4, 6, ...}.",
    "Yes, f is a function; Range = {2, 4, 6, ...}."
  ),
  "exercise-13": buildExSteps(
    [
      "Given X = {3, 4, 6, 8} and f(x) = x² + 1.",
      "Compute outputs: f(3)=10, f(4)=17, f(6)=37, f(8)=65.",
      "So R = {(3, 10), (4, 17), (6, 37), (8, 65)}.",
      "Every x ∈ X has a unique image in ℕ ⇒ Yes, R is a function from X to ℕ.",
    ],
    [
      "f(x) = x² + 1: f(3)=10, f(4)=17, f(6)=37, f(8)=65.",
      "R = {(3, 10), (4, 17), (6, 37), (8, 65)}.",
      "ஒவ்வொரு x ∈ X-க்கும் ℕ-ல் ஒரே நிழல் உரு உள்ளதால் R ஒரு சார்பு.",
    ],
    [
      "f(3)=10, f(4)=17, f(6)=37, f(8)=65.",
      "R = {(3, 10), (4, 17), (6, 37), (8, 65)}.",
      "Ella x-kum ℕ-la unique output irukku ⇒ Yes, R is a Function!",
    ],
    "Yes, R is a function from X to ℕ.",
    "ஆம், R என்பது X-லிருந்து ℕ-க்கு ஒரு சார்பு.",
    "Yes, R is a function from X to ℕ."
  ),
  "exercise-14": buildExSteps(
    [
      "Given f(x) = x² - 5x + 6.",
      "(i) f(-1) = (-1)² - 5(-1) + 6 = 1 + 5 + 6 = 12.",
      "(ii) f(2a) = (2a)² - 5(2a) + 6 = 4a² - 10a + 6.",
      "(iii) f(2) = 2² - 5(2) + 6 = 4 - 10 + 6 = 0.",
      "(iv) f(x - 1) = (x - 1)² - 5(x - 1) + 6 = (x² - 2x + 1) - 5x + 5 + 6 = x² - 7x + 12.",
    ],
    [
      "f(x) = x² - 5x + 6:",
      "(i) f(-1) = 1 + 5 + 6 = 12.",
      "(ii) f(2a) = 4a² - 10a + 6.",
      "(iii) f(2) = 4 - 10 + 6 = 0.",
      "(iv) f(x - 1) = x² - 7x + 12.",
    ],
    [
      "f(x) = x² - 5x + 6:",
      "(i) f(-1) = 1 + 5 + 6 = 12.",
      "(ii) f(2a) = 4a² - 10a + 6.",
      "(iii) f(2) = 4 - 10 + 6 = 0.",
      "(iv) f(x - 1) = x² - 7x + 12.",
    ],
    "(i) 12; (ii) 4a² - 10a + 6; (iii) 0; (iv) x² - 7x + 12.",
    "(i) 12; (ii) 4a² - 10a + 6; (iii) 0; (iv) x² - 7x + 12.",
    "(i) 12; (ii) 4a² - 10a + 6; (iii) 0; (iv) x² - 7x + 12."
  ),
  "exercise-15": buildExSteps(
    [
      "Read y-values from the graph: (i) f(0) = 9, f(7) = 6, f(2) = 6, f(10) = 0.",
      "(ii) When y = f(x) = 1 on the graph, x = 9.5.",
      "(iii) Domain (x-axis span) = {x | 0 ≤ x ≤ 10}; Range (y-axis span) = {y | 0 ≤ y ≤ 9}.",
      "(iv) Image of 6 = f(6) = 5.",
    ],
    [
      "(i) f(0)=9, f(7)=6, f(2)=6, f(10)=0.",
      "(ii) f(x)=1 எனில் x = 9.5.",
      "(iii) மதிப்பகம்: 0 ≤ x ≤ 10; வீச்சகம்: 0 ≤ y ≤ 9.",
      "(iv) 6-ன் நிழல் உரு f(6) = 5.",
    ],
    [
      "(i) Graph-la paatha: f(0)=9, f(7)=6, f(2)=6, f(10)=0.",
      "(ii) f(x)=1 varumbodhu x = 9.5.",
      "(iii) Domain: 0 ≤ x ≤ 10; Range: 0 ≤ y ≤ 9.",
      "(iv) Image of 6 = f(6) = 5.",
    ],
    "f(0)=9, f(7)=6, f(2)=6, f(10)=0; x=9.5; Image of 6 is 5.",
    "f(0)=9, f(7)=6, f(2)=6, f(10)=0; x=9.5; f(6)=5.",
    "f(0)=9, f(7)=6, f(2)=6, f(10)=0; x=9.5; f(6)=5."
  ),
  "exercise-16": buildExSteps(
    [
      "Given f(x) = 2x + 5.",
      "Find f(x + 2) = 2(x + 2) + 5 = 2x + 4 + 5 = 2x + 9.",
      "Find f(2) = 2(2) + 5 = 9.",
      "Subtract and divide by x: [f(x + 2) - f(2)] / x = [(2x + 9) - 9] / x = 2x / x = 2.",
    ],
    [
      "f(x + 2) = 2(x + 2) + 5 = 2x + 9; f(2) = 9.",
      "[(2x + 9) - 9] / x = 2x / x = 2.",
    ],
    [
      "f(x + 2) = 2(x + 2) + 5 = 2x + 9, and f(2) = 9.",
      "Ippo [(2x + 9) - 9] / x = 2x / x = 2.",
    ],
    "2",
    "2",
    "2"
  ),
  "exercise-17": buildExSteps(
    [
      "Given f(x) = 2x - 3.",
      "(i) f(0) = -3, f(1) = -1 ⇒ (f(0) + f(1))/2 = (-3 + (-1))/2 = -4/2 = -2.",
      "(ii) f(x) = 0 ⇒ 2x - 3 = 0 ⇒ x = 3/2.",
      "(iii) f(x) = x ⇒ 2x - 3 = x ⇒ x = 3.",
      "(iv) f(x) = f(1 - x) ⇒ 2x - 3 = 2(1 - x) - 3 = -2x - 1 ⇒ 4x = 2 ⇒ x = 1/2.",
    ],
    [
      "(i) (-3 - 1)/2 = -2.",
      "(ii) 2x - 3 = 0 ⇒ x = 3/2.",
      "(iii) 2x - 3 = x ⇒ x = 3.",
      "(iv) 2x - 3 = 2(1 - x) - 3 ⇒ 4x = 2 ⇒ x = 1/2.",
    ],
    [
      "(i) f(0)=-3, f(1)=-1 ⇒ (-3 - 1)/2 = -2.",
      "(ii) 2x - 3 = 0 ⇒ x = 3/2.",
      "(iii) 2x - 3 = x ⇒ x = 3.",
      "(iv) 2x - 3 = 2(1 - x) - 3 ⇒ 4x = 2 ⇒ x = 1/2.",
    ],
    "(i) -2; (ii) 3/2; (iii) 3; (iv) 1/2.",
    "(i) -2; (ii) 3/2; (iii) 3; (iv) 1/2.",
    "(i) -2; (ii) 3/2; (iii) 3; (iv) 1/2."
  ),
  "exercise-18": buildExSteps(
    [
      "Original square sheet = 24 cm × 24 cm.",
      "Cutting x cm from both ends leaves base length = 24 - 2x and width = 24 - 2x; height = x.",
      "Volume V(x) = length × width × height = x(24 - 2x)².",
      "Expand: V(x) = x(576 - 96x + 4x²) = 4x³ - 96x² + 576x.",
    ],
    [
      "அடிப்பக்க நீளம் = 24 - 2x, அகலம் = 24 - 2x, உயரம் = x.",
      "கன அளவு V(x) = x(24 - 2x)² = 4x³ - 96x² + 576x.",
    ],
    [
      "2 sides-layum x cut panna base = 24 - 2x, height = x.",
      "Volume V(x) = x(24 - 2x)² = 4x³ - 96x² + 576x.",
    ],
    "V(x) = 4x³ - 96x² + 576x.",
    "V(x) = 4x³ - 96x² + 576x.",
    "V(x) = 4x³ - 96x² + 576x."
  ),
  "exercise-19": buildExSteps(
    [
      "Given f(x) = 3 - 2x.",
      "LHS: f(x²) = 3 - 2x².",
      "RHS: (f(x))² = (3 - 2x)² = 9 - 12x + 4x².",
      "Equate: 3 - 2x² = 9 - 12x + 4x² ⇒ 6x² - 12x + 6 = 0 ⇒ x² - 2x + 1 = 0 ⇒ (x - 1)² = 0.",
    ],
    [
      "LHS: f(x²) = 3 - 2x²; RHS: (3 - 2x)² = 9 - 12x + 4x².",
      "6x² - 12x + 6 = 0 ⇒ (x - 1)² = 0 ⇒ x = 1.",
    ],
    [
      "LHS: f(x²) = 3 - 2x²; RHS: (3 - 2x)² = 9 - 12x + 4x².",
      "Equal panna: 6x² - 12x + 6 = 0 ⇒ (x - 1)² = 0 ⇒ x = 1.",
    ],
    "x = 1",
    "x = 1",
    "x = 1"
  ),
  "exercise-20": buildExSteps(
    [
      "Given speed of the plane = 500 km/hour, time = t hours.",
      "Formula: Distance = Speed × Time.",
      "Substitute speed = 500 ⇒ d(t) = 500t.",
    ],
    [
      "வேகம் = 500 கி.மீ/மணி, நேரம் = t மணி.",
      "தூரம் = வேகம் × நேரம் ⇒ d(t) = 500t.",
    ],
    [
      "Speed = 500 km/h, Time = t.",
      "Distance d(t) = Speed × Time = 500t.",
    ],
    "d(t) = 500t",
    "d(t) = 500t",
    "d(t) = 500t"
  ),
  "exercise-21": buildExSteps(
    [
      "(i) Each forehand length x has a unique height y ⇒ Yes, it is a function.",
      "(ii) From (35, 56) and (45, 65): slope a = (65 - 56)/(45 - 35) = 9/10 = 0.9; b = 56 - 0.9(35) = 24.5.",
      "(iii) When x = 40: y = 0.9(40) + 24.5 = 36 + 24.5 = 60.5 inches.",
      "(iv) When y = 53.3: 0.9x + 24.5 = 53.3 ⇒ 0.9x = 28.8 ⇒ x = 32 cm.",
    ],
    [
      "(i) ஆம், சார்பு ஆகும். (ii) a = 0.9, b = 24.5.",
      "(iii) x = 40 எனில் y = 60.5 அங்குலம்.",
      "(iv) y = 53.3 எனில் x = 32 செ.மீ.",
    ],
    [
      "(i) Yes, function. (ii) a = 0.9, b = 24.5.",
      "(iii) x = 40 na y = 0.9(40) + 24.5 = 60.5 inches.",
      "(iv) y = 53.3 na x = 32 cm.",
    ],
    "(i) Yes; (ii) a=0.9, b=24.5; (iii) 60.5 in; (iv) 32 cm.",
    "(i) ஆம்; (ii) a=0.9, b=24.5; (iii) 60.5 அங்குலம்; (iv) 32 செ.மீ.",
    "(i) Yes; (ii) a=0.9, b=24.5; (iii) 60.5 in; (iv) 32 cm."
  ),

  // === 1.4 TYPES OF FUNCTIONS ===
  "exercise-22": buildExSteps(
    [
      "Draw vertical lines through each graph and count the intersection points.",
      "(i) & (iii): A vertical line cuts the curve at 2 points ⇒ NOT functions.",
      "(ii) & (iv): Every vertical line cuts at most 1 point ⇒ ARE functions.",
    ],
    [
      "(i), (iii): குத்துக்கோடு 2 புள்ளிகளில் வெட்டுகிறது ⇒ சார்பு அல்ல.",
      "(ii), (iv): 1 புள்ளியில் மட்டுமே வெட்டுகிறது ⇒ சார்புகள்!",
    ],
    [
      "(i) & (iii): Vertical line 2 points-la cut pannudhu ⇒ Not functions.",
      "(ii) & (iv): At most 1 point cut pannudhu ⇒ Functions!",
    ],
    "(ii) and (iv) are functions; (i) and (iii) are not.",
    "(ii) மற்றும் (iv) சார்புகள்; (i), (iii) சார்பு அல்ல.",
    "(ii) & (iv) functions; (i) & (iii) not functions."
  ),
  "exercise-23": buildExSteps(
    [
      "Given A = {2, 4, 6, 10, 12} and f(x) = x/2 - 1.",
      "Compute pairs: f(2)=0, f(4)=1, f(6)=2, f(10)=4, f(12)=5.",
      "Ordered pairs: f = {(2,0), (4,1), (6,2), (10,4), (12,5)}.",
      "Table / Arrow / Graph show each x ∈ A mapped to its unique y ∈ B (9 in B is unused).",
    ],
    [
      "f(2)=0, f(4)=1, f(6)=2, f(10)=4, f(12)=5.",
      "வரிசை ஜோடிகள்: f = {(2,0), (4,1), (6,2), (10,4), (12,5)}.",
    ],
    [
      "f(2)=0, f(4)=1, f(6)=2, f(10)=4, f(12)=5.",
      "Ordered pairs: f = {(2,0), (4,1), (6,2), (10,4), (12,5)}.",
    ],
    "f = {(2,0), (4,1), (6,2), (10,4), (12,5)}.",
    "f = {(2,0), (4,1), (6,2), (10,4), (12,5)}.",
    "f = {(2,0), (4,1), (6,2), (10,4), (12,5)}."
  ),
  "exercise-24": buildExSteps(
    [
      "Given f = {(1, 2), (2, 2), (3, 2), (4, 3), (5, 4)}.",
      "(i) Arrow diagram: 1, 2, 3 all point to 2; 4 → 3; 5 → 4.",
      "(ii) Table form: x = 1, 2, 3, 4, 5 | f(x) = 2, 2, 2, 3, 4.",
      "(iii) Graph: Plot the 5 points (1,2), (2,2), (3,2), (4,3), (5,4).",
    ],
    [
      "(i) அம்புக்குறி படம்: 1, 2, 3 → 2; 4 → 3; 5 → 4.",
      "(ii) அட்டவணை: x = 1,2,3,4,5 | f(x) = 2,2,2,3,4.",
      "(iii) வரைபடத்தில் 5 புள்ளிகளைக் குறிக்கவும்.",
    ],
    [
      "(i) Arrow diagram: 1, 2, 3 ellam 2-ku pogum; 4 → 3; 5 → 4.",
      "(ii) Table: x = 1,2,3,4,5 | f(x) = 2,2,2,3,4.",
      "(iii) Graph-la 5 points plot pannunga.",
    ],
    "Represented in arrow diagram, table, and graph forms.",
    "அம்புக்குறி, அட்டவணை மற்றும் வரைபடம் என மூன்றிலும் காட்டப்பட்டது.",
    "Arrow, table & graph 3 forms-um ready!"
  ),
  "exercise-25": buildExSteps(
    [
      "Given f: ℕ → ℕ, f(x) = 2x - 1.",
      "One-One check: Let f(x₁) = f(x₂) ⇒ 2x₁ - 1 = 2x₂ - 1 ⇒ 2x₁ = 2x₂ ⇒ x₁ = x₂ (One-One ✓).",
      "Onto check: Range = {1, 3, 5, 7, ...} (odd numbers only). Even numbers like 2, 4 ∈ ℕ have no pre-image ⇒ Not Onto.",
    ],
    [
      "2x₁ - 1 = 2x₂ - 1 ⇒ x₁ = x₂ (ஒன்றுக்கொன்றான சார்பு).",
      "வீச்சகம் = {1, 3, 5, ...} ⊂ ℕ (2, 4 போன்ற இரட்டை எண்கள் இல்லை ⇒ மேல் சார்பு அல்ல).",
    ],
    [
      "2x₁ - 1 = 2x₂ - 1 ⇒ x₁ = x₂ (so One-One ✓).",
      "Range = {1, 3, 5, ...} only! Even numbers 2, 4 miss aagudhu ⇒ Not Onto.",
    ],
    "f is One-One, but Not Onto.",
    "f ஒன்றுக்கொன்றான சார்பு, ஆனால் மேல் சார்பு அல்ல.",
    "f is One-One, but Not Onto."
  ),
  "exercise-26": buildExSteps(
    [
      "Given f: ℕ → ℕ, f(m) = m² + m + 3.",
      "Suppose f(m₁) = f(m₂) ⇒ m₁² + m₁ + 3 = m₂² + m₂ + 3.",
      "Rearrange: (m₁² - m₂²) + (m₁ - m₂) = 0 ⇒ (m₁ - m₂)(m₁ + m₂ + 1) = 0.",
      "Since m₁, m₂ ∈ ℕ, m₁ + m₂ + 1 ≥ 3 ≠ 0 ⇒ m₁ - m₂ = 0 ⇒ m₁ = m₂ (One-One ✓).",
    ],
    [
      "f(m₁) = f(m₂) ⇒ (m₁ - m₂)(m₁ + m₂ + 1) = 0.",
      "m₁, m₂ ∈ ℕ என்பதால் m₁ + m₂ + 1 ≠ 0 ⇒ m₁ = m₂.",
    ],
    [
      "f(m₁) = f(m₂) ⇒ (m₁ - m₂)(m₁ + m₂ + 1) = 0.",
      "m₁, m₂ ∈ ℕ na m₁ + m₂ + 1 ≥ 3 (zero aagaadhu) ⇒ m₁ = m₂ (One-One ✓).",
    ],
    "Hence f is a One-One function.",
    "எனவே f ஒரு ஒன்றுக்கொன்றான சார்பு.",
    "Hence f is One-One!"
  ),
  "exercise-27": buildExSteps(
    [
      "Given A = {1, 2, 3, 4}, B = ℕ, f(x) = x³.",
      "(i) Compute outputs: 1³=1, 2³=8, 3³=27, 4³=64 ⇒ Range = {1, 8, 27, 64}.",
      "(ii) Distinct inputs give distinct cubes ⇒ One-One. Range ⊂ ℕ (e.g. 2 has no pre-image) ⇒ Into.",
    ],
    [
      "(i) 1³=1, 2³=8, 3³=27, 4³=64 ⇒ வீச்சகம் = {1, 8, 27, 64}.",
      "(ii) வெவ்வேறு வெளியீடுகள் (One-One) மற்றும் வீச்சகம் ≠ ℕ (Into).",
    ],
    [
      "(i) Cubes: 1, 8, 27, 64 ⇒ Range = {1, 8, 27, 64}.",
      "(ii) Different outputs ⇒ One-One; Range ⊂ ℕ ⇒ Into.",
    ],
    "Range = {1, 8, 27, 64}; f is One-One and Into.",
    "வீச்சகம் = {1, 8, 27, 64}; ஒன்றுக்கொன்றான மற்றும் உட்சார்பு.",
    "Range = {1, 8, 27, 64}; One-One & Into."
  ),
  "exercise-28": buildExSteps(
    [
      "(i) f(x) = 2x + 1 on ℝ → ℝ: 2x₁ + 1 = 2x₂ + 1 ⇒ x₁ = x₂ (One-One), and x = (y-1)/2 ∈ ℝ (Onto) ⇒ Bijective ✓.",
      "(ii) f(x) = 3 - 4x² on ℝ → ℝ: f(1) = -1 and f(-1) = -1 ⇒ Not One-One ⇒ Not Bijective.",
    ],
    [
      "(i) f(x) = 2x + 1 ⇒ ஒன்றுக்கொன்றான மற்றும் மேல் சார்பு ⇒ இருபுறச் சார்பு (Bijective).",
      "(ii) f(1) = f(-1) = -1 ⇒ ஒன்றுக்கொன்றானதல்ல ⇒ இருபுறச் சார்பு அல்ல.",
    ],
    [
      "(i) f(x) = 2x + 1: One-One + Onto ⇒ Bijective ✓.",
      "(ii) f(x) = 3 - 4x²: f(1) = f(-1) = -1 ⇒ Not One-One ⇒ Not Bijective.",
    ],
    "(i) Bijective; (ii) Not Bijective.",
    "(i) இருபுறச் சார்பு; (ii) இருபுறச் சார்பு அல்ல.",
    "(i) Bijective; (ii) Not Bijective."
  ),
  "exercise-29": buildExSteps(
    [
      "Given A = {-1, 1}, B = {0, 2}, and f(x) = ax + b is Onto.",
      "Case 1: f(-1) = 0, f(1) = 2 ⇒ -a + b = 0 and a + b = 2 ⇒ adding gives 2b = 2 ⇒ b = 1, a = 1.",
      "Case 2: f(-1) = 2, f(1) = 0 ⇒ -a + b = 2 and a + b = 0 ⇒ adding gives 2b = 2 ⇒ b = 1, a = -1.",
    ],
    [
      "வகை 1: f(-1)=0, f(1)=2 ⇒ b = 1, a = 1.",
      "வகை 2: f(-1)=2, f(1)=0 ⇒ b = 1, a = -1.",
    ],
    [
      "Case 1: f(-1)=0, f(1)=2 ⇒ add panna 2b = 2 ⇒ b = 1, a = 1.",
      "Case 2: f(-1)=2, f(1)=0 ⇒ b = 1, a = -1.",
    ],
    "b = 1 and a = 1 or a = -1.",
    "b = 1 மற்றும் a = 1 அல்லது -1.",
    "b = 1 and a = 1 or -1."
  ),
  "exercise-30": buildExSteps(
    [
      "Branches: x > 1 → x + 2 | -1 ≤ x ≤ 1 → 2 | -3 < x < -1 → x - 1.",
      "(i) f(3): 3 > 1 ⇒ 3 + 2 = 5.",
      "(ii) f(0): -1 ≤ 0 ≤ 1 ⇒ 2.",
      "(iii) f(-1.5): -3 < -1.5 < -1 ⇒ -1.5 - 1 = -2.5.",
      "(iv) f(2) + f(-2) = (2 + 2) + (-2 - 1) = 4 + (-3) = 1.",
    ],
    [
      "(i) f(3) = 3 + 2 = 5; (ii) f(0) = 2.",
      "(iii) f(-1.5) = -1.5 - 1 = -2.5; (iv) f(2) + f(-2) = 4 - 3 = 1.",
    ],
    [
      "(i) f(3): 3 > 1 ⇒ 3 + 2 = 5. (ii) f(0): -1 ≤ 0 ≤ 1 ⇒ 2.",
      "(iii) f(-1.5) = -1.5 - 1 = -2.5. (iv) f(2)+f(-2) = 4 + (-3) = 1.",
    ],
    "(i) 5; (ii) 2; (iii) -2.5; (iv) 1.",
    "(i) 5; (ii) 2; (iii) -2.5; (iv) 1.",
    "(i) 5; (ii) 2; (iii) -2.5; (iv) 1."
  ),
  "exercise-31": buildExSteps(
    [
      "Branches: [-5,2) → 6x+1 | [2,6) → 5x²-1 | [6,9] → 3x-4.",
      "(i) f(-3) + f(2) = (6(-3)+1) + (5(2²)-1) = -17 + 19 = 2.",
      "(ii) f(7) - f(1) = (3(7)-4) - (6(1)+1) = 17 - 7 = 10.",
      "(iii) 2f(4) + f(8) = 2(5(16)-1) + (3(8)-4) = 2(79) + 20 = 178.",
      "(iv) [2f(-2) - f(6)] / [f(4) + f(-2)] = [2(-11) - 14] / [79 - 11] = -36 / 68 = -9/17.",
    ],
    [
      "(i) f(-3)+f(2) = -17 + 19 = 2.",
      "(ii) f(7)-f(1) = 17 - 7 = 10.",
      "(iii) 2f(4)+f(8) = 158 + 20 = 178.",
      "(iv) [2(-11) - 14] / [79 - 11] = -36/68 = -9/17.",
    ],
    [
      "(i) f(-3)+f(2) = -17 + 19 = 2.",
      "(ii) f(7)-f(1) = 17 - 7 = 10.",
      "(iii) 2f(4)+f(8) = 2(79) + 20 = 178.",
      "(iv) (-22 - 14) / (79 - 11) = -36/68 = -9/17.",
    ],
    "(i) 2; (ii) 10; (iii) 178; (iv) -9/17.",
    "(i) 2; (ii) 10; (iii) 178; (iv) -9/17.",
    "(i) 2; (ii) 10; (iii) 178; (iv) -9/17."
  ),
  "exercise-32": buildExSteps(
    [
      "Given S(t) = ½gt² + at + b with t ≥ 0, g > 0.",
      "Let S(t₁) = S(t₂) ⇒ ½g(t₁² - t₂²) + a(t₁ - t₂) = 0.",
      "Factor: (t₁ - t₂)[½g(t₁ + t₂) + a] = 0.",
      "Since t₁, t₂ ≥ 0 and g, a > 0, the bracket is positive (≠ 0) ⇒ t₁ = t₂ (One-One ✓).",
    ],
    [
      "S(t₁) = S(t₂) ⇒ (t₁ - t₂)[½g(t₁ + t₂) + a] = 0.",
      "t₁, t₂ ≥ 0 மற்றும் g > 0 என்பதால் t₁ = t₂ (ஒன்றுக்கொன்றான சார்பு).",
    ],
    [
      "S(t₁) = S(t₂) ⇒ (t₁ - t₂)[½g(t₁ + t₂) + a] = 0.",
      "t ≥ 0 & g > 0 na bracket zero aagaadhu ⇒ t₁ = t₂ (One-One ✓).",
    ],
    "Yes, S(t) is a One-One function.",
    "ஆம், S(t) ஒரு ஒன்றுக்கொன்றான சார்பு.",
    "Yes, S(t) is One-One!"
  ),
  "exercise-33": buildExSteps(
    [
      "Given t(C) = 9C/5 + 32.",
      "(i) t(0) = 0 + 32 = 32°F; (ii) t(28) = 9(28)/5 + 32 = 50.4 + 32 = 82.4°F.",
      "(iii) t(-10) = 9(-10)/5 + 32 = -18 + 32 = 14°F.",
      "(iv) t(C) = 212 ⇒ 9C/5 + 32 = 212 ⇒ 9C/5 = 180 ⇒ C = 100°C.",
      "(v) C = F ⇒ C = 9C/5 + 32 ⇒ -4C/5 = 32 ⇒ C = -40°.",
    ],
    [
      "(i) t(0) = 32°F; (ii) t(28) = 82.4°F; (iii) t(-10) = 14°F.",
      "(iv) t(C) = 212 ⇒ C = 100°C; (v) C = F ⇒ -40°.",
    ],
    [
      "(i) t(0)=32°F; (ii) t(28)=82.4°F; (iii) t(-10)=14°F.",
      "(iv) 9C/5 + 32 = 212 ⇒ C = 100°C; (v) C = 9C/5 + 32 ⇒ C = -40°.",
    ],
    "(i) 32°F; (ii) 82.4°F; (iii) 14°F; (iv) 100°C; (v) -40°.",
    "(i) 32°F; (ii) 82.4°F; (iii) 14°F; (iv) 100°C; (v) -40°.",
    "(i) 32°F; (ii) 82.4°F; (iii) 14°F; (iv) 100°C; (v) -40°."
  ),

  // === 1.5 COMPOSITION OF FUNCTIONS ===
  "exercise-34": buildExSteps(
    [
      "(i) f∘g = x² - 6, g∘f = (x - 6)² ⇒ Not equal.",
      "(ii) f∘g = 2/(2x² - 1), g∘f = 8/x² - 1 ⇒ Not equal.",
      "(iii) f∘g = (9 - x)/3, g∘f = (3 - x)/3 ⇒ Not equal.",
      "(iv) f∘g = 3 + (x - 4) = x - 1, g∘f = (3 + x) - 4 = x - 1 ⇒ EQUAL!",
      "(v) f∘g = 4(1 + x)² - 1, g∘f = 4x² ⇒ Not equal.",
    ],
    [
      "(i), (ii), (iii), (v) ஆகியவற்றில் f ∘ g ≠ g ∘ f.",
      "(iv) f∘g = x - 1 மற்றும் g∘f = x - 1 ⇒ சமம்!",
    ],
    [
      "(i), (ii), (iii), (v)-la f ∘ g ≠ g ∘ f.",
      "(iv)-la f∘g = x - 1 & g∘f = x - 1 ⇒ EQUAL!",
    ],
    "Only (iv) gives f ∘ g = g ∘ f = x - 1.",
    "(iv) மட்டுமே f ∘ g = g ∘ f = x - 1.",
    "Only (iv) gives f ∘ g = g ∘ f = x - 1."
  ),
  "exercise-35": buildExSteps(
    [
      "(i) f(x) = 3x + 2, g(x) = 6x - k.",
      "f∘g = 3(6x - k) + 2 = 18x - 3k + 2; g∘f = 6(3x + 2) - k = 18x + 12 - k.",
      "Equate constants: -3k + 2 = 12 - k ⇒ -2k = 10 ⇒ k = -5.",
      "(ii) f(x) = 2x - k, g(x) = 4x + 5 ⇒ 2(4x+5) - k = 4(2x-k) + 5 ⇒ 10 - k = 5 - 4k ⇒ 3k = -5 ⇒ k = -5/3.",
    ],
    [
      "(i) -3k + 2 = 12 - k ⇒ -2k = 10 ⇒ k = -5.",
      "(ii) 10 - k = 5 - 4k ⇒ 3k = -5 ⇒ k = -5/3.",
    ],
    [
      "(i) 18x - 3k + 2 = 18x + 12 - k ⇒ -2k = 10 ⇒ k = -5.",
      "(ii) 8x + 10 - k = 8x - 4k + 5 ⇒ 3k = -5 ⇒ k = -5/3.",
    ],
    "(i) k = -5; (ii) k = -5/3.",
    "(i) k = -5; (ii) k = -5/3.",
    "(i) k = -5; (ii) k = -5/3."
  ),
  "exercise-36": buildExSteps(
    [
      "Given f(x) = 2x - 1 and g(x) = (x + 1)/2.",
      "f(g(x)) = 2((x + 1)/2) - 1 = (x + 1) - 1 = x.",
      "g(f(x)) = ((2x - 1) + 1)/2 = 2x / 2 = x.",
    ],
    [
      "f(g(x)) = 2((x + 1)/2) - 1 = x.",
      "g(f(x)) = (2x - 1 + 1)/2 = 2x/2 = x.",
    ],
    [
      "f(g(x)) = 2((x + 1)/2) - 1 = (x + 1) - 1 = x.",
      "g(f(x)) = ((2x - 1) + 1)/2 = 2x/2 = x.",
    ],
    "Shown: f ∘ g = g ∘ f = x.",
    "நிரூபிக்கப்பட்டது: f ∘ g = g ∘ f = x.",
    "Shown: f ∘ g = g ∘ f = x."
  ),
  "exercise-37": buildExSteps(
    [
      "Given f(x) = x² - 1 and g(x) = x - 2.",
      "Find g(f(a)) = g(a² - 1) = (a² - 1) - 2 = a² - 3.",
      "Set g(f(a)) = 1 ⇒ a² - 3 = 1 ⇒ a² = 4 ⇒ a = ±2.",
    ],
    [
      "g(f(a)) = (a² - 1) - 2 = a² - 3 = 1.",
      "a² = 4 ⇒ a = ±2 (2 அல்லது -2).",
    ],
    [
      "g(f(a)) = (a² - 1) - 2 = a² - 3 = 1.",
      "a² = 4 ⇒ a = ±2 (2 and -2).",
    ],
    "a = 2 or a = -2 (a = ±2).",
    "a = ±2.",
    "a = ±2."
  ),
  "exercise-38": buildExSteps(
    [
      "Given f(x) = 2x + 1, g(x) = x² on ℕ.",
      "(f ∘ g)(x) = f(x²) = 2x² + 1.",
      "(g ∘ f)(x) = g(2x + 1) = (2x + 1)².",
    ],
    [
      "f(g(x)) = 2x² + 1 ⇒ வீச்சகம் = {y | y = 2x² + 1, x ∈ ℕ}.",
      "g(f(x)) = (2x + 1)² ⇒ வீச்சகம் = {y | y = (2x + 1)², x ∈ ℕ}.",
    ],
    [
      "f(g(x)) = 2x² + 1 ⇒ Range = {y | y = 2x² + 1, x ∈ ℕ}.",
      "g(f(x)) = (2x + 1)² ⇒ Range = {y | y = (2x + 1)², x ∈ ℕ}.",
    ],
    "Range(f∘g) = {2x²+1, x∈ℕ}; Range(g∘f) = {(2x+1)², x∈ℕ}.",
    "Range(f∘g) = {2x²+1, x∈ℕ}; Range(g∘f) = {(2x+1)², x∈ℕ}.",
    "Range(f∘g) = {2x²+1, x∈ℕ}; Range(g∘f) = {(2x+1)², x∈ℕ}."
  ),
  "exercise-39": buildExSteps(
    [
      "Given f(x) = x² - 1.",
      "(i) (f ∘ f)(x) = f(x² - 1) = (x² - 1)² - 1 = (x⁴ - 2x² + 1) - 1 = x⁴ - 2x².",
      "(ii) (f ∘ f ∘ f)(x) = f(x⁴ - 2x²) = (x⁴ - 2x²)² - 1.",
    ],
    [
      "(i) f(f(x)) = (x² - 1)² - 1 = x⁴ - 2x².",
      "(ii) f(f(f(x))) = (x⁴ - 2x²)² - 1.",
    ],
    [
      "(i) f(f(x)) = (x² - 1)² - 1 = x⁴ - 2x².",
      "(ii) f(f(f(x))) = (x⁴ - 2x²)² - 1.",
    ],
    "(i) x⁴ - 2x²; (ii) (x⁴ - 2x²)² - 1.",
    "(i) x⁴ - 2x²; (ii) (x⁴ - 2x²)² - 1.",
    "(i) x⁴ - 2x²; (ii) (x⁴ - 2x²)² - 1."
  ),
  "exercise-40": buildExSteps(
    [
      "Given f(x) = x⁵ and g(x) = x⁴ on ℝ → ℝ.",
      "f(x) = x⁵: x₁⁵ = x₂⁵ ⇒ x₁ = x₂ (odd power keeps sign) ⇒ f is One-One.",
      "g(x) = x⁴: g(-1) = 1 and g(1) = 1 ⇒ g is NOT One-One.",
      "(f ∘ g)(x) = (x⁴)⁵ = x²⁰: (-1)²⁰ = 1²⁰ = 1 ⇒ f ∘ g is NOT One-One.",
    ],
    [
      "f(x) = x⁵: ஒன்றுக்கொன்றான சார்பு.",
      "g(x) = x⁴: g(-1)=g(1)=1 ⇒ ஒன்றுக்கொன்றானதல்ல.",
      "(f ∘ g)(x) = x²⁰: (-1)²⁰ = 1²⁰ ⇒ ஒன்றுக்கொன்றானதல்ல.",
    ],
    [
      "f(x) = x⁵ (odd power) ⇒ One-One ✓.",
      "g(x) = x⁴ ⇒ g(-1) = g(1) = 1 ⇒ Not One-One.",
      "(f ∘ g)(x) = x²⁰ ⇒ (-1)²⁰ = 1²⁰ ⇒ Not One-One.",
    ],
    "f is one-one; g and f ∘ g are NOT one-one.",
    "f ஒன்றுக்கொன்றானது; g மற்றும் f ∘ g அல்ல.",
    "f is one-one; g & f ∘ g are NOT one-one."
  ),
  "exercise-41": buildExSteps(
    [
      "(i) f(x)=x-1, g(x)=3x+1, h(x)=x² ⇒ (f∘g)(x)=3x ⇒ (f∘g)∘h = 3x²; g∘h = 3x²+1 ⇒ f∘(g∘h) = 3x².",
      "(ii) f(x)=x², g(x)=2x, h(x)=x+4 ⇒ (f∘g)∘h = 4(x+4)² = f∘(g∘h).",
      "(iii) f(x)=x-4, g(x)=x², h(x)=3x-5 ⇒ (f∘g)∘h = (3x-5)² - 4 = f∘(g∘h).",
    ],
    [
      "(i) LHS = RHS = 3x².",
      "(ii) LHS = RHS = 4(x + 4)².",
      "(iii) LHS = RHS = (3x - 5)² - 4.",
    ],
    [
      "(i) LHS = RHS = 3x².",
      "(ii) LHS = RHS = 4(x + 4)².",
      "(iii) LHS = RHS = (3x - 5)² - 4.",
    ],
    "Associative law (f ∘ g) ∘ h = f ∘ (g ∘ h) verified for all 3!",
    "மூன்றிலும் சேர்ப்புப் பண்பு நிரூபிக்கப்பட்டது!",
    "All 3 verified: (f ∘ g) ∘ h = f ∘ (g ∘ h)!"
  ),
  "exercise-42": buildExSteps(
    [
      "Let the linear function be f(x) = mx + c.",
      "From (0, -1): f(0) = m(0) + c = -1 ⇒ c = -1.",
      "From (-1, 3): f(-1) = -m - 1 = 3 ⇒ m = -4.",
      "Check with (2, -9): -4(2) - 1 = -9 ✓.",
    ],
    [
      "f(x) = mx + c எனக் கொள்க.",
      "(0, -1) ⇒ c = -1; (-1, 3) ⇒ -m - 1 = 3 ⇒ m = -4.",
      "சரிபார்: f(2) = -4(2) - 1 = -9 ✓.",
    ],
    [
      "f(x) = mx + c nu eduthukonga.",
      "(0, -1) ⇒ c = -1; (-1, 3) ⇒ -m - 1 = 3 ⇒ m = -4.",
      "Check: f(2) = -4(2) - 1 = -9 ✓.",
    ],
    "f(x) = -4x - 1",
    "f(x) = -4x - 1",
    "f(x) = -4x - 1"
  ),
  "exercise-43": buildExSteps(
    [
      "Given C(t) = 3t.",
      "LHS: C(at₁ + bt₂) = 3(at₁ + bt₂) = 3at₁ + 3bt₂.",
      "RHS: aC(t₁) + bC(t₂) = a(3t₁) + b(3t₂) = 3at₁ + 3bt₂ = LHS!",
    ],
    [
      "LHS: C(at₁ + bt₂) = 3(at₁ + bt₂) = 3at₁ + 3bt₂.",
      "RHS: aC(t₁) + bC(t₂) = 3at₁ + 3bt₂ = LHS!",
    ],
    [
      "LHS: C(at₁ + bt₂) = 3(at₁ + bt₂) = 3at₁ + 3bt₂.",
      "RHS: aC(t₁) + bC(t₂) = 3at₁ + 3bt₂ = LHS!",
    ],
    "Hence C(t) = 3t is a linear function.",
    "எனவே C(t) = 3t ஒரு நேரியல் சார்பு ஆகும்.",
    "Hence C(t) = 3t is linear!"
  ),
};
