"""All 31 Textbook Examples (Example 7.1 – Example 7.31) and Exercises (Exercise 7.1 – Exercise 7.4)
for Chapter 7: Mensuration, each enriched with topic-specific 8-stage learning data.
"""

_TOPIC_PACKS = {
    "surface": {
        "concept": {
            "title": "Surface Area of 3D Solids",
            "simple_english": "Curved Surface Area (C.S.A.) is only the side wrapper (like a label on a tin). Total Surface Area (T.S.A.) adds the flat circular top and/or bottom!",
            "real_life_example": "A garden roller levels grass using ONLY its Curved Surface Area 2πrh per revolution!",
            "key_takeaways": ["Cylinder C.S.A. = 2πrh, T.S.A. = 2πr(h + r).", "Cone C.S.A. = πrl, l = √(r² + h²).", "Sphere = 4πr²; Hemisphere C.S.A. = 2πr², T.S.A. = 3πr²."],
        },
        "symbols": [{"symbol": "l", "name": "Slant Height", "read_as": "l", "meaning": "√(r² + h²) for cone, or √(h² + (R-r)²) for frustum."}],
        "formula_mastery": {
            "formula_title": "Key Surface Area Formulas",
            "formula": "Cylinder: 2πrh | Cone: πrl | Sphere: 4πr² | Frustum: π(R+r)l",
            "variables": [{"var": "r, R", "meaning": "Inner / outer radii"}, {"var": "l", "meaning": "Slant height"}],
            "check_question": "What is the T.S.A. of a solid hemisphere of radius r?",
            "check_options": ["2πr²", "3πr²", "4πr²", "πr²"],
            "check_correct": 1,
        },
        "warmup": {
            "mcq": {"question": "What is the slant height l of a cone with r = 7 m and h = 24 m?", "options": ["25 m", "31 m", "17 m", "26 m"], "correct": 0, "hint": "√(7² + 24²) = √625 = 25."},
            "match": {"pairs": [{"left": "Cylinder C.S.A.", "right": "2πrh"}, {"left": "Cone C.S.A.", "right": "πrl"}, {"left": "Sphere Surface Area", "right": "4πr²"}]},
            "nat": {"question": "If base area of a hemisphere (πr²) is 1386 m², find its T.S.A. (3πr²).", "answer": "4158", "unit": "m²", "hint": "3 × 1386."},
        },
        "sum_drill": {
            "title": "Spot the Mistake in Frustum Slant Height!",
            "problem": "A student found slant height l of a frustum with R = 5 m, r = 2 m, h = 4 m.",
            "steps": [{"step": "Step 1: Computed R + r = 7 m.", "is_mistake": True}, {"step": "Step 2: Used Pythagoras.", "is_mistake": False}],
            "explanation": "Slant height uses the DIFFERENCE of radii (R - r): l = √(h² + (R - r)²) = √(4² + 3²) = 5 m!",
            "correct_step": "Step 1 should be: R - r = 5 - 2 = 3 m ⇒ l = √(16 + 9) = 5 m.",
        },
    },
    "volume": {
        "concept": {
            "title": "Volume of 3D Solids & Combined/Converted Shapes",
            "simple_english": "Volume measures how much space/liquid fits inside a 3D shape (cubic units). Three cones of the same radius & height fill 1 cylinder! When melting and recasting a solid, TOTAL VOLUME NEVER CHANGES!",
            "real_life_example": "1 m³ = 1000 litres! And melting a big sphere of radius 16 cm into 2 cm spheres gives (16/2)³ = 512 spheres!",
            "key_takeaways": ["Cylinder: πr²h | Cone: (1/3)πr²h | Sphere: (4/3)πr³.", "Combined volume = sum of parts; Recasting keeps total volume equal."],
        },
        "symbols": [{"symbol": "1 m³", "name": "Cubic Metre", "read_as": "1 cubic metre", "meaning": "Equals 1000 litres."}],
        "formula_mastery": {
            "formula_title": "Key Volume Formulas",
            "formula": "Cylinder: πr²h  |  Cone: ⅓πr²h  |  Sphere: ⁴⁄₃πr³  |  Frustum: ⅓πh(R²+Rr+r²)",
            "variables": [{"var": "h", "meaning": "Perpendicular height"}],
            "check_question": "How many identical cones (same r and h) fill one cylinder?",
            "check_options": ["2", "3", "4", "6"],
            "check_correct": 1,
        },
        "warmup": {
            "mcq": {"question": "If a sphere of radius 16 cm is melted into spheres of radius 2 cm, how many are formed?", "options": ["8", "64", "512", "256"], "correct": 2, "hint": "(16 / 2)³ = 8³ = 512."},
            "match": {"pairs": [{"left": "Cylinder", "right": "πr²h"}, {"left": "Cone", "right": "⅓πr²h"}, {"left": "Solid Hemisphere", "right": "⅔πr³"}]},
            "nat": {"question": "Find volume of a cylinder with base area 250 m² and height 2 m.", "answer": "500", "unit": "m³", "hint": "Base area × height."},
        },
        "sum_drill": {
            "title": "Spot the Mistake in Combined Surface Area!",
            "problem": "A student found T.S.A. of a toy (cylinder surmounted by hemisphere).",
            "steps": [{"step": "Step 1: Added T.S.A. of cylinder + T.S.A. of hemisphere.", "is_mistake": True}, {"step": "Step 2: Used r = 6 cm.", "is_mistake": False}],
            "explanation": "The joined circular face inside is hidden! Only count visible surfaces: Cylinder C.S.A. + Hemisphere C.S.A. + Cylinder Bottom.",
            "correct_step": "Step 1 should be: 2πrh + 2πr² + πr² = πr(2h + 3r).",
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
        "reflection": {"prompt": f"Which formula was used in Example {num} ({title})?", "key_lesson": final_answer},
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


CHAPTER_7_EXAMPLES = [
    _ex("7.1", "C.S.A. & T.S.A. of Cylindrical Drum", "Cylindrical drum h = 20 cm, r = 14 cm. Find C.S.A. and T.S.A.", ["C.S.A. = 2(22/7)(14)(20) = 1760 cm².", "T.S.A. = 2(22/7)(14)(20+14) = 2992 cm²."], "C.S.A. = 1760 cm², T.S.A. = 2992 cm²", "surface"),
    _ex("7.2", "Diameter of Cylinder from C.S.A.", "C.S.A. of cylinder of height 14 cm is 88 cm². Find diameter.", ["2(22/7)r(14) = 88 ⇒ 2r = 2 cm."], "2 cm", "surface"),
    _ex("7.3", "Garden Roller in 8 Revolutions", "Roller length 3 m, diameter 2.8 m (r = 1.4 m). Area covered in 8 revolutions?", ["1 rev = 2(22/7)(1.4)(3) = 26.4 m²; 8 revs = 211.2 m²."], "211.2 m²", "surface"),
    _ex("7.4", "Painting Hollow Cylindrical Tunnel", "Thickness 2 m, inner radius 6 m (R = 8 m), height 25 m. Litres of paint at 10 m²/L?", ["C.S.A. = 2(22/7)(8+6)(25) = 2200 m² ⇒ 2200/10 = 220 litres."], "220 litres", "surface"),
    _ex("7.5", "Conical Tent Canvas Length", "Cone r = 7 m, h = 24 m, canvas width 4 m. Find canvas length.", ["l = √(7²+24²) = 25 m; C.S.A. = 550 m² ⇒ length = 550/4 = 137.5 m."], "137.5 m", "surface"),
    _ex("7.6", "Slant Height of Cone from T.S.A.", "T.S.A. of cone of radius 7 cm is 704 cm². Find slant height.", ["(22/7)(7)(l + 7) = 704 ⇒ l + 7 = 32 ⇒ l = 25 cm."], "25 cm", "surface"),
    _ex("7.7", "Cylinder with Conical Cavity T.S.A.", "Solid cylinder h=2.4 cm, d=1.4 cm (r=0.7 cm) with conical cavity hollowed out. Find T.S.A.", ["l = 2.5 cm; T.S.A. = πr(2h + l + r) = 17.6 cm²."], "17.6 cm²", "surface"),
    _ex("7.8", "Diameter of Sphere (Area 154 m²)", "Find diameter of a sphere whose surface area is 154 m².", ["4(22/7)r² = 154 ⇒ r² = 49/4 ⇒ r = 7/2 ⇒ d = 7 m."], "7 m", "surface"),
    _ex("7.9", "Ratio of Balloon Surface Areas", "Spherical balloon radius increases from 12 cm to 16 cm. Ratio of surface areas?", ["(12/16)² = (3/4)² = 9 : 16."], "9 : 16", "surface"),
    _ex("7.10", "T.S.A. of Hemisphere from Base Area", "Base area of hemisphere is 1386 m². Find T.S.A.", ["T.S.A. = 3 × 1386 = 4158 m²."], "4158 m²", "surface"),
    _ex("7.11", "Hollow Hemispherical Shell C.S.A. & T.S.A.", "Inner r = 3 m, outer R = 5 m. Find C.S.A. and T.S.A.", ["C.S.A. = 2π(25+9) = 213.71 m²; T.S.A. = π(75+9) = 264 m²."], "C.S.A. = 213.71 m², T.S.A. = 264 m²", "surface"),
    _ex("7.12", "Ratio of C.S.A.: Sphere, Cylinder, Cone", "Same height = radius (cone/cylinder) and sphere of radius r. Ratio of C.S.A.s?", ["4πr² : 2πr² : πr(√2 r) = 4 : 2 : √2 = 2√2 : √2 : 1."], "2√2 : √2 : 1", "surface"),
    _ex("7.13", "C.S.A. of Frustum (l=5, R=4, r=1)", "Slant height 5 cm, radii 4 cm and 1 cm. Find C.S.A.", ["π(4 + 1)(5) = (22/7)(25) = 78.57 cm²."], "78.57 cm²", "surface"),
    _ex("7.14", "Metallic Bucket (Frustum) C.S.A. & T.S.A.", "Top d=10 m (R=5), bottom d=4 m (r=2), h=4 m. Find C.S.A. and T.S.A.", ["l = 5 m; C.S.A. = 110 m²; T.S.A. = 201.14 m²."], "C.S.A. = 110 m², T.S.A. = 201.14 m²", "surface"),
    _ex("7.15", "Volume of Cylinder from Base Area", "Base area 250 m², height 2 m. Find volume.", ["V = 250 × 2 = 500 m³."], "500 m³", "volume"),
    _ex("7.16", "Height of Cylindrical Water Tank", "Volume 1.078 × 10⁶ litres (= 1078 m³), diameter 7 m. Find height.", ["(22/7)(7/2)² h = 1078 ⇒ h = 28 m."], "28 m", "volume"),
    _ex("7.17", "Volume of Hollow Iron Cylinder", "h = 9 cm, r = 21 cm, R = 28 cm. Find iron volume.", ["(22/7)(28² - 21²)(9) = 9702 cm³."], "9702 cm³", "volume"),
    _ex("7.18", "Comparing Cylinders A and B", "Cylinder A (d=7, h=21) vs B (d=21, h=7): compare volumes and T.S.A.", ["V(A)=808.5 cm³, V(B)=2425.5 cm³; Ratio 1:3; B has greater T.S.A."], "B is greater; Ratio = 1 : 3", "volume"),
    _ex("7.19", "Radius of Cone from Volume", "Volume = 11088 cm³, height = 24 cm. Find radius.", ["(1/3)(22/7)r²(24) = 11088 ⇒ r² = 441 ⇒ r = 21 cm."], "21 cm", "volume"),
    _ex("7.20", "Ratio of Radii of Two Cones", "Volume ratio 2:3 and h₂ = 2h₁. Find r₁ : r₂.", ["(r₁/r₂)² (1/2) = 2/3 ⇒ r₁/r₂ = 2/√3."], "2 : √3", "volume"),
    _ex("7.21", "Carved Hemisphere Radius", "Volume 29106 cm³; new hemisphere is 2/3 of it (= 19404 cm³). Find new radius.", ["(2/3)(22/7)r³ = 19404 ⇒ r³ = 9261 ⇒ r = 21 cm."], "21 cm", "volume"),
    _ex("7.22", "Mass of Hollow Brass Sphere", "Inner d=14 cm (r=7), thickness 1 mm (R=7.1), density 17.3 g/cm³. Find mass.", ["V = (4/3)(22/7)(7.1³ - 7³) = 62.48 cm³ ⇒ mass = 1080.90 g."], "1080.90 g", "volume"),
    _ex("7.23", "Volume of Frustum (h=45, R=28, r=7)", "h = 45 cm, R = 28 cm, r = 7 cm. Find volume.", ["(1/3)(22/7)(45)(28² + 28×7 + 7²) = 48510 cm³."], "48510 cm³", "volume"),
    _ex("7.24", "Toy (Cylinder + Hemisphere) T.S.A.", "Total height 25 cm, diameter 12 cm (r = 6 cm, cyl h = 19 cm). Find T.S.A.", ["πr(2h + 3r) = (22/7)(6)(38 + 18) = 1056 cm²."], "1056 cm²", "volume"),
    _ex("7.25", "Jewel Box (Cuboid + Half Cylinder)", "30×15×10 cm cuboid topped by half cylinder. Find volume.", ["4500 + ½(22/7)(7.5)²(30) = 4500 + 2651.79 = 7151.79 cm³."], "7151.79 cm³", "volume"),
    _ex("7.26", "Tent for 150 Persons", "4 m²/person (πr²=600), 40 m³/person (V=6000), cyl h₁=8 m. Find cone height h₂.", ["600(8 + h₂/3) = 6000 ⇒ h₂/3 = 2 ⇒ h₂ = 6 m."], "6 m", "volume"),
    _ex("7.27", "Funnel Outer Surface Area", "Cylinder h₂=12 cm, d=12 cm (r=6); frustum top d=24 cm (R=12), total h=20 cm (h₁=8). Find outer area.", ["l = 10 cm; Area = π(2×6×12 + 18×10) = 1018.28 cm²."], "1018.28 cm²", "volume"),
    _ex("7.28", "Cube with Hemispherical Cavity T.S.A.", "Hemisphere of diameter l cut out from cube of side l. Find remaining T.S.A.", ["6l² + 2π(l/2)² - π(l/2)² = ¼(24 + π)l²."], "¼(24 + π)l² sq. units", "volume"),
    _ex("7.29", "Melting 16 cm Sphere into 2 cm Spheres", "How many 2 cm spheres from a 16 cm sphere?", ["n = (16/2)³ = 8³ = 512."], "512 spheres", "volume"),
    _ex("7.30", "Reshaping 24 cm Cone into Cylinder", "Cone h=24 cm reshaped into cylinder of same radius. Find cylinder height.", ["πr²h₂ = ⅓πr²(24) ⇒ h₂ = 8 cm."], "8 cm", "volume"),
    _ex("7.31", "Ice Cream Cones from Cylindrical Tub", "Tub r=6, h=15; cones r₁=3, h₁=9 with hemispherical cap. How many cones?", ["V(tub) / V(one cone + cap) = (36×15) / (27 + 18) = 540 / 45 = 12."], "12 cones", "volume"),
]

CHAPTER_7_EXERCISES = [
    _q("Exercise 7.1 - Q1–Q10: Surface Areas of 3D Solids", "Solve ratio cylinder, iron cylinder, hollow wooden log, rotating right triangle, conical tent, birthday caps, sphere 25% increase, hemisphere painting, and frustum lamp (Ex 7.1).", "Q1: 5x·7x ⇒ r=25, h=35; Q8: 1.25² = 1.5625 ⇒ +56.25%.", ["Q1: r=25 cm, h=35 cm; Q8: 56.25%", "Q1: r=15, h=21", "Q8: 25%", "None"], 0, "Q1: r=25 cm, h=35 cm; Q6: 20 caps; Q8: 56.25% increase.", "surface"),
    _q("Exercise 7.2 - Q1–Q10: Volumes of 3D Solids", "Solve well embankment, water rise, conical wood, petrol emptying, rotating triangle, cone ratios, sphere ratios, shell volume, and frustum milk cost (Ex 7.2).", "Q1: π(5)²(14) = π(10²-5²)h ⇒ h = 14/3 = 4.67 m; Q2: 1 cm.", ["Q1: 4.67 m; Q2: 1 cm; Q7: 64 : 343", "Q1: 5 m; Q2: 2 cm", "Q7: 16 : 49", "None"], 0, "Q1: 4.67 m; Q2: 1 cm; Q6: 5:7; Q7: 64:343; Q10: ₹418.38.", "volume"),
    _q("Exercise 7.3 - Q1–Q7: Combined Solids", "Solve bowl+cylinder vessel, cylinder+2 cones, carved cone, displaced water, medicine capsule, cube+hemisphere, and enclosed sphere (Ex 7.3).", "Q1: r=7, cyl h=6 ⇒ V = 1642.67 cm³; Q7: 4πr², 4πr², 1:1.", ["Q1: 1642.67 cm³; Q2: 66 cm³; Q7: 1 : 1", "Q2: 33 cm³", "Q7: 2 : 1", "None"], 0, "Q1: 1642.67 cm³; Q2: 66 cm³; Q6: 332.5 cm²; Q7: 1 : 1.", "volume"),
    _q("Exercise 7.4 - Q1–Q8: Conversion of Solids", "Solve melted sphere→cylinder, pipe→tank, conical→cylindrical flask, cone→hollow sphere, sump→overhead tank, shell→cylinder, sphere→hollow cylinder, and bowl→cylinder (Ex 7.4).", "Equate Volume(before) = Volume(after).", ["Q1: 36 cm; Q2: 2 hours; Q7: 1 cm", "Q1: 18 cm; Q2: 4 hours", "Q7: 2 cm", "None"], 0, "Q1: 36 cm; Q2: 2 hours; Q3: h/(3x²); Q4: 6 cm; Q7: 1 cm.", "volume"),
]
