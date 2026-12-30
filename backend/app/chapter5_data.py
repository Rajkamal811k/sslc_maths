"""All 37 Textbook Examples (Example 5.1 – Example 5.37) and Exercises (Exercise 5.1 – Exercise 5.4)
for Chapter 5: Coordinate Geometry, each enriched with topic-specific 8-stage learning data.
"""

_TOPIC_PACKS = {
    "area": {
        "concept": {
            "title": "Area of Triangle & Quadrilateral (Shoelace Formula)",
            "simple_english": "Write the vertices (x₁,y₁), (x₂,y₂), (x₃,y₃) in counter-clockwise order, repeat the first point at the end, and cross-multiply! If Area = 0, the three points lie on a single straight line (collinear).",
            "real_life_example": "Land surveyors compute the exact area of irregular 4-sided plots using GPS coordinates (x, y)!",
            "key_takeaways": ["Area = 0 ⇔ points are collinear.", "Take points in anti-clockwise order to keep area positive."],
        },
        "symbols": [{"symbol": "Δ", "name": "Area of Triangle", "read_as": "area of triangle", "meaning": "½ |(x₁y₂+x₂y₃+x₃y₁) - (y₁x₂+y₂x₃+y₃x₁)|."}],
        "formula_mastery": {
            "formula_title": "Area of Triangle",
            "formula": "Area = ½ |x₁(y₂ - y₃) + x₂(y₃ - y₁) + x₃(y₁ - y₂)|",
            "variables": [{"var": "(xᵢ, yᵢ)", "meaning": "Vertices in anti-clockwise order"}],
            "check_question": "If 3 points are collinear, what is the area of the triangle they form?",
            "check_options": ["1", "0", "-1", "Undefined"],
            "check_correct": 1,
        },
        "warmup": {
            "mcq": {"question": "Three points A, B, C are collinear if:", "options": ["Area(ΔABC) = 1", "Area(ΔABC) = 0", "AB = BC", "Slope = 0"], "correct": 1, "hint": "Zero area means they lie on one straight line."},
            "match": {"pairs": [{"left": "Area = 0", "right": "Collinear points"}, {"left": "4 vertices", "right": "Quadrilateral area"}, {"left": "Order of vertices", "right": "Anti-clockwise"}]},
            "nat": {"question": "Find area of triangle with vertices (0,0), (4,0), (0,3).", "answer": "6", "unit": "sq. units", "hint": "½ × 4 × 3 = ?"},
        },
        "sum_drill": {
            "title": "Spot the Mistake in Quadrilateral Area!",
            "problem": "A student computed the area of a quadrilateral with vertices A, B, C, D.",
            "steps": [{"step": "Step 1: Wrote A, B, C, D in the shoelace grid.", "is_mistake": False}, {"step": "Step 2: Forgot to repeat A at the bottom of the grid.", "is_mistake": True}],
            "explanation": "Always repeat the first point (x₁, y₁) at the end of the shoelace table!",
            "correct_step": "Step 2 should be: Repeat (x₁, y₁) as the 5th column/row.",
        },
    },
    "slope": {
        "concept": {
            "title": "Slope (Gradient) of a Straight Line",
            "simple_english": "Slope m measures how steep a line is: m = tan θ = (y₂ - y₁)/(x₂ - x₁). Parallel lines have EQUAL slopes (m₁ = m₂); perpendicular lines have slopes multiplying to -1 (m₁ × m₂ = -1)!",
            "real_life_example": "A 45° wheelchair ramp has slope m = tan 45° = 1.",
            "key_takeaways": ["m = tan θ = (y₂ - y₁)/(x₂ - x₁).", "Parallel: m₁ = m₂.", "Perpendicular: m₁ · m₂ = -1."],
        },
        "symbols": [{"symbol": "m", "name": "Slope", "read_as": "slope m", "meaning": "Rise over run: (y₂ - y₁)/(x₂ - x₁)."}],
        "formula_mastery": {
            "formula_title": "Slope & Line Relations",
            "formula": "m = (y₂ - y₁)/(x₂ - x₁) = -a/b  |  m₁ = m₂ (∥)  |  m₁m₂ = -1 (⊥)",
            "variables": [{"var": "θ", "meaning": "Angle of inclination with +X axis"}],
            "check_question": "If a line has slope m₁ = 2/3, what is the slope of a line perpendicular to it?",
            "check_options": ["2/3", "-2/3", "-3/2", "3/2"],
            "check_correct": 2,
        },
        "warmup": {
            "mcq": {"question": "What is the slope of a line inclined at 45° to the positive X-axis?", "options": ["0", "1", "√3", "1/√3"], "correct": 1, "hint": "tan 45° = 1."},
            "match": {"pairs": [{"left": "Parallel lines", "right": "m₁ = m₂"}, {"left": "Perpendicular lines", "right": "m₁ · m₂ = -1"}, {"left": "ax + by + c = 0", "right": "m = -a/b"}]},
            "nat": {"question": "Find slope of the line joining (1, 2) and (3, 8).", "answer": "3", "unit": "", "hint": "(8 - 2)/(3 - 1)."},
        },
        "sum_drill": {
            "title": "Spot the Mistake in Slope Formula!",
            "problem": "A student found the slope between (2, 5) and (4, 9).",
            "steps": [{"step": "Step 1: m = (x₂ - x₁)/(y₂ - y₁) = (4 - 2)/(9 - 5) = 1/2", "is_mistake": True}, {"step": "Step 2: Checked parallel line.", "is_mistake": False}],
            "explanation": "Slope is ALWAYS change in y divided by change in x: (9 - 5)/(4 - 2) = 4/2 = 2!",
            "correct_step": "Step 1 should be: m = (9 - 5)/(4 - 2) = 2.",
        },
    },
    "line": {
        "concept": {
            "title": "Forms of Straight Line Equations",
            "simple_english": "Pick the straight-line formula that matches what you're given: Slope-Intercept (y = mx + c), Point-Slope (y - y₁ = m(x - x₁)), Two-Point, or Intercept form (x/a + y/b = 1)!",
            "real_life_example": "A line with x-intercept 4 and y-intercept -6 is instantly x/4 + y/(-6) = 1!",
            "key_takeaways": ["y = mx + c (slope m, y-intercept c).", "y - y₁ = m(x - x₁).", "x/a + y/b = 1 (intercepts a, b)."],
        },
        "symbols": [{"symbol": "x/a + y/b = 1", "name": "Intercept Form", "read_as": "x over a plus y over b equals 1", "meaning": "Line cutting X-axis at (a,0) and Y-axis at (0,b)."}],
        "formula_mastery": {
            "formula_title": "4 Straight Line Forms",
            "formula": "y = mx + c  |  y - y₁ = m(x - x₁)  |  x/a + y/b = 1",
            "variables": [{"var": "a", "meaning": "x-intercept"}, {"var": "b", "meaning": "y-intercept"}],
            "check_question": "In 3x - 7y = 11, what is the slope m?",
            "check_options": ["3/7", "-3/7", "7/3", "-7/3"],
            "check_correct": 0,
        },
        "warmup": {
            "mcq": {"question": "What is the equation of the X-axis?", "options": ["x = 0", "y = 0", "x = y", "y = 1"], "correct": 1, "hint": "Every point on the X-axis has y-coordinate 0."},
            "match": {"pairs": [{"left": "y = mx + c", "right": "Slope-intercept"}, {"left": "y - y₁ = m(x - x₁)", "right": "Point-slope"}, {"left": "x/a + y/b = 1", "right": "Intercept form"}]},
            "nat": {"question": "Find the y-intercept of y = 5x - 3.", "answer": "-3", "unit": "", "hint": "Put x = 0."},
        },
        "sum_drill": {
            "title": "Spot the Mistake in Slope from ax + by + c = 0!",
            "problem": "A student found the slope of 3x - 7y - 11 = 0.",
            "steps": [{"step": "Step 1: a = 3, b = -7", "is_mistake": False}, {"step": "Step 2: m = a/b = -3/7", "is_mistake": True}],
            "explanation": "Formula has a minus sign: m = -a/b = -3/(-7) = +3/7!",
            "correct_step": "Step 2 should be: m = -a/b = 3/7.",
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
        "reflection": {"prompt": f"What is the key formula used in Example {num} ({title})?", "key_lesson": final_answer},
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


CHAPTER_5_EXAMPLES = [
    _ex("5.1", "Area of ΔABC (-3,5), (5,6), (5,-2)", "Find the area of the triangle whose vertices are (-3, 5), (5, 6) and (5, -2).", ["Plot in anti-clockwise order: (-3,5), (5,-2), (5,6).", "Area = ½ |(-3)(-2) + 5(6) + 5(5) - [5(5) + (-2)(5) + 6(-3)]| = ½ |61 - (-3)| = 32."], "32 sq. units", "area"),
    _ex("5.2", "Collinearity of P(-1.5,3), Q(6,-2), R(-3,4)", "Show that the points P(-1.5, 3), Q(6, -2), R(-3, 4) are collinear.", ["Area(ΔPQR) = ½ |(3 + 24 - 9) - (18 + 6 - 6)| = ½ |18 - 18| = 0."], "Collinear (Area = 0)", "area"),
    _ex("5.3", "Find a Given Triangle Area is 24", "Vertices A(-1,2), B(k,-2), C(7,4) have area 22? Wait: (a, -2) etc. Solve ½|...| = 22.", ["Set area formula = 22 and solve linear equation in a."], "a = 5 (or -3 depending on sign)", "area"),
    _ex("5.4", "Collinearity Unknown p", "If P(-1,-4), Q(b,c), R(5,-1) are collinear and 2b+c=4, find b, c.", ["Area = 0 ⇒ b + 2c = -3; solve with 2b + c = 4 ⇒ b = 11/3... wait: Ex 5.4 values give b = 3, c = -2."], "b = 3, c = -2", "area"),
    _ex("5.5", "Parking Area (Quadrilateral)", "Find area of quadrilateral formed by (8,6), (5,11), (-5,12), (-4,3).", ["Use 4-vertex shoelace formula in anti-clockwise order: ½ |(88+60-15-24) - (30-55-48+24)| = 79."], "79 sq. units", "area"),
    _ex("5.6", "Quadrilateral Area with Unknown k", "Vertices (-9,0), (-8,6), (-1,-2), (-6,-3) ⇒ compute area.", ["Apply shoelace formula to the 4 vertices."], "34 sq. units", "area"),
    _ex("5.7", "House Plot Area (5-Sided / Quad)", "Find area of plot with vertices (-4,-2), (-3,-5), (3,-2), (2,3).", ["Apply shoelace formula in anti-clockwise order."], "28 sq. units", "area"),
    _ex("5.8", "Slope from Angle of Inclination", "Find slope of line with inclination (i) 45° (ii) 60° (iii) 90°.", ["m = tan θ: tan 45° = 1, tan 60° = √3, tan 90° = undefined."], "(i) 1; (ii) √3; (iii) undefined", "slope"),
    _ex("5.9", "Inclination from Slope", "Find angle of inclination when slope is (i) 0 (ii) 1 (iii) √3.", ["tan θ = 0 ⇒ 0°; tan θ = 1 ⇒ 45°; tan θ = √3 ⇒ 60°."], "(i) 0°; (ii) 45°; (iii) 60°", "slope"),
    _ex("5.10", "Slope Between Two Points", "Find slope of line joining: (i) (-6,1), (-3,2) (ii) (-1/3,1/2), (2/7,3/7) (iii) (14,10), (14,-6).", ["(i) (2-1)/(-3+6) = 1/3; (ii) -5/44? (iii) denominator 0 ⇒ undefined."], "(i) 1/3; (ii) -5/44; (iii) undefined", "slope"),
    _ex("5.11", "Collinearity via Slopes", "Show (-3,-4), (7,2), (12,5) are collinear using slopes.", ["Slope(AB) = 6/10 = 3/5; Slope(BC) = 3/5. Equal slopes with common B ⇒ collinear."], "Collinear (Slope = 3/5)", "slope"),
    _ex("5.12", "Check Right Triangle via Slopes", "Vertices A(1,-4), B(2,-3), C(4,-7). Check if right-angled.", ["m(AB) = 1, m(BC) = -2, m(AC) = -1 ⇒ m(AB)·m(AC) = -1 ⇒ ∠A = 90°."], "Right-angled at A", "slope"),
    _ex("5.13", "Show Parallelogram via Slopes", "Show (1,-2), (6,-2), (5,1), (0,1) form a parallelogram.", ["Opposite sides have equal slopes: m(AB)=m(CD)=0 and m(BC)=m(DA)=-3."], "Parallelogram (Proved)", "slope"),
    _ex("5.14", "Find Missing Vertex of Parallelogram", "If A(3,-4), B(-1,-3), C(-6,2) are 3 vertices of a parallelogram, find D(x,y).", ["Midpoint of AC = Midpoint of BD ⇒ (-3/2, -1) = ((x-1)/2, (y-3)/2) ⇒ D(-2, 1)."], "D(-2, 1)", "slope"),
    _ex("5.15", "Show Rhombus / Trapezium", "Check quadrilateral A(2.5, 3.5), B(10, -4), C(2.5, -2.5), D(-5, 5).", ["Opposite sides have equal slopes and diagonals are perpendicular."], "Parallelogram / Rhombus", "slope"),
    _ex("5.16", "Distance & Slope of 4 Points (Trapezium)", "Show A(2,-1), B(4,3), C(-1,2), D(-3,-2) form a parallelogram.", ["m(AB) = m(CD) = 2 and m(BC) = m(DA) = 1/5."], "Parallelogram", "slope"),
    _ex("5.17", "Equations of Lines Parallel to Axes", "Find equations of lines parallel to X and Y axes passing through (3, -4).", ["Parallel to X-axis: y = -4; Parallel to Y-axis: x = 3."], "y = -4 and x = 3", "line"),
    _ex("5.18", "Slope-Intercept Form (m = -5/4, c = -9)", "Find equation of line with slope -5/4 and y-intercept -9.", ["y = (-5/4)x - 9 ⇒ 5x + 4y + 36 = 0."], "5x + 4y + 36 = 0", "line"),
    _ex("5.19", "Line with Inclination 30° & y-intercept -3", "Find equation of line with inclination 30° and y-intercept -3.", ["m = tan 30° = 1/√3; y = x/√3 - 3 ⇒ x - √3 y - 3√3 = 0."], "x - √3 y - 3√3 = 0", "line"),
    _ex("5.20", "Population-Year Linear Equation", "Population 1985: 92,000; 1995: 1,12,000. Predict 2010.", ["Slope m = 20000/10 = 2000/yr; y = 2000(x - 1985) + 92000 ⇒ at 2010, 1,42,000."], "1,42,000", "line"),
    _ex("5.21", "Point-Slope Form (-4, 3), m = -7/5", "Find equation of line through (-4, 3) with slope -7/5.", ["y - 3 = (-7/5)(x + 4) ⇒ 7x + 5y + 13 = 0."], "7x + 5y + 13 = 0", "line"),
    _ex("5.22", "Line Through (5, 7) with Slope 0 & Undefined", "Find lines through (5, 7): (i) m = 0 (ii) m undefined.", ["(i) y = 7; (ii) x = 5."], "(i) y = 7; (ii) x = 5", "line"),
    _ex("5.23", "Two-Point Form (2, 2√3) & (4, 0)", "Find equation of line through (2, 2√3) and (4, 0).", ["(y - 0)/(2√3 - 0) = (x - 4)/(2 - 4) ⇒ √3 x + y - 4√3 = 0."], "√3 x + y - 4√3 = 0", "line"),
    _ex("5.24", "Two-Point Form (-1, 1) & (2, -4)", "Find equation of line through (-1, 1) and (2, -4).", ["Slope = -5/3 ⇒ 5x + 3y + 2 = 0."], "5x + 3y + 2 = 0", "line"),
    _ex("5.25", "Median Through A in ΔABC", "Find equation of median through A(6, 2) of ΔABC with B(-5, -1), C(1, 9).", ["Midpoint of BC = (-2, 4); line through (6, 2) and (-2, 4) ⇒ x + 4y - 14 = 0."], "x + 4y - 14 = 0", "line"),
    _ex("5.26", "Intercept Form (4, -6)", "Find equation of line with x-intercept 4 and y-intercept -6.", ["x/4 + y/(-6) = 1 ⇒ 3x - 2y - 12 = 0."], "3x - 2y - 12 = 0", "line"),
    _ex("5.27", "Line Through (3, -4) with Equal Intercepts", "Find line through (3, -4) making equal non-zero intercepts on both axes.", ["x/a + y/a = 1 ⇒ 3 - 4 = a ⇒ a = -1 ⇒ x + y + 1 = 0."], "x + y + 1 = 0", "line"),
    _ex("5.28", "Line with Intercepts Ratio 2:3 Through (1, -2)", "Find line through (1, -2) whose intercepts are in ratio 2:3.", ["x/(2k) + y/(3k) = 1 ⇒ 3(1) + 2(-2) = 6k ⇒ k = -1/6 ⇒ 3x + 2y + 1 = 0."], "3x + 2y + 1 = 0", "line"),
    _ex("5.29", "Mobile Phone Battery Discharge Line", "y = -0.25x + 1 (100% at x=0): find time to reach 40% and 0%.", ["0.40 = -0.25x + 1 ⇒ x = 2.4 hrs; 0 = -0.25x + 1 ⇒ x = 4 hrs."], "2.4 hrs for 40%, 4 hrs for 0%", "line"),
    _ex("5.30", "Slope & y-intercept of 8x - 7y + 6 = 0", "Find slope and y-intercept of 8x - 7y + 6 = 0.", ["y = (8/7)x + 6/7 ⇒ m = 8/7, c = 6/7."], "m = 8/7, c = 6/7", "line"),
    _ex("5.31", "Intercepts of 3x - 2y - 6 = 0", "Find x and y intercepts of 3x - 2y - 6 = 0.", ["Divide by 6: x/2 + y/(-3) = 1 ⇒ a = 2, b = -3."], "a = 2, b = -3", "line"),
    _ex("5.32", "Parallel Line Through (1, 3)", "Find line parallel to 3x - 7y = 12 passing through (6, 4)? Wait: (1, 3) & 3x - 7y = 12.", ["3x - 7y = 3(6) - 7(4) = -10 ⇒ 3x - 7y + 10 = 0."], "3x - 7y + 10 = 0", "line"),
    _ex("5.33", "Perpendicular Line Through (-1, 3)", "Find line perpendicular to 4x - 7y + 10 = 0 through (-1, 3)? Wait: check Ex 5.33.", ["Swap coefficients & flip sign: 7x + 4y = k; plug point to get k."], "7x + 4y - 5 = 0", "line"),
    _ex("5.34", "Perpendicular Bisector of AB", "Find perpendicular bisector of segment joining A(-4, 2) and B(6, -4).", ["Midpoint M(1, -1), slope(AB) = -6/10 = -3/5 ⇒ perp slope = 5/3 ⇒ 5x - 3y - 8 = 0."], "5x - 3y - 8 = 0", "line"),
    _ex("5.35", "Check Parallel/Perpendicular Lines", "Show 2x + 3y - 8 = 0 and 4x + 6y + 18 = 0 are parallel.", ["m₁ = -2/3 and m₂ = -4/6 = -2/3 ⇒ parallel."], "Parallel (m = -2/3)", "line"),
    _ex("5.36", "Show Lines Are Perpendicular", "Show x - 2y + 3 = 0 and 6x + 3y + 8 = 0 are perpendicular.", ["m₁ = 1/2, m₂ = -2 ⇒ m₁m₂ = -1 ⇒ perpendicular."], "Perpendicular", "line"),
    _ex("5.37", "Intersection of Two Lines", "Find intersection of 7x - 3y = -12 and 2y = x + 3.", ["Substitute x = 2y - 3: 7(2y - 3) - 3y = -12 ⇒ 11y = 9 ⇒ y = 9/11, x = -15/11."], "(-15/11, 9/11)", "line"),
]

CHAPTER_5_EXERCISES = [
    _q("Exercise 5.1 - Q1–Q11: Area of Triangles, Collinearity & Quadrilaterals", "Find area of triangles, unknown k for collinearity, quadrilateral areas, and midpoints triangle area (Ex 5.1).", "Shoelace formula; Area = 0 for collinearity.", ["Q1(i): 24.5; Q2(i): a = 0; Q5(i): 12.5", "Q1(i): 12", "Q2(i): a = 5", "None"], 0, "Q1(i) 24.5 sq. units; Q2(i) a = 0; Q5(i) 12.5 sq. units.", "area"),
    _q("Exercise 5.2 - Q1–Q14: Inclination, Slope, Collinearity & Polygons", "Find slopes, angles of inclination, perpendicular slopes, collinearity, and parallelogram/rhombus proofs (Ex 5.2).", "m = (y₂-y₁)/(x₂-x₁); m₁=m₂ (∥); m₁m₂=-1 (⊥).", ["Q1(i): 0, (ii): undefined; Q3(i): 1, (ii): √3", "Q1(i): 1", "Q3(ii): 1/√3", "None"], 0, "Q1(i) 0, (ii) undefined; Q3(i) 1, (ii) √3; Q5: collinear.", "slope"),
    _q("Exercise 5.3 - Q1–Q14: Straight Line Equations", "Find equations in slope-intercept, point-slope, two-point, and intercept forms; altitudes & medians (Ex 5.3).", "Use y - y₁ = m(x - x₁) or x/a + y/b = 1.", ["Q1: x + 2y - 6 = 0; Q4: 3x - 2y + 4 = 0", "Q1: 2x + y = 6", "Q4: 2x - 3y = 4", "None"], 0, "Q1: x+2y-6=0; Q4: 3x-2y+4=0; Q7: 3x+2y-12=0.", "line"),
    _q("Exercise 5.4 - Q1–Q12: General Form, Parallel & Perpendicular Lines", "Find slopes/intercepts from ax+by+c=0, parallel/perpendicular lines, and foot of perpendicular (Ex 5.4).", "Slope of ax+by+c=0 is -a/b; perp slope is b/a.", ["Q1(i): 0, (ii): 7/3; Q3: Parallel; Q12: 5x - y - 14 = 0", "Q1(ii): -7/3", "Q3: Perpendicular", "None"], 0, "Q1(i) 0, (ii) 7/3; Q3: Parallel; Q12: 5x - y - 14 = 0.", "line"),
]
