"""All 33 Textbook Examples (Example 6.1 – Example 6.33) and Exercises (Exercise 6.1 – Exercise 6.4)
for Chapter 6: Trigonometry, each enriched with topic-specific 8-stage learning data.
"""

_TOPIC_PACKS = {
    "identity": {
        "concept": {
            "title": "Trigonometric Identities",
            "simple_english": "Three golden identities connect all 6 ratios: sin²θ + cos²θ = 1, 1 + tan²θ = sec²θ, and 1 + cot²θ = cosec²θ! When stuck on a proof, convert everything to sin θ and cos θ, or multiply by the conjugate (like 1 - cos θ).",
            "real_life_example": "Notice cosec²θ - cot²θ = 1 factors into (cosec θ + cot θ)(cosec θ - cot θ) = 1!",
            "key_takeaways": ["sin²θ + cos²θ = 1.", "sec²θ - tan²θ = 1.", "cosec²θ - cot²θ = 1."],
        },
        "symbols": [{"symbol": "sin²θ", "name": "Sine Squared", "read_as": "sine squared theta", "meaning": "(sin θ)²."}],
        "formula_mastery": {
            "formula_title": "Three Fundamental Identities",
            "formula": "sin²θ + cos²θ = 1  |  1 + tan²θ = sec²θ  |  1 + cot²θ = cosec²θ",
            "variables": [{"var": "θ", "meaning": "Acute angle (0° < θ < 90°)"}],
            "check_question": "What is (sec θ + tan θ)(sec θ - tan θ)?",
            "check_options": ["0", "1", "2", "sec²θ"],
            "check_correct": 1,
        },
        "warmup": {
            "mcq": {"question": "What is 1 + cot²θ equal to?", "options": ["sec²θ", "cosec²θ", "tan²θ", "1 - sin²θ"], "correct": 1, "hint": "Third fundamental identity: 1 + cot²θ = cosec²θ."},
            "match": {"pairs": [{"left": "1 - cos²θ", "right": "sin²θ"}, {"left": "sec²θ - 1", "right": "tan²θ"}, {"left": "cosec²θ - 1", "right": "cot²θ"}]},
            "nat": {"question": "Evaluate sin²30° + cos²30°.", "answer": "1", "unit": "", "hint": "sin²θ + cos²θ = 1 for every angle θ."},
        },
        "sum_drill": {
            "title": "Spot the Mistake in Identity Sign!",
            "problem": "A student simplified 1 - sec²θ.",
            "steps": [{"step": "Step 1: Used 1 + tan²θ = sec²θ", "is_mistake": False}, {"step": "Step 2: Wrote 1 - sec²θ = tan²θ", "is_mistake": True}],
            "explanation": "Since 1 + tan²θ = sec²θ, we get sec²θ - 1 = tan²θ, so 1 - sec²θ = -tan²θ!",
            "correct_step": "Step 2 should be: 1 - sec²θ = -tan²θ.",
        },
    },
    "heights": {
        "concept": {
            "title": "Heights & Distances (Elevation & Depression)",
            "simple_english": "Draw a right-angled triangle! Looking UP = Angle of Elevation; looking DOWN = Angle of Depression (equal to the alternate interior angle of elevation!). Use tan θ = Opposite / Adjacent when height & horizontal distance are involved.",
            "real_life_example": "48 m from a tower with 30° elevation: height = 48 × tan 30° = 48 / √3 = 16√3 m!",
            "key_takeaways": ["tan 30° = 1/√3, tan 45° = 1, tan 60° = √3.", "Angle of depression = alternate angle of elevation."],
        },
        "symbols": [{"symbol": "θ", "name": "Angle of Elevation / Depression", "read_as": "theta", "meaning": "Angle between line of sight and horizontal."}],
        "formula_mastery": {
            "formula_title": "Right Triangle Ratios",
            "formula": "tan θ = Opp / Adj  |  sin θ = Opp / Hyp  |  cos θ = Adj / Hyp",
            "variables": [{"var": "Opp", "meaning": "Vertical height"}, {"var": "Adj", "meaning": "Horizontal distance"}],
            "check_question": "If distance from a tower is 48 m and elevation is 30°, height is:",
            "check_options": ["48√3 m", "16√3 m", "24 m", "48 m"],
            "check_correct": 1,
        },
        "warmup": {
            "mcq": {"question": "Which ratio connects vertical height (Opp) and horizontal distance (Adj)?", "options": ["sin θ", "cos θ", "tan θ", "cosec θ"], "correct": 2, "hint": "tan θ = Opposite / Adjacent."},
            "match": {"pairs": [{"left": "tan 30°", "right": "1/√3"}, {"left": "tan 45°", "right": "1"}, {"left": "tan 60°", "right": "√3"}]},
            "nat": {"question": "If a tower is 50 m tall and angle of elevation is 45°, find distance from foot (in m).", "answer": "50", "unit": "m", "hint": "tan 45° = 1."},
        },
        "sum_drill": {
            "title": "Spot the Mistake in Angle of Depression!",
            "problem": "From a 20 m tower, angle of depression of a ball is 60°.",
            "steps": [{"step": "Step 1: Placed 60° between the tower and the line of sight instead of the horizontal.", "is_mistake": True}, {"step": "Step 2: Used tan 60° = 20 / x.", "is_mistake": False}],
            "explanation": "Angle of depression is ALWAYS measured from the HORIZONTAL line, so alternate angle at the ball is 60°!",
            "correct_step": "Step 1 should be: Measure 60° from the horizontal, giving ∠ACB = 60° at the ground.",
        },
    },
}


def _ex(num, title, problem, steps, final_answer, topic):
    pack = _TOPIC_PACKS[topic]
    return {
        "sum_title": f"Example {num}: {title}",
        "title": title,
        "problem": problem,
        "steps": steps,
        "final_answer": final_answer,
        "concept": pack["concept"],
        "symbols": pack["symbols"],
        "formula_mastery": pack["formula_mastery"],
        "warmup": pack["warmup"],
        "sum_drill": pack["sum_drill"],
        "exercise": {
            "problem": f"Quick Check for Example {num}: {pack['formula_mastery']['check_question']}",
            "hint": pack["warmup"]["mcq"]["hint"],
            "options": pack["formula_mastery"]["check_options"],
            "correct": pack["formula_mastery"]["check_correct"],
            "solution": f"Final answer in Example {num}: {final_answer}",
        },
        "reflection": {"prompt": f"What is the key trick in Example {num} ({title})?", "key_lesson": final_answer},
    }


def _q(title, problem, hint, options, correct, solution, topic):
    pack = _TOPIC_PACKS[topic]
    return {
        "sum_title": title,
        "problem": problem,
        "hint": hint,
        "options": options,
        "correct": correct,
        "solution": solution,
        "concept": pack["concept"],
        "symbols": pack["symbols"],
        "formula_mastery": pack["formula_mastery"],
        "warmup": pack["warmup"],
        "sum_drill": pack["sum_drill"],
    }


CHAPTER_6_EXAMPLES = [
    _ex("6.1", "Prove tan²θ - sin²θ = tan²θ sin²θ", "Prove that tan²θ - sin²θ = tan²θ sin²θ.", ["tan²θ - sin²θ = (sin²θ/cos²θ) - sin²θ = sin²θ(1/cos²θ - 1).", "= (sin²θ/cos²θ)(1 - cos²θ) = tan²θ sin²θ."], "Proved: tan²θ sin²θ", "identity"),
    _ex("6.2", "Prove sin A/(1 + cos A) = (1 - cos A)/sin A", "Prove that sin A / (1 + cos A) = (1 - cos A) / sin A.", ["Multiply num & den by conjugate (1 - cos A): sin A(1 - cos A)/(1 - cos²A) = (1 - cos A)/sin A."], "Proved", "identity"),
    _ex("6.3", "Prove 1 + cot²θ/(1 + cosec θ) = cosec θ", "Prove that 1 + cot²θ/(1 + cosec θ) = cosec θ.", ["Replace cot²θ = cosec²θ - 1 = (cosec θ + 1)(cosec θ - 1), cancel (cosec θ + 1) ⇒ 1 + cosec θ - 1."], "Proved: cosec θ", "identity"),
    _ex("6.4", "Prove sec θ - cos θ = tan θ sin θ", "Prove that sec θ - cos θ = tan θ sin θ.", ["1/cos θ - cos θ = (1 - cos²θ)/cos θ = sin²θ/cos θ = tan θ sin θ."], "Proved", "identity"),
    _ex("6.5", "Prove √((1 + cos θ)/(1 - cos θ)) = cosec θ + cot θ", "Prove that √((1 + cos θ)/(1 - cos θ)) = cosec θ + cot θ.", ["Multiply inside √ by (1 + cos θ)/(1 + cos θ) ⇒ (1 + cos θ)/sin θ = cosec θ + cot θ."], "Proved", "identity"),
    _ex("6.6", "Prove sec θ/sin θ - sin θ/cos θ = cot θ", "Prove that sec θ/sin θ - sin θ/cos θ = cot θ.", ["(1 - sin²θ)/(sin θ cos θ) = cos²θ/(sin θ cos θ) = cot θ."], "Proved: cot θ", "identity"),
    _ex("6.7", "Prove sin²A cos²B + cos²A sin²B + cos²A cos²B + sin²A sin²B = 1", "Prove that sin²A cos²B + cos²A sin²B + cos²A cos²B + sin²A sin²B = 1.", ["Group sin²A(cos²B + sin²B) + cos²A(sin²B + cos²B) = sin²A + cos²A = 1."], "Proved: 1", "identity"),
    _ex("6.8", "If cos θ + sin θ = √2 cos θ, Prove cos θ - sin θ = √2 sin θ", "If cos θ + sin θ = √2 cos θ, prove that cos θ - sin θ = √2 sin θ.", ["Square both sides ⇒ cos²θ - sin²θ = 2 sin θ cos θ ⇒ divide by (cos θ + sin θ) = √2 cos θ."], "Proved: √2 sin θ", "identity"),
    _ex("6.9", "Prove (cosec θ - sin θ)(sec θ - cos θ)(tan θ + cot θ) = 1", "Prove that (cosec θ - sin θ)(sec θ - cos θ)(tan θ + cot θ) = 1.", ["= (cos²θ/sin θ)(sin²θ/cos θ)(1/(sin θ cos θ)) = 1."], "Proved: 1", "identity"),
    _ex("6.10", "Prove sin A/(1 + cos A) + sin A/(1 - cos A) = 2 cosec A", "Prove that sin A/(1 + cos A) + sin A/(1 - cos A) = 2 cosec A.", ["Combine over (1 - cos²A) = sin²A ⇒ 2 sin A / sin²A = 2 cosec A."], "Proved: 2 cosec A", "identity"),
    _ex("6.11", "If cosec θ + cot θ = P, Prove cos θ = (P² - 1)/(P² + 1)", "If cosec θ + cot θ = P, prove cos θ = (P² - 1)/(P² + 1).", ["cosec θ - cot θ = 1/P; add/subtract to get 2 cosec θ = (P²+1)/P and 2 cot θ = (P²-1)/P; divide."], "Proved", "identity"),
    _ex("6.12", "Prove tan²A - tan²B = (sin²A - sin²B)/(cos²A cos²B)", "Prove that tan²A - tan²B = (sin²A - sin²B)/(cos²A cos²B).", ["Convert to sin/cos, replace cos²B = 1 - sin²B and cos²A = 1 - sin²A, cancel sin²A sin²B."], "Proved", "identity"),
    _ex("6.13", "Prove (cos³A - sin³A)/(cos A - sin A) - (cos³A + sin³A)/(cos A + sin A) = 2 sin A cos A", "Prove the cubic identity equals 2 sin A cos A.", ["Use a³ ± b³ factoring: (1 + sin A cos A) - (1 - sin A cos A) = 2 sin A cos A."], "Proved: 2 sin A cos A", "identity"),
    _ex("6.14", "Prove sin A/(sec A + tan A - 1) + cos A/(cosec A + cot A - 1) = 1", "Prove that sin A/(sec A + tan A - 1) + cos A/(cosec A + cot A - 1) = 1.", ["Combine over common denominator and simplify using sin²A + cos²A = 1."], "Proved: 1", "identity"),
    _ex("6.15", "Show ((1 + tan²A)/(1 + cot²A)) = ((1 - tan A)/(1 - cot A))²", "Show both expressions equal tan²A.", ["LHS = tan²A; RHS = (-tan A)² = tan²A."], "Both equal tan²A", "identity"),
    _ex("6.16", "Prove (1 + cot A + tan A)(sin A - cos A)/(sec³A - cosec³A) = sin²A cos²A", "Prove the identity equals sin²A cos²A.", ["Factor sec³A - cosec³A and convert all terms to sin A, cos A."], "Proved: sin²A cos²A", "identity"),
    _ex("6.17", "If cos²θ/sin θ = p and sin²θ/cos θ = q, Prove p²q²(p² + q² + 3) = 1", "Prove p²q²(p² + q² + 3) = 1.", ["p²q² = sin²θ cos²θ; p² + q² + 3 = (cos⁶θ + sin⁶θ + 3 sin²θ cos²θ)/(sin²θ cos²θ) = 1/(sin²θ cos²θ)."], "Proved: 1", "identity"),
    _ex("6.18", "Calculate ∠BAC in Right Triangles", "Calculate ∠BAC when Opp=4, Adj=5 (tan 38.7°=0.8011) and Opp=8, Adj=3 (tan 69.4°=2.6604).", ["(i) tan θ = 4/5 = 0.8 ⇒ 38.7°; (ii) tan θ = 8/3 = 2.66 ⇒ 69.4°."], "(i) 38.7°; (ii) 69.4°", "heights"),
    _ex("6.19", "Height of Tower (48 m away, 30°)", "48 m from foot of tower, angle of elevation is 30°. Find height.", ["h = 48 tan 30° = 48 / √3 = 16√3 m."], "16√3 m", "heights"),
    _ex("6.20", "Length of Kite String (75 m high, 60°)", "Kite at 75 m height, string inclined at 60°. Find string length.", ["sin 60° = 75 / AC ⇒ AC = 150 / √3 = 50√3 m."], "50√3 m", "heights"),
    _ex("6.21", "Two Ships on Either Side of 200 m Lighthouse", "Angles of elevation 30° and 45° on opposite sides of 200 m lighthouse. Find distance between ships.", ["CD = 200√3 + 200 = 200(2.732) = 546.4 m."], "546.4 m", "heights"),
    _ex("6.22", "Tower on Top of 30 m Building", "Angles of elevation of bottom and top of tower on 30 m building are 45° and 60°. Find tower height.", ["BP = 30 m; h = 30(√3 - 1) = 30(0.732) = 21.96 m."], "21.96 m", "heights"),
    _ex("6.23", "TV Tower on Canal Bank (58° and 30°)", "Elevation 58° across canal, 30° at 20 m further back (tan 58°=1.6003). Find height and canal width.", ["Width = 11.29 m, Height = 18.07 m."], "Height = 18.07 m, Width = 11.29 m", "heights"),
    _ex("6.24", "Aeroplane Bearings (24° and 55°)", "Aeroplane flies 250 km on bearing 24° (G to H), then 180 km deviating 55° (H to J). Find North/East components.", ["OG = 228.38 km, OH = 101.68 km, IJ = 34.34 km, HI = 176.69 km."], "228.38 km N, 101.68 km E; 34.34 km N, 176.69 km E", "heights"),
    _ex("6.25", "Two Trees at 40° Elevation", "Both trees at 40° elevation from X; smaller tree is 8 m from X, tops 20 m apart (cos 40°=0.7660). Find XD and AC.", ["XD = 8/0.7660 = 10.44 m; AC = 15.32 m."], "XD = 10.44 m, AC = 15.32 m", "heights"),
    _ex("6.26", "Ball Depression 60° from 20 m Tower", "From top of 20 m tower, angle of depression of ball is 60°. Find distance from foot.", ["x = 20 / tan 60° = 20 / √3 = 11.55 m."], "11.55 m", "heights"),
    _ex("6.27", "Two Buildings 140 m Apart (30° Depression)", "First building 60 m tall; depression from second to first is 30°. Find second building height.", ["h = 60 + 140 tan 30° = 60 + 80.83 = 140.83 m."], "140.83 m", "heights"),
    _ex("6.28", "Tree Height from 50 m Tower (30° & 45°)", "From 50 m tower, depressions of top and bottom of tree are 30° and 45°. Find tree height.", ["BD = 50 m; tree height = 50 - 50/√3 = 50 - 28.87 = 21.13 m."], "21.13 m", "heights"),
    _ex("6.29", "Two Ships Same Side of 60 m Lighthouse (28° & 45°)", "Depressions 28° and 45° on same side of 60 m lighthouse (tan 28°=0.5317). Find distance between ships.", ["AC - BC = 60/0.5317 - 60 = 112.85 - 60 = 52.85 m."], "52.85 m", "heights"),
    _ex("6.30", "Speed of Boat (60° to 45° in 10 s)", "Boat at 200 m (60° depression) moves to 45° in 10 s. Find speed in km/hr.", ["CD = 200(√3 - 1) = 146.4 m in 10 s ⇒ 14.64 m/s = 52.704 km/hr."], "52.704 km/hr", "heights"),
    _ex("6.31", "Cable Tower from 12 m Building (60° & 30°)", "From 12 m building, elevation to top of cable tower is 60° and depression to foot is 30°. Find tower height.", ["OM = 12√3; h - 12 = 12√3 × √3 = 36 ⇒ h = 48 m."], "48 m", "heights"),
    _ex("6.32", "5 m Pole on Tower (60° & 45°)", "5 m pole on tower: elevation to top is 60°, depression from tower top to A is 45°. Find tower height.", ["x = 5/(√3 - 1) = 6.83 m."], "6.83 m", "heights"),
    _ex("6.33", "Opposite House Height h(1 + cot θ₂ / cot θ₁)", "From window h m high, elevation θ₁ and depression θ₂ to opposite house. Prove height = h(1 + cot θ₂/cot θ₁).", ["AW = h cot θ₂ = x cot θ₁ ⇒ total = h + h(cot θ₂/cot θ₁)."], "Proved", "heights"),
]

CHAPTER_6_EXERCISES = [
    _q("Exercise 6.1 - Q1–Q10: Trigonometric Identities", "Prove all 10 trigonometric identities in Ex 6.1 (including Q7–Q10 conditional proofs).", "Use sin²θ+cos²θ=1, 1+tan²θ=sec²θ, 1+cot²θ=cosec²θ.", ["All 10 identities verified via sin/cos & conjugate steps", "Only holds for 45°", "tan²θ = 1", "None"], 0, "Q7(i): square sin+cos=√3 ⇒ 2sin·cos=2? Wait: sin·cos=1 ⇒ tan+cot = 1/(sin·cos) = 1.", "identity"),
    _q("Exercise 6.2 - Q1–Q6: Angles of Elevation", "Solve tower elevation, road width (median), window height, pedestal statue, dome flagpole, and electric pole (Ex 6.2).", "Q1: tan θ = 10√3 / 30 = 1/√3 ⇒ 30°; Q6: pole height = 10 m.", ["Q1: 30°, Q2: 24 m, Q6: 10 m", "Q1: 60°, Q2: 12 m", "Q6: 5 m", "None"], 0, "Q1: 30°; Q2: 24 m; Q3: 3.66 m; Q4: 2 m; Q5: h=10.7 m, r=10.77 m; Q6: 10 m.", "heights"),
    _q("Exercise 6.3 - Q1–Q6: Angles of Depression", "Solve rock-car, two buildings, lamp post, two boats, opposite ships (4h/√3), and descending lift (Ex 6.3).", "Q1: 50√3 / tan 30° = 150 m; Q2: 120 - 70 = 50 m.", ["Q1: 150 m, Q2: 50 m, Q6: 30 ft/min", "Q1: 50 m, Q2: 70 m", "Q6: 15 ft/min", "None"], 0, "Q1: 150 m; Q2: 50 m; Q3: 32.93 m; Q4: 2078.4 m; Q6: 30 feet/min.", "heights"),
    _q("Exercise 6.4 - Q1–Q6: Elevation & Depression Combined", "Solve two trees, ship deck-hill, cloud reflection, 50 m apartment-cell tower, 66 m lamp post, and valley telescope (Ex 6.4).", "Q4: tower height = 150 m (≥ 120 m, meets norms!).", ["Q4: 150 m (Yes, meets norms); Q5(i): 264 m", "Q4: 100 m (No)", "Q5(i): 132 m", "None"], 0, "Q1: 35.52 m; Q2: d=69.28 m, h=160 m; Q4: 150 m (meets norms); Q5: 264 m, 198 m, 114.31 m.", "heights"),
]
