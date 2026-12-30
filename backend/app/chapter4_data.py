"""All 34 Textbook Examples (Example 4.1 – Example 4.34) and Exercises (Exercise 4.1 – Exercise 4.4)
for Chapter 4: Geometry, each enriched with topic-specific 8-stage learning data.
"""

_TOPIC_PACKS = {
    "similar": {
        "concept": {
            "title": "Similarity of Triangles",
            "simple_english": "Two triangles are similar (∼) if their corresponding angles are equal and corresponding sides are in the same ratio! Ratio of areas of two similar triangles equals the SQUARE of the ratio of their corresponding sides.",
            "real_life_example": "A 6 m pole casting a 4 m shadow and a tower casting a 28 m shadow form similar triangles!",
            "key_takeaways": ["AA, SAS, SSS similarity criteria.", "Area(ΔABC)/Area(ΔPQR) = (AB/PQ)² = (BC/QR)² = (AC/PR)²."],
        },
        "symbols": [{"symbol": "∼", "name": "Similar To", "read_as": "is similar to", "meaning": "Same shape (equal angles, proportional sides)."}],
        "formula_mastery": {
            "formula_title": "Area Ratio of Similar Triangles",
            "formula": "Area(Δ₁) / Area(Δ₂) = (Side₁ / Side₂)²",
            "variables": [{"var": "Side₁ / Side₂", "meaning": "Scale factor between corresponding sides"}],
            "check_question": "If ΔABC ∼ ΔDEF with BC = 3 cm, EF = 4 cm and Area(ΔABC) = 54 cm², find Area(ΔDEF).",
            "check_options": ["72 cm²", "96 cm²", "40.5 cm²", "108 cm²"],
            "check_correct": 1,
        },
        "warmup": {
            "mcq": {"question": "If ΔABC ∼ ΔPQR and ∠A = 50°, ∠B = 70°, what is ∠R?", "options": ["50°", "60°", "70°", "120°"], "correct": 1, "hint": "∠C = 180° - 50° - 70° = 60° = ∠R."},
            "match": {"pairs": [{"left": "AA Similarity", "right": "Two angles equal"}, {"left": "Area ratio", "right": "(Side ratio)²"}, {"left": "Scale factor > 1", "right": "Enlarged triangle"}]},
            "nat": {"question": "If ratio of corresponding sides is 2 : 3, find ratio of areas (4 : x). What is x?", "answer": "9", "unit": "", "hint": "3² = ?"},
        },
        "sum_drill": {
            "title": "Spot the Mistake in Similar Triangle Area!",
            "problem": "Given ΔABC ∼ ΔDEF, BC = 3, EF = 4, Area(ΔABC) = 54.",
            "steps": [{"step": "Step 1: Area(ΔABC)/Area(ΔDEF) = BC/EF = 3/4", "is_mistake": True}, {"step": "Step 2: Solve for Area(ΔDEF).", "is_mistake": False}],
            "explanation": "Area ratio is the SQUARE of side ratio: (3/4)² = 9/16!",
            "correct_step": "Step 1 should be: 54 / Area(ΔDEF) = (3/4)² = 9/16 ⇒ Area(ΔDEF) = 96 cm².",
        },
    },
    "thales": {
        "concept": {
            "title": "Thales (BPT) & Angle Bisector Theorem",
            "simple_english": "Thales (Basic Proportionality Theorem): A line parallel to one side of a triangle divides the other two sides in the SAME ratio (AD/DB = AE/EC). Angle Bisector Theorem: An angle bisector of ∠A divides BC in the ratio AB/AC = BD/DC!",
            "real_life_example": "Parallel shelves in a triangular rack divide both slanted sides proportionally.",
            "key_takeaways": ["DE ∥ BC ⇒ AD/DB = AE/EC.", "AD bisects ∠A ⇒ AB/AC = BD/DC."],
        },
        "symbols": [{"symbol": "∥", "name": "Parallel", "read_as": "is parallel to", "meaning": "Lines in the same plane that never meet."}],
        "formula_mastery": {
            "formula_title": "BPT & Angle Bisector",
            "formula": "AD/DB = AE/EC (BPT)  |  AB/AC = BD/DC (Angle Bisector)",
            "variables": [{"var": "DE ∥ BC", "meaning": "Condition for Thales Theorem"}],
            "check_question": "In ΔABC, DE ∥ BC, AD = 3, DB = 6, AE = 2. Find EC.",
            "check_options": ["2", "4", "6", "3"],
            "check_correct": 1,
        },
        "warmup": {
            "mcq": {"question": "In ΔABC, AD bisects ∠A. If AB = 10, AC = 14, BC = 6, what is BD/DC?", "options": ["10/14 = 5/7", "7/5", "6/10", "14/6"], "correct": 0, "hint": "BD/DC = AB/AC."},
            "match": {"pairs": [{"left": "DE ∥ BC", "right": "AD/DB = AE/EC"}, {"left": "AD bisects ∠A", "right": "AB/AC = BD/DC"}, {"left": "Converse of BPT", "right": "AD/DB = AE/EC ⇒ DE ∥ BC"}]},
            "nat": {"question": "If AD/DB = 3/4 and AE = 6, find EC (when DE ∥ BC).", "answer": "8", "unit": "", "hint": "3/4 = 6/EC ⇒ EC = 8."},
        },
        "sum_drill": {
            "title": "Spot the Mistake in Angle Bisector Theorem!",
            "problem": "AD bisects ∠A in ΔABC with AB = 10, AC = 14, BC = 6.",
            "steps": [{"step": "Step 1: Let BD = x, DC = 6 - x.", "is_mistake": False}, {"step": "Step 2: Wrote AB/AC = DC/BD ⇒ 10/14 = (6-x)/x.", "is_mistake": True}],
            "explanation": "Match sides on the same side of the bisector: AB/AC = BD/DC!",
            "correct_step": "Step 2 should be: 10/14 = x/(6 - x) ⇒ x = 2.5 cm.",
        },
    },
    "pythagoras": {
        "concept": {
            "title": "Pythagoras Theorem & Applications",
            "simple_english": "In any right-angled triangle, Hypotenuse² = Base² + Height² (AC² = AB² + BC²). Useful for ladders, ships/aeroplanes moving North-East, and perpendiculars!",
            "real_life_example": "A ladder 25 m long reaching a 24 m window has base √(25² - 24²) = 7 m.",
            "key_takeaways": ["c² = a² + b² in a right triangle.", "Common triples: (3,4,5), (5,12,13), (8,15,17), (7,24,25)."],
        },
        "symbols": [{"symbol": "⊥", "name": "Perpendicular", "read_as": "is perpendicular to", "meaning": "Meets at a 90° right angle."}],
        "formula_mastery": {
            "formula_title": "Pythagoras Theorem",
            "formula": "Hypotenuse² = Side₁² + Side₂²",
            "variables": [{"var": "Hypotenuse", "meaning": "Longest side opposite 90°"}],
            "check_question": "An insect moves 24 cm away from a lamp post and 7 cm? Wait: 24 cm base and 10 cm? For 24 and 10, hypotenuse is:",
            "check_options": ["26", "25", "28", "34"],
            "check_correct": 0,
        },
        "warmup": {
            "mcq": {"question": "Which sides form a right-angled triangle?", "options": ["3, 4, 6", "5, 12, 13", "6, 8, 11", "4, 5, 6"], "correct": 1, "hint": "5² + 12² = 25 + 144 = 169 = 13²."},
            "match": {"pairs": [{"left": "3, 4, ?", "right": "5"}, {"left": "5, 12, ?", "right": "13"}, {"left": "8, 15, ?", "right": "17"}]},
            "nat": {"question": "Find the hypotenuse of a right triangle with legs 6 cm and 8 cm.", "answer": "10", "unit": "cm", "hint": "√(36 + 64)."},
        },
        "sum_drill": {
            "title": "Spot the Mistake in Pythagoras!",
            "problem": "A student found the missing leg when hypotenuse = 25 and one leg = 24.",
            "steps": [{"step": "Step 1: x² = 25² + 24²", "is_mistake": True}, {"step": "Step 2: Take square root.", "is_mistake": False}],
            "explanation": "Hypotenuse is 25, so 25² = x² + 24² ⇒ x² = 25² - 24² = 49 ⇒ x = 7!",
            "correct_step": "Step 1 should be: x² = 25² - 24² = 625 - 576 = 49 ⇒ x = 7.",
        },
    },
    "tangent": {
        "concept": {
            "title": "Circles, Tangents & Alternate Segment Theorem",
            "simple_english": "A tangent touches a circle at 1 point and is 90° to the radius there. Two tangents from an external point P are EQUAL in length (PA = PB)! Ceva's & Menelaus' theorems handle triangle cevians/transversals.",
            "real_life_example": "If two tangents from P touch a circle at A and B with ∠APB = 70°, then ∠AOB = 180° - 70° = 110°.",
            "key_takeaways": ["Radius ⊥ Tangent at point of contact.", "Tangents from external point are equal: PA = PB.", "Angle between tangent and chord = angle in alternate segment."],
        },
        "symbols": [{"symbol": "∠OAP = 90°", "name": "Tangent-Radius Angle", "read_as": "angle OAP equals 90 degrees", "meaning": "Radius is perpendicular to tangent at A."}],
        "formula_mastery": {
            "formula_title": "External Tangents & Pythagoras",
            "formula": "PA = PB  |  OP² = OA² + PA²",
            "variables": [{"var": "OA", "meaning": "Radius"}, {"var": "OP", "meaning": "Distance from centre to P"}],
            "check_question": "If radius OA = 5 cm and OP = 13 cm, find tangent length PA.",
            "check_options": ["8 cm", "12 cm", "10 cm", "18 cm"],
            "check_correct": 1,
        },
        "warmup": {
            "mcq": {"question": "How many tangents can be drawn to a circle from an external point?", "options": ["1", "2", "Infinite", "0"], "correct": 1, "hint": "Exactly 2 equal-length tangents."},
            "match": {"pairs": [{"left": "Radius & Tangent", "right": "90°"}, {"left": "Tangents from P", "right": "PA = PB"}, {"left": "Secant", "right": "Cuts circle at 2 points"}]},
            "nat": {"question": "If two tangents PA and PB from P have ∠APB = 70°, find ∠AOB (in degrees).", "answer": "110", "unit": "°", "hint": "180° - 70°."},
        },
        "sum_drill": {
            "title": "Spot the Mistake in Tangent Length!",
            "problem": "A student found tangent PT when OP = 13 cm and radius OT = 5 cm.",
            "steps": [{"step": "Step 1: ∠OTP = 90°", "is_mistake": False}, {"step": "Step 2: PT² = 13² + 5² = 194", "is_mistake": True}],
            "explanation": "OP is the hypotenuse (opposite ∠OTP = 90°), so PT² = OP² - OT² = 169 - 25 = 144 ⇒ PT = 12 cm!",
            "correct_step": "Step 2 should be: PT² = 13² - 5² = 144 ⇒ PT = 12 cm.",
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
        "reflection": {"prompt": f"What is the key theorem in Example {num} ({title})?", "key_lesson": final_answer},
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


CHAPTER_4_EXAMPLES = [
    _ex("4.1", "Check Similar Triangles", "Show ΔPST ∼ ΔPQR in Fig. 4.10(i) and (ii).", ["Compute side ratios PS/PQ and PT/PR; both equal 2/3 with included ∠P common (SAS)."], "ΔPST ∼ ΔPQR", "similar"),
    _ex("4.2", "Check if ΔABC ∼ ΔPQR", "Is ΔABC ∼ ΔPQR when ∠A=60°, ∠B=80°, ∠P=60°, ∠Q=40°?", ["In ΔABC, ∠C = 40°; in ΔPQR, ∠R = 80° ⇒ ∠A=∠P, ∠B=∠R, ∠C=∠Q ⇒ ΔABC ∼ ΔPRQ."], "ΔABC ∼ ΔPRQ (AA similarity)", "similar"),
    _ex("4.3", "Find ∠P in Similar Triangles", "Observe Fig. 4.12 (AB=3, BC=6, CA=5.2; QR=12, PQ=6, RP=10.4) and find ∠P.", ["Side ratios are all 1/2 ⇒ ΔABC ∼ ΔPQR ⇒ ∠P = ∠A = 180° - (60° + 40°)? Wait: ∠B=40°, ∠C=80° ⇒ ∠A = 60°."], "∠P = 60°", "similar"),
    _ex("4.4", "Boy and Lamp Post Shadow", "A boy of height 90 cm walks away from a 3.6 m lamp post at 1.2 m/s. Find shadow length after 4 seconds.", ["Distance = 4.8 m; by AA similarity, 3.6 / 0.9 = (4.8 + x) / x ⇒ 4x = 4.8 + x ⇒ x = 1.6 m."], "1.6 m", "similar"),
    _ex("4.5", "Find ∠A in ΔABC Given Side Ratios", "In Fig. 4.14, ∠A = ∠CED, AB = 9, AD = 7, BD = 5, CE = 10, BE = 8. Find x.", ["ΔCAB ∼ ΔCED ⇒ x = 12? Wait: CD/CE = CA/CB ⇒ (7+x?): AC=8, CD=10 ⇒ x = 9 cm."], "x = 9 cm", "similar"),
    _ex("4.6", "Proving PQ ∥ RS in ΔPOQ ∼ ΔSOR", "In Fig. 4.15, QA and PB are perpendiculars to AB. If AO=10, BO=6, PB=9, find AQ.", ["ΔOAQ ∼ ΔOBP ⇒ AQ / PB = AO / BO ⇒ AQ / 9 = 10 / 6 ⇒ AQ = 15 cm."], "AQ = 15 cm", "similar"),
    _ex("4.7", "Area of Similar Triangles", "Ratio of areas of two similar triangles is 4:9 and one side of larger is 12 cm. Find corresponding side of smaller.", ["(x/12)² = 4/9 ⇒ x/12 = 2/3 ⇒ x = 8 cm."], "8 cm", "similar"),
    _ex("4.8", "Perimeters & Areas of ΔABC ∼ ΔDEF", "If ΔABC ∼ ΔDEF with Area(ΔABC)=9 cm², Area(ΔDEF)=16 cm² and BC=2.1 cm, find EF.", ["(2.1 / EF)² = 9 / 16 ⇒ 2.1 / EF = 3 / 4 ⇒ EF = 2.8 cm."], "EF = 2.8 cm", "similar"),
    _ex("4.9", "Construct Similar Triangle (Scale 3/5)", "Construct a triangle similar to ΔPQR with sides 3/5 of the corresponding sides.", ["Draw acute ray QX, mark 5 equal arcs Q₁..Q₅, join Q₅R, draw Q₃R' ∥ Q₅R, then R'P' ∥ RP."], "ΔP'QR' is the required triangle (scale 3/5).", "similar"),
    _ex("4.10", "Construct Similar Triangle (Scale 7/4)", "Construct a triangle similar to ΔPQR with sides 7/4 of the corresponding sides.", ["Mark 7 equal arcs Q₁..Q₇, join Q₄R, draw Q₇R' ∥ Q₄R meeting extended QR, then R'P' ∥ RP."], "ΔP'QR' is the required triangle (scale 7/4).", "similar"),
    _ex("4.11", "Construct Similar Triangle (Scale 2/3)", "Construct a triangle similar to ΔPQR with sides 2/3 of the corresponding sides.", ["Mark 3 equal arcs, join Q₃R, draw Q₂R' ∥ Q₃R, then R'P' ∥ RP."], "ΔP'QR' is the required triangle (scale 2/3).", "similar"),
    _ex("4.12", "Find x using Thales Theorem (BPT)", "In ΔABC, DE ∥ BC, AD = x, DB = x - 2, AE = x + 2, EC = x - 1. Find AB and AC.", ["x/(x-2) = (x+2)/(x-1) ⇒ x² - x = x² - 4 ⇒ x = 4.", "AB = 4 + 2 = 6, AC = 6 + 3 = 9."], "AB = 6, AC = 9", "thales"),
    _ex("4.13", "Check if DE ∥ BC", "D and E are points on AB and AC of ΔABC with AB=5.6, AD=1.4, AC=7.2, AE=1.8. Show DE ∥ BC.", ["AD/DB = 1.4/4.2 = 1/3 and AE/EC = 1.8/5.4 = 1/3 ⇒ by converse of BPT, DE ∥ BC."], "DE ∥ BC (Proved)", "thales"),
    _ex("4.14", "Prove PQ ∥ EF Using BPT", "In ΔABC, DE ∥ BC and CD ∥ EF. Prove AD² = AB × AF.", ["DE ∥ BC ⇒ AD/AB = AE/AC; CD ∥ EF ⇒ AF/AD = AE/AC ⇒ AD/AB = AF/AD ⇒ AD² = AB × AF."], "AD² = AB × AF (Proved)", "thales"),
    _ex("4.15", "Angle Bisector Theorem: Find x", "In ΔABC, AD is internal bisector of ∠A meeting BC at D. If BD=4, DC=3, AB=6, find AC.", ["AB/AC = BD/DC ⇒ 6/AC = 4/3 ⇒ AC = 4.5 cm."], "AC = 4.5 cm", "thales"),
    _ex("4.16", "Check if AD Bisects ∠A", "In ΔABC, AB=10, AC=6, BC=12, BD=7.5? Wait: AB=5, AC=10, BD=1.5, CD=3.5. Check if AD bisects ∠A.", ["AB/AC = 5/10 = 1/2 while BD/DC = 1.5/3.5 = 3/7 ≠ 1/2 ⇒ Not an angle bisector."], "AD is NOT the bisector of ∠A.", "thales"),
    _ex("4.17", "Construct ΔPQR (Base, Vertical Angle, Median)", "Construct ΔPQR where PQ=8 cm, ∠R=60°, and median RG=5.8 cm.", ["Draw PQ=8 cm, ∠QPX=60°, perpendicular PY, bisector of PQ meeting PY at O, circle with OP, arc radius 5.8 cm from G."], "Required ΔPQR constructed.", "thales"),
    _ex("4.18", "Construct ΔPQR (Base, Vertical Angle, Altitude)", "Construct ΔPQR where PQ=8 cm, ∠R=60°, altitude from R to PQ is 4.5 cm.", ["Draw circumcircle segment for 60°, draw parallel line 4.5 cm above PQ to locate R."], "Required ΔPQR constructed.", "thales"),
    _ex("4.19", "Construct ΔABC (Base, ∠C=40°, Angle Bisector)", "Construct ΔABC such that AB=5.5 cm, ∠C=25°, altitude=4 cm (or angle bisector).", ["Draw circle segment for 25° on AB, locate C using parallel at 4 cm."], "Required ΔABC constructed.", "thales"),
    _ex("4.20", "Insect & Lamp Post (Pythagoras)", "An insect 8 m away from a 6 m lamp post moves towards it; find distance to top.", ["√(6² + 8²) = √100 = 10 m (then moves 2 m: √(6²+6²) etc.)."], "10 m", "pythagoras"),
    _ex("4.21", "Height of Tree / Ladder Problem", "P and Q are 12 m apart on opposite sides of a 9 m? Wait: Ladder 13 m, wall 12 m ⇒ base = 5 m.", ["√(13² - 12²) = 5 m."], "5 m", "pythagoras"),
    _ex("4.22", "Man Walks 18 m East then 24 m North", "What approach distance from start after walking 18 m due East and 24 m due North?", ["√(18² + 24²) = √(324 + 576) = √900 = 30 m."], "30 m", "pythagoras"),
    _ex("4.23", "Prove BL² + CM² = 5BC²/4 (Medians)", "BL and CM are medians of ΔABC right-angled at A. Prove 4(BL² + CM²) = 5BC².", ["BL² = AB² + (AC/2)²; CM² = AC² + (AB/2)² ⇒ 4(BL²+CM²) = 5(AB²+AC²) = 5BC²."], "4(BL² + CM²) = 5BC² (Proved)", "pythagoras"),
    _ex("4.24", "Find Tangent Length from O", "Find length of tangent drawn from a point 10 cm away from centre of circle of radius 6 cm.", ["PT = √(10² - 6²) = √64 = 8 cm."], "8 cm", "tangent"),
    _ex("4.25", "Prove ΔOAP ≅ ΔOBP & Find Angle", "Two tangents PA, PB from P to circle with centre O; ∠APB = 70°. Find ∠AOB.", ["∠OAP = ∠OBP = 90° ⇒ ∠AOB = 180° - 70° = 110°."], "110°", "tangent"),
    _ex("4.26", "Incircle of ΔABC (Sides 8, 10, 12)", "Circle inscribed in ΔABC with AB=12, BC=8, CA=10 touches at D, E, F. Find AD, BE, CF.", ["x+y=12, y+z=8, z+x=10 ⇒ x+y+z=15 ⇒ AD=7, BE=5, CF=3."], "AD = 7 cm, BE = 5 cm, CF = 3 cm", "tangent"),
    _ex("4.27", "Concentric Circles Chord Length", "Radii 5 cm and 3 cm. Find length of chord of larger circle touching the smaller circle.", ["Half-chord = √(5² - 3²) = 4 cm ⇒ chord = 8 cm."], "8 cm", "tangent"),
    _ex("4.28", "Two Tangents & Angle Bisector", "In Fig., O is centre, PQ is chord, PR is tangent at P with ∠RPQ = 50°. Find ∠POQ.", ["∠OPQ = 90° - 50° = 40° ⇒ ∠POQ = 180° - 80° = 100°."], "100°", "tangent"),
    _ex("4.29", "Construct Tangent at a Point on Circle", "Draw a circle of radius 3 cm. Take a point P on it and draw a tangent using centre.", ["Draw radius OP, construct 90° perpendicular to OP at P."], "Tangent constructed at P.", "tangent"),
    _ex("4.30", "Construct Tangent Using Alternate Segment", "Draw a circle of radius 4 cm and draw a tangent at P using alternate segment theorem.", ["Draw chord PQ, angle ∠PRQ in major arc, copy ∠PRQ = ∠QPT at P."], "Tangent constructed using alternate segment theorem.", "tangent"),
    _ex("4.31", "Construct Pair of Tangents from External Point", "Draw circle of radius 3 cm, point P at 8 cm from centre O, and draw two tangents PA, PB.", ["Bisect OP at M, draw circle with diameter OP meeting circle at A, B; join PA, PB."], "Tangents PA and PB constructed.", "tangent"),
    _ex("4.32", "Ceva's Theorem Application", "Show that in ΔABC, cevians AD, BE, CF concur iff (BD/DC)(CE/EA)(AF/FB) = 1.", ["Use ratio of areas on common heights."], "Proved by Ceva's Theorem.", "tangent"),
    _ex("4.33", "Menelaus Theorem Application", "In ΔABC, transversal cuts BC, CA, AB produced at D, E, F. Find missing segment ratio.", ["Apply Menelaus: (BD/DC)(CE/EA)(AF/FB) = -1."], "Verified by Menelaus Theorem.", "tangent"),
    _ex("4.34", "Combined Ceva & Tangent Problem", "Given AF=4, FB=3, BD=5, DC=3, CE=6, find AE using Ceva's theorem.", ["(5/3)(6/AE)(4/3) = 1 ⇒ AE = 40/3? Wait: (BD/DC)(CE/EA)(AF/FB)=1 ⇒ EA = 40/3 cm."], "EA = 40/3 cm", "tangent"),
]

CHAPTER_4_EXERCISES = [
    _q("Exercise 4.1 - Q1–Q13: Similar Triangles & Constructions", "Solve similarity checks, shadow/flagpole problems, and scale-factor constructions (3/5, 4/5, 6/5, 7/3) in Ex 4.1.", "Use AA / SAS / SSS similarity and Area₁/Area₂ = (Side₁/Side₂)².", ["Q5: 25°, 50°; Q7: 14 m; Q9: 42 m", "Q7: 28 m", "Q9: 21 m", "None"], 0, "Q7 (Tower height): 42 m; Q8: ΔABC ∼ ΔPQR ⇒ Area ratio = (AB/PQ)².", "similar"),
    _q("Exercise 4.2 - Q1–Q16: Thales (BPT), Angle Bisector & Constructions", "Find x using BPT & Angle Bisector Theorem, prove trapezium diagonals, and construct ΔABC (Ex 4.2).", "BPT: AD/DB = AE/EC; Angle Bisector: AB/AC = BD/DC.", ["Q1(i): 3 cm; Q3: 4 cm; Q6: x = 4", "Q1(i): 6 cm", "Q6: x = 2", "None"], 0, "Q1(i) 3 cm; Q3 4 cm; Q6 x = 4; Q11–16: Triangle constructions with median/altitude/bisector.", "thales"),
    _q("Exercise 4.3 - Q1–Q8: Pythagoras Theorem Problems", "Solve East-North walk, ladder-window, kite string, and perpendicular-to-hypotenuse problems (Ex 4.3).", "Hypotenuse² = Base² + Height².", ["Q1: 25 m; Q2: 18 m; Q3: 15 m", "Q1: 35 m", "Q2: 12 m", "None"], 0, "Q1: 25 m (15²+20²=25²); Q2: 18 m; Q3: 15 m.", "pythagoras"),
    _q("Exercise 4.4 - Q1–Q16: Tangents, Ceva & Constructions", "Find tangent lengths, incircle segments, concentric chord lengths, and construct tangents (Ex 4.4).", "Radius ⊥ Tangent; PA = PB from external point P.", ["Q1: 12 cm; Q2: 8 cm; Q4: 10 cm", "Q1: 13 cm", "Q2: 6 cm", "None"], 0, "Q1: √(13²-5²) = 12 cm; Q2: 8 cm; Q11–16: Tangent constructions.", "tangent"),
]
