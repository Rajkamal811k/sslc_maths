from sqlalchemy.orm import Session
from app.chapter1_examples import CHAPTER_1_EXAMPLES
from app.models.curriculum import Chapter, ChapterJourney

JOURNEY_DATA = {
    1: {
        "stage1_concept": {
            "title": "What are Relations and Functions?",
            "simple_english": "Think of a relation as pairing items from two groups—like pairing each student with their favourite sport. A function is a special, super-fair relation where every input has ONLY ONE output, just like a vending machine where pressing button A1 always gives you one specific snack!",
            "real_life_example": "Your roll number → Your name. One roll number belongs to only one student, so it is a function!",
            "key_takeaways": [
                "A × B pairs every item in set A with every item in set B.",
                "A relation is any subset of A × B.",
                "A function gives each input exactly ONE output.",
            ],
        },
        "stage2_symbols": [
            {"symbol": "A × B", "name": "Cartesian Product", "read_as": "A cross B", "meaning": "All ordered pairs (a, b) where a is from A and b is from B."},
            {"symbol": "f: A → B", "name": "Function Mapping", "read_as": "f maps A to B", "meaning": "A rule f that connects every element of A to an element in B."},
            {"symbol": "n(A)", "name": "Cardinality", "read_as": "n of A", "meaning": "Total number of elements inside set A."},
            {"symbol": "f ∘ g(x)", "name": "Composition", "read_as": "f of g of x", "meaning": "Apply g to x first, then apply f to the result: f(g(x))."},
        ],
        "stage3_formula_mastery": {
            "formula_title": "Cartesian Product Size",
            "formula": "n(A × B) = n(A) × n(B)",
            "variables": [
                {"var": "n(A)", "meaning": "Number of elements in the first set A"},
                {"var": "n(B)", "meaning": "Number of elements in the second set B"},
                {"var": "n(A × B)", "meaning": "Total ordered pairs in A × B"},
            ],
            "check_question": "If set A has 4 shirts and set B has 3 pants, how many outfit pairs n(A × B) can you make?",
            "check_options": ["7", "12", "1", "16"],
            "check_correct": 1,
        },
        "stage4_warmup": {
            "mcq": {
                "question": "Which of these is ALWAYS true for a function f: A → B?",
                "options": [
                    "One input can have two outputs",
                    "Every input has exactly one output",
                    "Every output must be used",
                    "A and B must have the same size",
                ],
                "correct": 1,
                "hint": "Remember the vending machine rule: one button = one snack!",
            },
            "match": {
                "pairs": [
                    {"left": "Domain", "right": "Set of all inputs (A)"},
                    {"left": "Co-domain", "right": "Set of all possible outputs (B)"},
                    {"left": "Range", "right": "Actual outputs produced by f"},
                ]
            },
            "nat": {
                "question": "If n(A) = 3 and n(B) = 5, find n(A × B).",
                "answer": "15",
                "unit": "pairs",
                "hint": "Multiply n(A) and n(B).",
            },
        },
        "stage5_examples": CHAPTER_1_EXAMPLES,
        "stage6_exercises": [
            {
                "problem": "If f(x) = x² - 1 and g(x) = x + 2, find g(f(2)).",
                "hint": "First calculate f(2), then put that number into g(x).",
                "options": ["3", "5", "6", "15"],
                "correct": 1,
                "solution": "f(2) = 2² - 1 = 3. Then g(3) = 3 + 2 = 5.",
            }
        ],
        "stage7_sum_drill": {
            "title": "Spot the Mistake in Composition!",
            "problem": "A student tried to find f ∘ g(2) where f(x) = 3x and g(x) = x + 4. Find the wrong step!",
            "steps": [
                {"step": "Step 1: f ∘ g(2) = f(g(2))", "is_mistake": False},
                {"step": "Step 2: First find f(2) = 3 × 2 = 6", "is_mistake": True},
                {"step": "Step 3: Then add 4 to get 10", "is_mistake": False},
            ],
            "explanation": "In f(g(2)), you must evaluate the INNER function g(2) first: g(2) = 2 + 4 = 6, then f(6) = 3 × 6 = 18!",
            "correct_step": "Step 2 should be: g(2) = 2 + 4 = 6, then f(6) = 3 × 6 = 18.",
        },
    },
    2: {
        "stage1_concept": {
            "title": "Numbers and Sequences",
            "simple_english": "Sequences are ordered lists of numbers that follow a secret pattern! In an Arithmetic Progression (A.P.), you add the same number every step (like saving ₹50 every week). In a Geometric Progression (G.P.), you multiply by the same number every step (like doubling bacteria every hour).",
            "real_life_example": "Saving ₹10 on Monday, ₹20 on Tuesday, ₹30 on Wednesday is an A.P. with common difference d = 10!",
            "key_takeaways": [
                "Euclid's Lemma: a = bq + r with 0 ≤ r < b.",
                "A.P. adds a constant difference d each step.",
                "G.P. multiplies by a constant ratio r each step.",
            ],
        },
        "stage2_symbols": [
            {"symbol": "a", "name": "First Term", "read_as": "a", "meaning": "The very first number in a sequence."},
            {"symbol": "d", "name": "Common Difference", "read_as": "d", "meaning": "The fixed number added each time in an A.P. (t₂ - t₁)."},
            {"symbol": "t_n", "name": "nth Term", "read_as": "t n", "meaning": "The value at position n in the sequence."},
            {"symbol": "S_n", "name": "Sum of n Terms", "read_as": "S n", "meaning": "Total when you add the first n terms together."},
        ],
        "stage3_formula_mastery": {
            "formula_title": "nth Term of an Arithmetic Progression (A.P.)",
            "formula": "t_n = a + (n - 1)d",
            "variables": [
                {"var": "a", "meaning": "First term of the A.P."},
                {"var": "n", "meaning": "Position number of the term you want"},
                {"var": "d", "meaning": "Common difference between consecutive terms"},
            ],
            "check_question": "In an A.P. with first term a = 5 and common difference d = 3, what is the 4th term (n = 4)?",
            "check_options": ["14", "17", "12", "11"],
            "check_correct": 0,
        },
        "stage4_warmup": {
            "mcq": {
                "question": "What is the common difference d of the A.P. 7, 11, 15, 19, ...?",
                "options": ["3", "4", "5", "7"],
                "correct": 1,
                "hint": "Subtract the 1st term from the 2nd term: 11 - 7.",
            },
            "match": {
                "pairs": [
                    {"left": "t_n = a + (n - 1)d", "right": "nth term of A.P."},
                    {"left": "t_n = a · r^(n - 1)", "right": "nth term of G.P."},
                    {"left": "a = bq + r", "right": "Euclid's Division Lemma"},
                ]
            },
            "nat": {
                "question": "Find the 6th term of the A.P. 2, 5, 8, 11, ...",
                "answer": "17",
                "unit": "",
                "hint": "Use a = 2, d = 3, n = 6 in t_n = a + (n - 1)d.",
            },
        },
        "stage5_examples": [
            {
                "title": "Solved Example: Finding the 10th Term",
                "problem": "Find the 10th term of the A.P. 3, 8, 13, 18, ...",
                "steps": [
                    "Step 1: Identify a = 3 and d = 8 - 3 = 5.",
                    "Step 2: Use t_n = a + (n - 1)d with n = 10.",
                    "Step 3: t_10 = 3 + (10 - 1) × 5 = 3 + 45 = 48.",
                ],
                "final_answer": "48",
            }
        ],
        "stage6_exercises": [
            {
                "problem": "In a G.P., the first term is 2 and the common ratio is 3. Find the 4th term.",
                "hint": "Use t_n = a · r^(n - 1) with a = 2, r = 3, n = 4.",
                "options": ["18", "24", "54", "162"],
                "correct": 2,
                "solution": "t_4 = 2 × 3^(4 - 1) = 2 × 27 = 54.",
            }
        ],
        "stage7_sum_drill": {
            "title": "Spot the Mistake in A.P.!",
            "problem": "A student tried to find the 5th term of 10, 7, 4, 1, ... Spot the mistake!",
            "steps": [
                {"step": "Step 1: First term a = 10", "is_mistake": False},
                {"step": "Step 2: Common difference d = 10 - 7 = 3", "is_mistake": True},
                {"step": "Step 3: t_5 = 10 + 4(3) = 22", "is_mistake": False},
            ],
            "explanation": "Common difference is always (2nd term - 1st term), so d = 7 - 10 = -3 (the sequence is decreasing!).",
            "correct_step": "Step 2 should be: d = 7 - 10 = -3, so t_5 = 10 + 4(-3) = -2.",
        },
    },
    3: {
        "stage1_concept": {
            "title": "Algebra & Quadratic Equations",
            "simple_english": "Algebra uses letters like x and y as mystery boxes for unknown numbers. A quadratic equation has x² as its highest power and usually gives two answers (called roots) where a curved U-shaped graph crosses the x-axis!",
            "real_life_example": "Throwing a ball in the air follows a curved path (parabola) described by a quadratic equation!",
            "key_takeaways": [
                "Standard quadratic form: ax² + bx + c = 0 (a ≠ 0).",
                "The discriminant Δ = b² - 4ac tells us how many real roots exist.",
                "Sum of roots = -b/a and Product of roots = c/a.",
            ],
        },
        "stage2_symbols": [
            {"symbol": "α, β", "name": "Roots", "read_as": "alpha and beta", "meaning": "The two solutions of a quadratic equation."},
            {"symbol": "Δ", "name": "Discriminant", "read_as": "Delta", "meaning": "b² - 4ac, which decides the nature of roots."},
            {"symbol": "±", "name": "Plus or Minus", "read_as": "plus or minus", "meaning": "Two cases: one with + and one with -."},
        ],
        "stage3_formula_mastery": {
            "formula_title": "The Quadratic Formula",
            "formula": "x = (-b ± √(b² - 4ac)) / (2a)",
            "variables": [
                {"var": "a", "meaning": "Coefficient of x²"},
                {"var": "b", "meaning": "Coefficient of x"},
                {"var": "c", "meaning": "Constant term"},
            ],
            "check_question": "In 2x² - 5x + 3 = 0, what is the value of b?",
            "check_options": ["2", "5", "-5", "3"],
            "check_correct": 2,
        },
        "stage4_warmup": {
            "mcq": {
                "question": "If Δ = b² - 4ac = 0, the roots of the quadratic equation are:",
                "options": ["Real and unequal", "Real and equal", "Not real", "Zero"],
                "correct": 1,
                "hint": "When √Δ = 0, +0 and -0 give the exact same value!",
            },
            "match": {
                "pairs": [
                    {"left": "α + β", "right": "-b / a"},
                    {"left": "α · β", "right": "c / a"},
                    {"left": "Δ = b² - 4ac", "right": "Discriminant"},
                ]
            },
            "nat": {
                "question": "Find the sum of roots (α + β) of x² - 7x + 12 = 0.",
                "answer": "7",
                "unit": "",
                "hint": "Use -b/a where a = 1 and b = -7.",
            },
        },
        "stage5_examples": [
            {
                "title": "Solved Example: Factoring x² - 5x + 6 = 0",
                "problem": "Solve x² - 5x + 6 = 0.",
                "steps": [
                    "Step 1: Find two numbers that multiply to 6 and add to -5: (-2) and (-3).",
                    "Step 2: Rewrite as (x - 2)(x - 3) = 0.",
                    "Step 3: Set each factor to 0: x = 2 or x = 3.",
                ],
                "final_answer": "2, 3",
            }
        ],
        "stage6_exercises": [
            {
                "problem": "Find the product of the roots of 2x² + 5x - 8 = 0.",
                "hint": "Product of roots = c / a.",
                "options": ["4", "-4", "-2.5", "2.5"],
                "correct": 1,
                "solution": "Product = c/a = -8 / 2 = -4.",
            }
        ],
        "stage7_sum_drill": {
            "title": "Spot the Sign Mistake!",
            "problem": "A student found the sum of roots of x² + 6x + 5 = 0. Spot the mistake!",
            "steps": [
                {"step": "Step 1: Identify a = 1, b = 6, c = 5", "is_mistake": False},
                {"step": "Step 2: Sum of roots = b / a = 6 / 1 = 6", "is_mistake": True},
                {"step": "Step 3: Answer is 6", "is_mistake": False},
            ],
            "explanation": "The formula for sum of roots has a MINUS sign: α + β = -b / a!",
            "correct_step": "Step 2 should be: Sum of roots = -b / a = -6 / 1 = -6.",
        },
    },
    4: {
        "stage1_concept": {
            "title": "Geometry: Similar Triangles & Tangents",
            "simple_english": "Two triangles are 'similar' if they have the exact same shape (same angles), even if one is zoomed-in bigger than the other! A tangent is a straight line that gently touches a circle at just ONE single point without cutting inside.",
            "real_life_example": "A small photo and its zoomed-in poster are similar shapes; a bicycle wheel touching the flat road touches at one tangent point!",
            "key_takeaways": [
                "Similar triangles have equal angles and proportional sides.",
                "Pythagoras Theorem applies to right-angled triangles: AC² = AB² + BC².",
                "A tangent to a circle is always 90° to the radius at the point of contact.",
            ],
        },
        "stage2_symbols": [
            {"symbol": "∼", "name": "Similar To", "read_as": "is similar to", "meaning": "Same shape and angles, proportional sides."},
            {"symbol": "⊥", "name": "Perpendicular", "read_as": "is perpendicular to", "meaning": "Meets at a 90° right angle."},
            {"symbol": "∠", "name": "Angle", "read_as": "angle", "meaning": "The corner formed where two lines meet."},
        ],
        "stage3_formula_mastery": {
            "formula_title": "Pythagoras Theorem",
            "formula": "c² = a² + b²",
            "variables": [
                {"var": "c", "meaning": "Hypotenuse (longest side opposite the 90° angle)"},
                {"var": "a, b", "meaning": "The two shorter legs forming the 90° angle"},
            ],
            "check_question": "In a right triangle with legs 3 cm and 4 cm, what is the hypotenuse c?",
            "check_options": ["5 cm", "7 cm", "12 cm", "25 cm"],
            "check_correct": 0,
        },
        "stage4_warmup": {
            "mcq": {
                "question": "What angle does a tangent make with the radius at the point of contact?",
                "options": ["45°", "60°", "90°", "180°"],
                "correct": 2,
                "hint": "The tangent and radius are perpendicular!",
            },
            "match": {
                "pairs": [
                    {"left": "Thales Theorem", "right": "AD / DB = AE / EC"},
                    {"left": "Pythagoras Theorem", "right": "AC² = AB² + BC²"},
                    {"left": "Tangent to Circle", "right": "Touches at 1 point"},
                ]
            },
            "nat": {
                "question": "A right triangle has legs 6 cm and 8 cm. Find the hypotenuse length (in cm).",
                "answer": "10",
                "unit": "cm",
                "hint": "√(6² + 8²) = √(36 + 64).",
            },
        },
        "stage5_examples": [
            {
                "title": "Solved Example: Thales Theorem",
                "problem": "In ΔABC, DE ∥ BC. If AD = 2, DB = 4, AE = 3, find EC.",
                "steps": [
                    "Step 1: By Thales Theorem, AD / DB = AE / EC.",
                    "Step 2: 2 / 4 = 3 / EC.",
                    "Step 3: 1 / 2 = 3 / EC ⇒ EC = 6.",
                ],
                "final_answer": "6",
            }
        ],
        "stage6_exercises": [
            {
                "problem": "Two tangents PA and PB are drawn from an external point P to a circle. If PA = 9 cm, what is PB?",
                "hint": "Tangents from the same external point are always equal in length.",
                "options": ["4.5 cm", "9 cm", "18 cm", "3 cm"],
                "correct": 1,
                "solution": "Length of tangents from an external point are equal: PB = PA = 9 cm.",
            }
        ],
        "stage7_sum_drill": {
            "title": "Spot the Pythagoras Mistake!",
            "problem": "A student tried to find the missing leg b when hypotenuse c = 13 and leg a = 5. Spot the mistake!",
            "steps": [
                {"step": "Step 1: Formula is c² = a² + b²", "is_mistake": False},
                {"step": "Step 2: b² = 13² + 5² = 169 + 25 = 194", "is_mistake": True},
                {"step": "Step 3: b = √194", "is_mistake": False},
            ],
            "explanation": "Since c is the hypotenuse, you must SUBTRACT a² from c²: b² = 13² - 5² = 169 - 25 = 144, so b = 12!",
            "correct_step": "Step 2 should be: b² = 13² - 5² = 144 ⇒ b = 12.",
        },
    },
    5: {
        "stage1_concept": {
            "title": "Coordinate Geometry",
            "simple_english": "Coordinate geometry lets us put geometry onto a graph grid (x, y) like a treasure map! Slope tells us how steep a hill or line is—whether it climbs up, slides down, or stays flat.",
            "real_life_example": "GPS maps use (latitude, longitude) coordinates to pinpoint your exact location!",
            "key_takeaways": [
                "Slope m = (y₂ - y₁) / (x₂ - x₁) measures steepness.",
                "Parallel lines have equal slopes (m₁ = m₂).",
                "Perpendicular lines satisfy m₁ × m₂ = -1.",
            ],
        },
        "stage2_symbols": [
            {"symbol": "(x, y)", "name": "Ordered Pair", "read_as": "x comma y", "meaning": "Horizontal step x, vertical step y from the origin (0,0)."},
            {"symbol": "m", "name": "Slope", "read_as": "m", "meaning": "Rise over run: how steep a straight line is."},
            {"symbol": "c", "name": "y-intercept", "read_as": "c", "meaning": "Where the line crosses the vertical y-axis."},
        ],
        "stage3_formula_mastery": {
            "formula_title": "Slope of a Line Through Two Points",
            "formula": "m = (y₂ - y₁) / (x₂ - x₁)",
            "variables": [
                {"var": "(x₁, y₁)", "meaning": "Coordinates of the first point"},
                {"var": "(x₂, y₂)", "meaning": "Coordinates of the second point"},
                {"var": "m", "meaning": "Slope (steepness) of the line"},
            ],
            "check_question": "Find the slope of the line joining (1, 2) and (3, 8).",
            "check_options": ["2", "3", "6", "1/3"],
            "check_correct": 1,
        },
        "stage4_warmup": {
            "mcq": {
                "question": "If two lines are perpendicular and one has slope 2, what is the slope of the other?",
                "options": ["2", "-2", "1/2", "-1/2"],
                "correct": 3,
                "hint": "Use m₁ × m₂ = -1.",
            },
            "match": {
                "pairs": [
                    {"left": "y = mx + c", "right": "Slope-intercept form"},
                    {"left": "m₁ = m₂", "right": "Parallel lines"},
                    {"left": "m₁ · m₂ = -1", "right": "Perpendicular lines"},
                ]
            },
            "nat": {
                "question": "Find the slope of the line y = 4x - 7.",
                "answer": "4",
                "unit": "",
                "hint": "Compare with y = mx + c.",
            },
        },
        "stage5_examples": [
            {
                "title": "Solved Example: Slope Between Points",
                "problem": "Find the slope of the line joining (2, 5) and (6, 13).",
                "steps": [
                    "Step 1: (x₁, y₁) = (2, 5) and (x₂, y₂) = (6, 13).",
                    "Step 2: m = (13 - 5) / (6 - 2) = 8 / 4.",
                    "Step 3: m = 2.",
                ],
                "final_answer": "2",
            }
        ],
        "stage6_exercises": [
            {
                "problem": "What is the y-intercept of the line 2y = 6x + 10?",
                "hint": "Divide the whole equation by 2 first to get y = mx + c.",
                "options": ["10", "5", "3", "2"],
                "correct": 1,
                "solution": "Dividing by 2 gives y = 3x + 5, so c = 5.",
            }
        ],
        "stage7_sum_drill": {
            "title": "Spot the Slope Mistake!",
            "problem": "A student calculated the slope between (1, 4) and (3, 10). Spot the mistake!",
            "steps": [
                {"step": "Step 1: x₁ = 1, y₁ = 4, x₂ = 3, y₂ = 10", "is_mistake": False},
                {"step": "Step 2: m = (x₂ - x₁) / (y₂ - y₁) = (3 - 1) / (10 - 4)", "is_mistake": True},
                {"step": "Step 3: m = 2 / 6 = 1/3", "is_mistake": False},
            ],
            "explanation": "Slope is RISE over RUN: (y₂ - y₁) goes on TOP, and (x₂ - x₁) goes on the BOTTOM!",
            "correct_step": "Step 2 should be: m = (10 - 4) / (3 - 1) = 6 / 2 = 3.",
        },
    },
    6: {
        "stage1_concept": {
            "title": "Trigonometry",
            "simple_english": "Trigonometry studies the relationship between the angles and sides of a right-angled triangle! It lets you measure super tall things—like a tree, building, or mountain—without ever climbing them, just by knowing an angle and a distance on the ground.",
            "real_life_example": "Looking up at the top of a lighthouse from the beach forms an angle of elevation!",
            "key_takeaways": [
                "sin θ = Opposite / Hypotenuse, cos θ = Adjacent / Hypotenuse.",
                "tan θ = sin θ / cos θ = Opposite / Adjacent.",
                "Fundamental identity: sin²θ + cos²θ = 1.",
            ],
        },
        "stage2_symbols": [
            {"symbol": "θ", "name": "Theta", "read_as": "theta", "meaning": "An unknown angle inside a right triangle."},
            {"symbol": "sin θ", "name": "Sine", "read_as": "sine theta", "meaning": "Ratio of Opposite side to Hypotenuse."},
            {"symbol": "cos θ", "name": "Cosine", "read_as": "cos theta", "meaning": "Ratio of Adjacent side to Hypotenuse."},
            {"symbol": "tan θ", "name": "Tangent", "read_as": "tan theta", "meaning": "Ratio of Opposite side to Adjacent side."},
        ],
        "stage3_formula_mastery": {
            "formula_title": "Fundamental Trigonometric Identity",
            "formula": "sin²θ + cos²θ = 1",
            "variables": [
                {"var": "θ", "meaning": "Any acute angle in the right triangle"},
                {"var": "sin²θ", "meaning": "(sin θ)² — square of sine of angle θ"},
                {"var": "cos²θ", "meaning": "(cos θ)² — square of cosine of angle θ"},
            ],
            "check_question": "What is the value of 1 - cos²θ?",
            "check_options": ["cos²θ", "sin²θ", "tan²θ", "1"],
            "check_correct": 1,
        },
        "stage4_warmup": {
            "mcq": {
                "question": "If tan θ = 1 (for an acute angle θ), what is θ?",
                "options": ["30°", "45°", "60°", "90°"],
                "correct": 1,
                "hint": "At 45°, Opposite and Adjacent sides are equal!",
            },
            "match": {
                "pairs": [
                    {"left": "1 + tan²θ", "right": "sec²θ"},
                    {"left": "1 + cot²θ", "right": "cosec²θ"},
                    {"left": "sin²θ + cos²θ", "right": "1"},
                ]
            },
            "nat": {
                "question": "Evaluate 5 sin²30° + 5 cos²30°.",
                "answer": "5",
                "unit": "",
                "hint": "Factor out 5: 5(sin²30° + cos²30°).",
            },
        },
        "stage5_examples": [
            {
                "title": "Solved Example: Height of a Tower",
                "problem": "From a point 20 m away from a tower, the angle of elevation of the top is 45°. Find the height of the tower.",
                "steps": [
                    "Step 1: tan 45° = Height / Distance = h / 20.",
                    "Step 2: Since tan 45° = 1, we get 1 = h / 20.",
                    "Step 3: h = 20 m.",
                ],
                "final_answer": "20 m",
            }
        ],
        "stage6_exercises": [
            {
                "problem": "What is the value of sec²θ - tan²θ?",
                "hint": "Rearrange 1 + tan²θ = sec²θ.",
                "options": ["0", "1", "-1", "2"],
                "correct": 1,
                "solution": "1 + tan²θ = sec²θ ⇒ sec²θ - tan²θ = 1.",
            }
        ],
        "stage7_sum_drill": {
            "title": "Spot the Identity Mistake!",
            "problem": "A student simplified sin²θ + 1 / sec²θ. Spot the mistake!",
            "steps": [
                {"step": "Step 1: 1 / sec²θ = cos²θ", "is_mistake": False},
                {"step": "Step 2: sin²θ + cos²θ = 0", "is_mistake": True},
                {"step": "Step 3: Final answer = 0", "is_mistake": False},
            ],
            "explanation": "sin²θ + cos²θ is ALWAYS equal to 1, not 0!",
            "correct_step": "Step 2 should be: sin²θ + cos²θ = 1.",
        },
    },
    7: {
        "stage1_concept": {
            "title": "Mensuration: 3D Shapes",
            "simple_english": "Mensuration is all about measuring 3D objects around us—like ice-cream cones, water bottles (cylinders), and footballs (spheres)! Surface area tells us how much wrapping paper we need to cover the outside, while volume tells us how much water fits inside.",
            "real_life_example": "Painting the outside of a cylindrical water tank uses Surface Area; filling it with water uses Volume!",
            "key_takeaways": [
                "Surface area is measured in square units (cm²).",
                "Volume is measured in cubic units (cm³).",
                "Cone volume is exactly 1/3 of a cylinder with the same r and h.",
            ],
        },
        "stage2_symbols": [
            {"symbol": "r", "name": "Radius", "read_as": "r", "meaning": "Distance from the centre of a circle/base to its edge."},
            {"symbol": "h", "name": "Height", "read_as": "h", "meaning": "Vertical height of the cylinder or cone."},
            {"symbol": "l", "name": "Slant Height", "read_as": "l", "meaning": "Slanted side of a cone: l = √(r² + h²)."},
            {"symbol": "π", "name": "Pi", "read_as": "pi", "meaning": "Circle constant ≈ 22/7 or 3.14."},
        ],
        "stage3_formula_mastery": {
            "formula_title": "Volume of a Right Circular Cone",
            "formula": "V = (1/3)πr²h",
            "variables": [
                {"var": "r", "meaning": "Radius of the circular base"},
                {"var": "h", "meaning": "Perpendicular height of the cone"},
                {"var": "V", "meaning": "Volume (capacity) inside the cone"},
            ],
            "check_question": "If a cylinder has volume 90 cm³, what is the volume of a cone with the same radius and height?",
            "check_options": ["90 cm³", "45 cm³", "30 cm³", "270 cm³"],
            "check_correct": 2,
        },
        "stage4_warmup": {
            "mcq": {
                "question": "What is the slant height l of a cone with radius r = 3 cm and height h = 4 cm?",
                "options": ["5 cm", "7 cm", "12 cm", "25 cm"],
                "correct": 0,
                "hint": "Use l = √(r² + h²).",
            },
            "match": {
                "pairs": [
                    {"left": "Volume of Cylinder", "right": "πr²h"},
                    {"left": "Volume of Cone", "right": "(1/3)πr²h"},
                    {"left": "Volume of Sphere", "right": "(4/3)πr³"},
                ]
            },
            "nat": {
                "question": "A cone has radius 6 cm and height 8 cm. Find its slant height l (in cm).",
                "answer": "10",
                "unit": "cm",
                "hint": "l = √(6² + 8²).",
            },
        },
        "stage5_examples": [
            {
                "title": "Solved Example: CSA of a Cone",
                "problem": "Find the curved surface area of a cone with r = 7 cm and slant height l = 10 cm (use π = 22/7).",
                "steps": [
                    "Step 1: Formula for CSA of cone = πrl.",
                    "Step 2: CSA = (22/7) × 7 × 10.",
                    "Step 3: 7 cancels 7 ⇒ CSA = 22 × 10 = 220 cm².",
                ],
                "final_answer": "220 cm²",
            }
        ],
        "stage6_exercises": [
            {
                "problem": "Find the volume of a cylinder with radius 7 cm and height 10 cm (π = 22/7).",
                "hint": "Use V = πr²h.",
                "options": ["154 cm³", "1540 cm³", "440 cm³", "770 cm³"],
                "correct": 1,
                "solution": "V = (22/7) × 7 × 7 × 10 = 22 × 70 = 1540 cm³.",
            }
        ],
        "stage7_sum_drill": {
            "title": "Spot the Cone Formula Mistake!",
            "problem": "A student calculated the volume of a cone with r = 3, h = 7 (leave answer in terms of π). Spot the mistake!",
            "steps": [
                {"step": "Step 1: Formula used: V = πr²h", "is_mistake": True},
                {"step": "Step 2: V = π × 3² × 7", "is_mistake": False},
                {"step": "Step 3: V = 63π", "is_mistake": False},
            ],
            "explanation": "πr²h is the volume of a CYLINDER! A cone needs the (1/3) factor: V = (1/3)πr²h = 21π.",
            "correct_step": "Step 1 should be: V = (1/3)πr²h ⇒ V = (1/3) × π × 9 × 7 = 21π.",
        },
    },
    8: {
        "stage1_concept": {
            "title": "Statistics and Probability",
            "simple_english": "Statistics helps us understand big lists of numbers—like finding the average marks or how spread out the scores are. Probability tells us how likely something is to happen, from 0 (impossible) to 1 (certain)!",
            "real_life_example": "Flipping a fair coin gives a 1/2 (50%) chance of Heads; weather forecasts use probability for rain!",
            "key_takeaways": [
                "Probability P(A) is always between 0 and 1.",
                "P(A) + P(not A) = 1.",
                "Range = Largest value (L) - Smallest value (S).",
            ],
        },
        "stage2_symbols": [
            {"symbol": "S", "name": "Sample Space", "read_as": "S", "meaning": "Set of all possible outcomes of an experiment."},
            {"symbol": "P(A)", "name": "Probability of A", "read_as": "P of A", "meaning": "Chance that event A happens: n(A) / n(S)."},
            {"symbol": "σ", "name": "Standard Deviation", "read_as": "sigma", "meaning": "Measures how spread out data values are from the mean."},
        ],
        "stage3_formula_mastery": {
            "formula_title": "Probability of an Event",
            "formula": "P(A) = n(A) / n(S)",
            "variables": [
                {"var": "n(A)", "meaning": "Number of favourable outcomes for event A"},
                {"var": "n(S)", "meaning": "Total number of possible outcomes in sample space S"},
                {"var": "P(A)", "meaning": "Probability of event A occurring"},
            ],
            "check_question": "A bag has 3 red balls and 5 blue balls. What is the probability of picking a red ball?",
            "check_options": ["3/5", "5/8", "3/8", "1/3"],
            "check_correct": 2,
        },
        "stage4_warmup": {
            "mcq": {
                "question": "Which of the following CANNOT be the probability of an event?",
                "options": ["0", "0.75", "1", "1.2"],
                "correct": 3,
                "hint": "Probability can never be greater than 1 (100%)!",
            },
            "match": {
                "pairs": [
                    {"left": "Impossible event", "right": "Probability = 0"},
                    {"left": "Sure event", "right": "Probability = 1"},
                    {"left": "Range", "right": "L - S"},
                ]
            },
            "nat": {
                "question": "If the probability of winning a game is 0.35, what is the probability of NOT winning?",
                "answer": "0.65",
                "unit": "",
                "hint": "Use P(not A) = 1 - P(A).",
            },
        },
        "stage5_examples": [
            {
                "title": "Solved Example: Rolling a Die",
                "problem": "Find the probability of getting an even number when rolling a fair 6-sided die.",
                "steps": [
                    "Step 1: Sample space S = {1, 2, 3, 4, 5, 6} ⇒ n(S) = 6.",
                    "Step 2: Even numbers A = {2, 4, 6} ⇒ n(A) = 3.",
                    "Step 3: P(A) = n(A) / n(S) = 3 / 6 = 1/2.",
                ],
                "final_answer": "1/2",
            }
        ],
        "stage6_exercises": [
            {
                "problem": "Find the range of the data: 12, 5, 29, 8, 17.",
                "hint": "Range = Largest value - Smallest value.",
                "options": ["17", "21", "24", "5"],
                "correct": 2,
                "solution": "Largest = 29, Smallest = 5 ⇒ Range = 29 - 5 = 24.",
            }
        ],
        "stage7_sum_drill": {
            "title": "Spot the Probability Mistake!",
            "problem": "A student found the probability of getting a head when tossing two coins. Spot the mistake!",
            "steps": [
                {"step": "Step 1: Outcomes S = {HH, HT, TH, TT} ⇒ n(S) = 4", "is_mistake": False},
                {"step": "Step 2: At least one head = {HH, HT, TH} ⇒ n(A) = 3", "is_mistake": False},
                {"step": "Step 3: P(A) = 4 / 3", "is_mistake": True},
            ],
            "explanation": "Probability is always n(A) / n(S) = 3 / 4, never greater than 1!",
            "correct_step": "Step 3 should be: P(A) = 3 / 4.",
        },
    },
}


def _attach_sum_warmups(stages: dict) -> dict:
    """Ensure every Example Sum and Exercise Sum has all 8 per-problem learning topics."""
    base_concept = stages.get("stage1_concept", {})
    base_symbols = stages.get("stage2_symbols", [])
    base_formula = stages.get("stage3_formula_mastery", {})
    base_warmup = stages.get("stage4_warmup", {})
    base_drill = stages.get("stage7_sum_drill", {})

    examples = stages.get("stage5_examples", [])
    exercises = stages.get("stage6_exercises", [])

    for idx, ex in enumerate(examples):
        if "sum_title" not in ex:
            ex["sum_title"] = f"Example {idx + 1}: {ex.get('title', 'Solved Example')}"
        ex.setdefault("concept", base_concept)
        ex.setdefault("symbols", base_symbols)
        ex.setdefault("formula_mastery", base_formula)
        ex.setdefault("warmup", base_warmup)
        ex.setdefault("sum_drill", base_drill)
        ex.setdefault(
            "reflection",
            {
                "prompt": f"What was the key step in {ex['sum_title']}?",
                "key_lesson": ex.get("final_answer", "Review the step-by-step method above."),
            },
        )

    for idx, ex in enumerate(exercises):
        if "sum_title" not in ex:
            ex["sum_title"] = f"Exercise {idx + 1}"
        ex.setdefault("concept", base_concept)
        ex.setdefault("symbols", base_symbols)
        ex.setdefault("formula_mastery", base_formula)
        ex.setdefault("warmup", base_warmup)
        ex.setdefault("sum_drill", base_drill)
        ex.setdefault(
            "reflection",
            {
                "prompt": f"How did you solve {ex['sum_title']}?",
                "key_lesson": ex.get("solution") or ex.get("hint") or "Practice makes permanent!",
            },
        )

    stages["stage5_examples"] = examples
    stages["stage6_exercises"] = exercises
    return stages


def seed_journeys(db: Session) -> int:
    """Idempotently seed 8-stage learning journeys for all 8 chapters."""
    created_or_updated = 0
    chapters = db.query(Chapter).all()
    for ch in chapters:
        raw_stages = JOURNEY_DATA.get(ch.number)
        if not raw_stages:
            continue
        stages = _attach_sum_warmups(dict(raw_stages))
        existing = db.query(ChapterJourney).filter(ChapterJourney.chapter_id == ch.id).first()
        if not existing:
            db.add(ChapterJourney(chapter_id=ch.id, stages_json=stages))
            created_or_updated += 1
        elif existing.stages_json != stages:
            existing.stages_json = stages
            created_or_updated += 1
    db.commit()
    return created_or_updated
