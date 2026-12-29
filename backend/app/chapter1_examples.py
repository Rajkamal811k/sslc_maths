"""All 24 Textbook Examples (Example 1.1 – Example 1.24) for Chapter 1: Relations and Functions,
each enriched with all 8 learning topics:
  1. concept
  2. symbols
  3. formula_mastery
  4. warmup (MCQ, Match, NAT)
  5. steps / final_answer (Examples)
  6. exercise (related practice)
  7. sum_drill (spot the mistake)
  8. reflection
"""

CHAPTER_1_EXAMPLES = [
    {
        "sum_title": "Example 1.1: Cartesian Product A × B & B × A",
        "title": "Cartesian Product A × B & B × A",
        "problem": "If A = {1, 3, 5} and B = {2, 3} then (i) find A × B and B × A. (ii) Is A × B = B × A? If not why? (iii) Show that n(A × B) = n(B × A) = n(A) × n(B).",
        "steps": [
            "Given: A = {1, 3, 5} and B = {2, 3}.",
            "(i) A × B = {1, 3, 5} × {2, 3} = {(1,2), (1,3), (3,2), (3,3), (5,2), (5,3)} ... (1)",
            "B × A = {2, 3} × {1, 3, 5} = {(2,1), (2,3), (2,5), (3,1), (3,3), (3,5)} ... (2)",
            "(ii) From (1) and (2), A × B ≠ B × A because ordered pairs are different: (1, 2) ≠ (2, 1) and (1, 3) ≠ (3, 1).",
            "(iii) n(A) = 3 and n(B) = 2. From (1) and (2), n(A × B) = 6 and n(B × A) = 6.",
            "Also n(A) × n(B) = 3 × 2 = 6 and n(B) × n(A) = 2 × 3 = 6. Thus n(A × B) = n(B × A) = n(A) × n(B) = 6.",
        ],
        "final_answer": "A × B ≠ B × A, and n(A × B) = n(B × A) = n(A) × n(B) = 6.",
        "concept": {
            "title": "What is Cartesian Product?",
            "simple_english": "A × B pairs every element of set A (first) with every element of set B (second). Order matters: (1, 2) is NOT the same as (2, 1)!",
            "real_life_example": "Picking 1 shirt from 3 shirts and 1 pant from 2 pants gives 3 × 2 = 6 outfit pairs.",
            "key_takeaways": [
                "Order matters in ordered pairs: (a, b) ≠ (b, a) when a ≠ b.",
                "Usually A × B ≠ B × A, though their counts are equal.",
            ],
        },
        "symbols": [
            {"symbol": "A × B", "name": "Cartesian Product", "read_as": "A cross B", "meaning": "Set of all ordered pairs (a, b) with a ∈ A, b ∈ B."},
            {"symbol": "≠", "name": "Not Equal", "read_as": "is not equal to", "meaning": "Two sets or pairs do not have the same elements in the same order."},
            {"symbol": "n(A)", "name": "Cardinality", "read_as": "n of A", "meaning": "Number of elements in set A."},
        ],
        "formula_mastery": {
            "formula_title": "Size of Cartesian Product",
            "formula": "n(A × B) = n(B × A) = n(A) × n(B)",
            "variables": [
                {"var": "n(A)", "meaning": "Count of elements in set A"},
                {"var": "n(B)", "meaning": "Count of elements in set B"},
            ],
            "check_question": "If n(A) = 3 and n(B) = 2, what is n(B × A)?",
            "check_options": ["5", "6", "9", "1"],
            "check_correct": 1,
        },
        "warmup": {
            "mcq": {
                "question": "If A = {1, 3, 5} and B = {2, 3}, which pair belongs to A × B?",
                "options": ["(2, 1)", "(5, 3)", "(3, 5)", "(2, 5)"],
                "correct": 1,
                "hint": "In A × B, the first number must come from A = {1, 3, 5} and the second from B = {2, 3}.",
            },
            "match": {
                "pairs": [
                    {"left": "n(A)", "right": "3"},
                    {"left": "n(B)", "right": "2"},
                    {"left": "n(A × B)", "right": "6"},
                ]
            },
            "nat": {
                "question": "If n(A) = 3 and n(B) = 2, find n(A × B).",
                "answer": "6",
                "unit": "pairs",
                "hint": "Multiply 3 × 2.",
            },
        },
        "exercise": {
            "problem": "If A = {2, 4} and B = {1, 3, 5}, find n(A × B).",
            "hint": "Multiply n(A) by n(B).",
            "options": ["5", "6", "8", "9"],
            "correct": 1,
            "solution": "n(A) = 2, n(B) = 3 ⇒ n(A × B) = 2 × 3 = 6.",
        },
        "sum_drill": {
            "title": "Spot the Mistake in A × B!",
            "problem": "For A = {1, 3} and B = {2, 4}, a student checked A × B = B × A.",
            "steps": [
                {"step": "Step 1: A × B = {(1,2), (1,4), (3,2), (3,4)}", "is_mistake": False},
                {"step": "Step 2: B × A = {(2,1), (2,3), (4,1), (4,3)}", "is_mistake": False},
                {"step": "Step 3: Since both have 4 pairs, A × B = B × A", "is_mistake": True},
            ],
            "explanation": "Having the same number of pairs does not make the sets equal; (1, 2) ≠ (2, 1).",
            "correct_step": "Step 3 should be: A × B ≠ B × A because (1, 2) ≠ (2, 1).",
        },
        "reflection": {
            "prompt": "Why is A × B ≠ B × A even though n(A × B) = n(B × A)?",
            "key_lesson": "Cartesian product cares about order: (a, b) ≠ (b, a).",
        },
    },
    {
        "sum_title": "Example 1.2: Finding Sets A and B from A × B",
        "title": "Finding Sets A and B from A × B",
        "problem": "If A × B = {(3, 2), (3, 4), (5, 2), (5, 4)} then find A and B.",
        "steps": [
            "Given: A × B = {(3, 2), (3, 4), (5, 2), (5, 4)}.",
            "A = {set of all first coordinates of elements of A × B} ⇒ A = {3, 5}.",
            "B = {set of all second coordinates of elements of A × B} ⇒ B = {2, 4}.",
            "Thus A = {3, 5} and B = {2, 4}.",
        ],
        "final_answer": "A = {3, 5} and B = {2, 4}",
        "concept": {
            "title": "Working Backwards from A × B",
            "simple_english": "Every pair (a, b) in A × B has its first number from A and second number from B. Collect unique first numbers for A, and unique second numbers for B!",
            "real_life_example": "If you see outfit tags (Red, Jeans), (Red, Shorts), (Blue, Jeans), (Blue, Shorts), your shirts are {Red, Blue} and pants are {Jeans, Shorts}.",
            "key_takeaways": [
                "A = set of all first coordinates (no duplicates).",
                "B = set of all second coordinates (no duplicates).",
            ],
        },
        "symbols": [
            {"symbol": "(a, b)", "name": "Ordered Pair", "read_as": "ordered pair a comma b", "meaning": "a is first coordinate (from A), b is second coordinate (from B)."},
            {"symbol": "∴", "name": "Therefore", "read_as": "therefore", "meaning": "Shows the conclusion from the previous step."},
        ],
        "formula_mastery": {
            "formula_title": "Extracting A and B",
            "formula": "A = {first coordinates}, B = {second coordinates}",
            "variables": [
                {"var": "First coordinate", "meaning": "Belongs to set A"},
                {"var": "Second coordinate", "meaning": "Belongs to set B"},
            ],
            "check_question": "If A × B = {(1, 7), (1, 8)}, what is set A?",
            "check_options": ["{1, 7}", "{1}", "{7, 8}", "{1, 8}"],
            "check_correct": 1,
        },
        "warmup": {
            "mcq": {
                "question": "In A × B = {(3, 2), (3, 4), (5, 2), (5, 4)}, which set is B?",
                "options": ["{3, 5}", "{2, 4}", "{2, 3, 4, 5}", "{3, 4}"],
                "correct": 1,
                "hint": "Look at all the second numbers in each pair.",
            },
            "match": {
                "pairs": [
                    {"left": "First coordinates", "right": "Set A"},
                    {"left": "Second coordinates", "right": "Set B"},
                    {"left": "Duplicate elements in a set", "right": "Written only once"},
                ]
            },
            "nat": {
                "question": "How many elements are in set A if A × B = {(3,2), (3,4), (5,2), (5,4)}?",
                "answer": "2",
                "unit": "elements",
                "hint": "Count the distinct first numbers: 3 and 5.",
            },
        },
        "exercise": {
            "problem": "If B × A = {(-2, 3), (-2, 4), (0, 3), (0, 4), (3, 3), (3, 4)}, find A.",
            "hint": "In B × A, A is the set of second coordinates!",
            "options": ["{-2, 0, 3}", "{3, 4}", "{-2, 3, 4}", "{0, 3, 4}"],
            "correct": 1,
            "solution": "Second coordinates are 3 and 4, so A = {3, 4}.",
        },
        "sum_drill": {
            "title": "Spot the Mistake in Extracting Sets!",
            "problem": "A student tried to find A from A × B = {(3, 2), (3, 4), (5, 2), (5, 4)}.",
            "steps": [
                {"step": "Step 1: First coordinates are 3, 3, 5, 5.", "is_mistake": False},
                {"step": "Step 2: A = {3, 3, 5, 5}", "is_mistake": True},
                {"step": "Step 3: B = {2, 4}", "is_mistake": False},
            ],
            "explanation": "A set never repeats elements! Write each distinct element only once.",
            "correct_step": "Step 2 should be: A = {3, 5}.",
        },
        "reflection": {
            "prompt": "What should you watch out for when the question gives B × A instead of A × B?",
            "key_lesson": "First coordinates always belong to the first set in the product, and second coordinates to the second set.",
        },
    },
    {
        "sum_title": "Example 1.3: Distributive Property of Cartesian Product",
        "title": "Distributive Property of Cartesian Product",
        "problem": "Let A = {x ∈ ℕ | 1 < x < 4}, B = {x ∈ 𝕎 | 0 ≤ x < 2} and C = {x ∈ ℕ | x < 3}. Verify (i) A × (B ∪ C) = (A × B) ∪ (A × C) and (ii) A × (B ∩ C) = (A × B) ∩ (A × C).",
        "steps": [
            "Write sets in roster form: A = {2, 3}, B = {0, 1}, C = {1, 2}.",
            "(i) B ∪ C = {0, 1} ∪ {1, 2} = {0, 1, 2}.",
            "LHS: A × (B ∪ C) = {2, 3} × {0, 1, 2} = {(2,0), (2,1), (2,2), (3,0), (3,1), (3,2)} ... (1)",
            "A × B = {(2,0), (2,1), (3,0), (3,1)} and A × C = {(2,1), (2,2), (3,1), (3,2)}.",
            "RHS: (A × B) ∪ (A × C) = {(2,0), (2,1), (2,2), (3,0), (3,1), (3,2)} ... (2). From (1) and (2), LHS = RHS.",
            "(ii) B ∩ C = {0, 1} ∩ {1, 2} = {1}. LHS: A × (B ∩ C) = {2, 3} × {1} = {(2,1), (3,1)} ... (3)",
            "RHS: (A × B) ∩ (A × C) = {(2,1), (3,1)} ... (4). From (3) and (4), LHS = RHS is verified.",
        ],
        "final_answer": "Both distributive laws are verified: LHS = RHS.",
        "concept": {
            "title": "Set-Builder to Roster + Distributive Law",
            "simple_english": "First convert set-builder rules (ℕ starts at 1, 𝕎 starts at 0) into plain lists. Then compute inside brackets first (∪ = combine all, ∩ = common only) and compare LHS with RHS.",
            "real_life_example": "ℕ = {1, 2, 3, ...} (counting numbers) while 𝕎 = {0, 1, 2, ...} (whole numbers include 0).",
            "key_takeaways": [
                "Always check ℕ (starts at 1) vs 𝕎 (starts at 0) and < vs ≤.",
                "A × (B ∪ C) = (A × B) ∪ (A × C).",
                "A × (B ∩ C) = (A × B) ∩ (A × C).",
            ],
        },
        "symbols": [
            {"symbol": "ℕ", "name": "Natural Numbers", "read_as": "N", "meaning": "{1, 2, 3, 4, ...}"},
            {"symbol": "𝕎", "name": "Whole Numbers", "read_as": "W", "meaning": "{0, 1, 2, 3, ...}"},
            {"symbol": "∪", "name": "Union", "read_as": "union", "meaning": "All elements in either set."},
            {"symbol": "∩", "name": "Intersection", "read_as": "intersection", "meaning": "Only elements common to both sets."},
        ],
        "formula_mastery": {
            "formula_title": "Distributive Laws",
            "formula": "A × (B ∪ C) = (A × B) ∪ (A × C)",
            "variables": [
                {"var": "B ∪ C", "meaning": "Union of B and C"},
                {"var": "B ∩ C", "meaning": "Intersection of B and C"},
            ],
            "check_question": "What is B = {x ∈ 𝕎 | 0 ≤ x < 2} in roster form?",
            "check_options": ["{1}", "{0, 1}", "{0, 1, 2}", "{1, 2}"],
            "check_correct": 1,
        },
        "warmup": {
            "mcq": {
                "question": "If A = {x ∈ ℕ | 1 < x < 4}, what is A?",
                "options": ["{1, 2, 3, 4}", "{2, 3}", "{1, 2, 3}", "{2, 3, 4}"],
                "correct": 1,
                "hint": "Strict inequality 1 < x < 4 excludes 1 and 4.",
            },
            "match": {
                "pairs": [
                    {"left": "A = {x ∈ ℕ | 1 < x < 4}", "right": "{2, 3}"},
                    {"left": "B = {x ∈ 𝕎 | 0 ≤ x < 2}", "right": "{0, 1}"},
                    {"left": "C = {x ∈ ℕ | x < 3}", "right": "{1, 2}"},
                ]
            },
            "nat": {
                "question": "How many elements are in B ∪ C when B = {0, 1} and C = {1, 2}?",
                "answer": "3",
                "unit": "elements",
                "hint": "B ∪ C = {0, 1, 2}.",
            },
        },
        "exercise": {
            "problem": "If B = {0, 1} and C = {1, 2}, find B ∩ C.",
            "hint": "Pick only the number present in BOTH B and C.",
            "options": ["{0}", "{1}", "{0, 1, 2}", "{2}"],
            "correct": 1,
            "solution": "1 is the only common element, so B ∩ C = {1}.",
        },
        "sum_drill": {
            "title": "Spot the Mistake in Roster Conversion!",
            "problem": "A student wrote sets for A = {x ∈ ℕ | 1 < x < 4} and B = {x ∈ 𝕎 | 0 ≤ x < 2}.",
            "steps": [
                {"step": "Step 1: A = {2, 3}", "is_mistake": False},
                {"step": "Step 2: B = {1}", "is_mistake": True},
                {"step": "Step 3: C = {1, 2}", "is_mistake": False},
            ],
            "explanation": "B uses Whole numbers 𝕎 and 0 ≤ x < 2, so 0 MUST be included!",
            "correct_step": "Step 2 should be: B = {0, 1}.",
        },
        "reflection": {
            "prompt": "Why did we convert A, B, C to roster form before computing Cartesian products?",
            "key_lesson": "Listing exact elements prevents missing 0 in 𝕎 or boundary values in ≤ vs <.",
        },
    },
    {
        "sum_title": "Example 1.4: Checking if a Set is a Relation from A to B",
        "title": "Checking Relations from A to B",
        "problem": "Let A = {3, 4, 7, 8} and B = {1, 7, 10}. Which of the following are relations from A to B? (i) R₁ = {(3,7), (4,7), (7,10), (8,1)} (ii) R₂ = {(3,1), (4,12)} (iii) R₃ = {(3,7), (4,10), (7,7), (7,8), (8,11), (8,7), (8,10)}.",
        "steps": [
            "List A × B = {(3,1), (3,7), (3,10), (4,1), (4,7), (4,10), (7,1), (7,7), (7,10), (8,1), (8,7), (8,10)}.",
            "(i) Every pair in R₁ is in A × B (R₁ ⊆ A × B). So R₁ IS a relation from A to B.",
            "(ii) In R₂, (4, 12) ∉ A × B because 12 ∉ B. So R₂ is NOT a relation from A to B.",
            "(iii) In R₃, (7, 8) ∉ A × B and (8, 11) ∉ A × B (8, 11 ∉ B). So R₃ is NOT a relation from A to B.",
        ],
        "final_answer": "Only R₁ is a relation from A to B; R₂ and R₃ are not.",
        "concept": {
            "title": "When is R a Relation from A to B?",
            "simple_english": "A relation R from A to B is simply ANY subset of A × B. That means for every pair (x, y) in R, x must be in A and y must be in B!",
            "real_life_example": "If A is your school subjects and B is grades {A, B, C}, a pair (Math, Z) is invalid because Z is not in B.",
            "key_takeaways": [
                "R is a relation from A to B ⇔ R ⊆ A × B.",
                "Even ONE invalid pair makes the whole set NOT a relation from A to B.",
            ],
        },
        "symbols": [
            {"symbol": "⊆", "name": "Subset", "read_as": "is a subset of", "meaning": "Every element of the left set is inside the right set."},
            {"symbol": "∉", "name": "Not an Element", "read_as": "does not belong to", "meaning": "The item is not inside the set."},
        ],
        "formula_mastery": {
            "formula_title": "Relation Condition",
            "formula": "R is a relation from A to B ⇔ R ⊆ A × B",
            "variables": [
                {"var": "R", "meaning": "Set of ordered pairs"},
                {"var": "A × B", "meaning": "All valid pairs from A to B"},
            ],
            "check_question": "Why is R₂ = {(3, 1), (4, 12)} NOT a relation from A = {3,4,7,8} to B = {1,7,10}?",
            "check_options": ["3 is not in A", "12 is not in B", "It has only 2 pairs", "4 is not in B"],
            "check_correct": 1,
        },
        "warmup": {
            "mcq": {
                "question": "If A = {3, 4, 7, 8} and B = {1, 7, 10}, which pair is valid in A × B?",
                "options": ["(4, 12)", "(7, 8)", "(8, 1)", "(8, 11)"],
                "correct": 2,
                "hint": "Check that the first number is in A and the second number is in B.",
            },
            "match": {
                "pairs": [
                    {"left": "R₁ ⊆ A × B", "right": "Relation from A to B"},
                    {"left": "(4, 12) ∈ R₂", "right": "12 ∉ B (Not a relation)"},
                    {"left": "(7, 8) ∈ R₃", "right": "8 ∉ B (Not a relation)"},
                ]
            },
            "nat": {
                "question": "How many pairs are in A × B when A = {3,4,7,8} and B = {1,7,10}?",
                "answer": "12",
                "unit": "pairs",
                "hint": "4 × 3 = ?",
            },
        },
        "exercise": {
            "problem": "Let A = {1, 2} and B = {5, 6}. Which is a relation from A to B?",
            "hint": "Every first number must be in {1, 2} and second in {5, 6}.",
            "options": ["{(1, 5), (2, 7)}", "{(1, 6), (2, 5)}", "{(5, 1)}", "{(1, 2)}"],
            "correct": 1,
            "solution": "Both (1, 6) and (2, 5) have first element in A and second in B.",
        },
        "sum_drill": {
            "title": "Spot the Mistake in Checking R₃!",
            "problem": "A student checked R₃ = {(3,7), (4,10), (7,7), (7,8)} for A={3,4,7,8}, B={1,7,10}.",
            "steps": [
                {"step": "Step 1: (3,7) and (4,10) are in A × B.", "is_mistake": False},
                {"step": "Step 2: (7,8) is in A × B because both 7 and 8 are in A.", "is_mistake": True},
                {"step": "Step 3: Check every second coordinate against B.", "is_mistake": False},
            ],
            "explanation": "In (7, 8), the second coordinate 8 must be in B = {1, 7, 10}, not A!",
            "correct_step": "Step 2 should be: (7, 8) ∉ A × B because 8 ∉ B.",
        },
        "reflection": {
            "prompt": "What is the quickest way to test if R is a relation from A to B?",
            "key_lesson": "Check every first coordinate is in A and every second coordinate is in B.",
        },
    },
    {
        "sum_title": "Example 1.5: Set-Builder, Roster, Domain & Range from Arrow Diagram",
        "title": "Forms of a Relation (Arrow Diagram)",
        "problem": "The arrow diagram shows a relationship between P = {5, 6, 7, 8} and Q = {3, 4, 5} with arrows 5→3, 6→4, 7→5. Write R in (i) Set builder form (ii) Roster form (iii) Find domain and range of R.",
        "steps": [
            "Observe the arrows: 5 → 3 (5 - 2 = 3), 6 → 4 (6 - 2 = 4), 7 → 5 (7 - 2 = 5). 8 has no arrow.",
            "(i) Set builder form: R = {(x, y) | y = x - 2, x ∈ P, y ∈ Q}.",
            "(ii) Roster form: R = {(5, 3), (6, 4), (7, 5)}.",
            "(iii) Domain of R = {5, 6, 7} (elements of P that have arrows) and Range of R = {3, 4, 5}.",
        ],
        "final_answer": "R = {(x,y)|y=x-2, x∈P, y∈Q}; Roster = {(5,3),(6,4),(7,5)}; Domain = {5,6,7}, Range = {3,4,5}.",
        "concept": {
            "title": "Reading Arrow Diagrams",
            "simple_english": "An arrow x → y gives the ordered pair (x, y). Domain is the set of inputs with outgoing arrows; Range is the set of outputs that receive arrows.",
            "real_life_example": "Notice 8 ∈ P has no arrow, so 8 is NOT in the domain of relation R!",
            "key_takeaways": [
                "Set-builder form writes the rule connecting x and y.",
                "Domain of a relation R only includes elements of P that are actually paired.",
            ],
        },
        "symbols": [
            {"symbol": "|", "name": "Such That", "read_as": "such that", "meaning": "Separates the variable from its rule in set-builder form."},
            {"symbol": "∈", "name": "Belongs To", "read_as": "belongs to", "meaning": "Element is a member of the set."},
        ],
        "formula_mastery": {
            "formula_title": "Relation Rule",
            "formula": "y = x - 2, x ∈ P, y ∈ Q",
            "variables": [
                {"var": "x", "meaning": "Input from P"},
                {"var": "y", "meaning": "Output in Q"},
            ],
            "check_question": "In this arrow diagram, why is 8 NOT in the domain of R?",
            "check_options": ["8 is too big", "8 - 2 = 6 is not in Q = {3, 4, 5}", "8 is odd", "Q has 4 elements"],
            "check_correct": 1,
        },
        "warmup": {
            "mcq": {
                "question": "Which rule matches (5, 3), (6, 4), (7, 5)?",
                "options": ["y = x + 2", "y = x - 2", "y = 2x", "y = x - 1"],
                "correct": 1,
                "hint": "Check 5 - 2 = 3, 6 - 2 = 4, 7 - 2 = 5.",
            },
            "match": {
                "pairs": [
                    {"left": "Roster form", "right": "{(5,3), (6,4), (7,5)}"},
                    {"left": "Domain of R", "right": "{5, 6, 7}"},
                    {"left": "Range of R", "right": "{3, 4, 5}"},
                ]
            },
            "nat": {
                "question": "How many ordered pairs are in R?",
                "answer": "3",
                "unit": "pairs",
                "hint": "Count the arrows: 5→3, 6→4, 7→5.",
            },
        },
        "exercise": {
            "problem": "If R = {(5, 3), (6, 4), (7, 5)}, what is the domain of R?",
            "hint": "Collect all first numbers.",
            "options": ["{3, 4, 5}", "{5, 6, 7}", "{5, 6, 7, 8}", "{3, 4, 5, 6}"],
            "correct": 1,
            "solution": "First coordinates of R are 5, 6, 7 ⇒ Domain = {5, 6, 7}.",
        },
        "sum_drill": {
            "title": "Spot the Mistake in Domain!",
            "problem": "A student wrote Domain and Range for R = {(5,3), (6,4), (7,5)} from P={5,6,7,8} to Q={3,4,5}.",
            "steps": [
                {"step": "Step 1: Roster form R = {(5,3), (6,4), (7,5)}", "is_mistake": False},
                {"step": "Step 2: Domain of R = {5, 6, 7, 8}", "is_mistake": True},
                {"step": "Step 3: Range of R = {3, 4, 5}", "is_mistake": False},
            ],
            "explanation": "8 is in P, but 8 is not paired in R! Domain of R is only {5, 6, 7}.",
            "correct_step": "Step 2 should be: Domain of R = {5, 6, 7}.",
        },
        "reflection": {
            "prompt": "What is the difference between Roster form and Set-builder form?",
            "key_lesson": "Roster lists every pair explicitly; Set-builder states the pattern/rule.",
        },
    },
    {
        "sum_title": "Example 1.6: Showing R is a Function & Finding Domain, Co-domain, Range",
        "title": "Function Check, Domain, Co-domain & Range",
        "problem": "Let X = {1, 2, 3, 4} and Y = {2, 4, 6, 8, 10} and R = {(1, 2), (2, 4), (3, 6), (4, 8)}. Show that R is a function and find its domain, co-domain and range.",
        "steps": [
            "Check each element x ∈ X: 1 → 2, 2 → 4, 3 → 6, 4 → 8.",
            "Every element in X has a unique (exactly one) image in Y. Therefore, R is a function.",
            "Domain = X = {1, 2, 3, 4}.",
            "Co-domain = Y = {2, 4, 6, 8, 10}.",
            "Range = {2, 4, 6, 8} (note that 10 ∈ Y is not an image).",
        ],
        "final_answer": "R is a function; Domain = {1,2,3,4}, Co-domain = {2,4,6,8,10}, Range = {2,4,6,8}.",
        "concept": {
            "title": "Domain vs Co-domain vs Range",
            "simple_english": "Every input in X must have exactly ONE arrow to Y to be a function. Domain is all of X, Co-domain is all of Y, and Range is only the elements in Y that actually got hit!",
            "real_life_example": "Range is always a subset of Co-domain (here {2,4,6,8} ⊂ {2,4,6,8,10}).",
            "key_takeaways": [
                "Function = every x ∈ X has a unique y ∈ Y.",
                "Range ⊆ Co-domain.",
            ],
        },
        "symbols": [
            {"symbol": "f: X → Y", "name": "Function Mapping", "read_as": "f maps X to Y", "meaning": "Function with domain X and co-domain Y."},
        ],
        "formula_mastery": {
            "formula_title": "Function Rule Here",
            "formula": "f(x) = 2x, x ∈ {1, 2, 3, 4}",
            "variables": [
                {"var": "X", "meaning": "Domain {1, 2, 3, 4}"},
                {"var": "Y", "meaning": "Co-domain {2, 4, 6, 8, 10}"},
            ],
            "check_question": "Which element in Y is NOT in the range of R?",
            "check_options": ["2", "6", "8", "10"],
            "check_correct": 3,
        },
        "warmup": {
            "mcq": {
                "question": "For R = {(1,2), (2,4), (3,6), (4,8)}, what is the range?",
                "options": ["{1, 2, 3, 4}", "{2, 4, 6, 8, 10}", "{2, 4, 6, 8}", "{10}"],
                "correct": 2,
                "hint": "Range is only the actual outputs produced.",
            },
            "match": {
                "pairs": [
                    {"left": "Domain", "right": "{1, 2, 3, 4}"},
                    {"left": "Co-domain", "right": "{2, 4, 6, 8, 10}"},
                    {"left": "Range", "right": "{2, 4, 6, 8}"},
                ]
            },
            "nat": {
                "question": "How many elements are in the range of R?",
                "answer": "4",
                "unit": "elements",
                "hint": "Count {2, 4, 6, 8}.",
            },
        },
        "exercise": {
            "problem": "If f = {(1, 3), (2, 6), (3, 9)} from X = {1,2,3} to Y = {3,6,9,12}, what is the co-domain?",
            "hint": "Co-domain is the entire target set Y.",
            "options": ["{1, 2, 3}", "{3, 6, 9}", "{3, 6, 9, 12}", "{12}"],
            "correct": 2,
            "solution": "Co-domain is Y = {3, 6, 9, 12}.",
        },
        "sum_drill": {
            "title": "Spot the Mistake in Co-domain vs Range!",
            "problem": "A student listed Domain, Co-domain, and Range for R = {(1,2),(2,4),(3,6),(4,8)}.",
            "steps": [
                {"step": "Step 1: Domain = {1, 2, 3, 4}", "is_mistake": False},
                {"step": "Step 2: Co-domain = {2, 4, 6, 8}", "is_mistake": True},
                {"step": "Step 3: Range = {2, 4, 6, 8}", "is_mistake": False},
            ],
            "explanation": "Co-domain is the entire set Y = {2, 4, 6, 8, 10}, including 10!",
            "correct_step": "Step 2 should be: Co-domain = {2, 4, 6, 8, 10}.",
        },
        "reflection": {
            "prompt": "Can Range be smaller than Co-domain?",
            "key_lesson": "Yes! Range is only the outputs actually hit, while Co-domain is the full target set Y.",
        },
    },
    {
        "sum_title": "Example 1.7: Evaluating f(x) = x² - 2 and Checking Function",
        "title": "Listing Elements of f(x) = x² - 2",
        "problem": "A relation f: X → Y is defined by f(x) = x² - 2 where X = {-2, -1, 0, 3} and Y = ℝ. (i) List the elements of f (ii) Is f a function?",
        "steps": [
            "Given: f(x) = x² - 2, X = {-2, -1, 0, 3}.",
            "f(-2) = (-2)² - 2 = 4 - 2 = 2.",
            "f(-1) = (-1)² - 2 = 1 - 2 = -1.",
            "f(0) = 0² - 2 = -2.",
            "f(3) = 3² - 2 = 9 - 2 = 7.",
            "(i) f = {(-2, 2), (-1, -1), (0, -2), (3, 7)}.",
            "(ii) Each element in domain X has a unique image in Y. Therefore, f is a function.",
        ],
        "final_answer": "f = {(-2, 2), (-1, -1), (0, -2), (3, 7)}; Yes, f is a function.",
        "concept": {
            "title": "Squaring Negative Numbers Carefully",
            "simple_english": "Plug each x from X into f(x) = x² - 2. Remember (-2)² = +4, NOT -4!",
            "real_life_example": "A calculator squares the minus sign too when you put parentheses: (-2)² = 4.",
            "key_takeaways": [
                "(-a)² = +a² (always positive).",
                "Each x gives one unique output, so f is a function.",
            ],
        },
        "symbols": [
            {"symbol": "ℝ", "name": "Real Numbers", "read_as": "R", "meaning": "All rational and irrational numbers on the number line."},
            {"symbol": "f(x)", "name": "Value of f at x", "read_as": "f of x", "meaning": "The output produced by function f for input x."},
        ],
        "formula_mastery": {
            "formula_title": "Given Function Rule",
            "formula": "f(x) = x² - 2",
            "variables": [
                {"var": "x", "meaning": "Input from {-2, -1, 0, 3}"},
                {"var": "f(x)", "meaning": "Output in ℝ"},
            ],
            "check_question": "What is f(-2) when f(x) = x² - 2?",
            "check_options": ["-6", "2", "-2", "6"],
            "check_correct": 1,
        },
        "warmup": {
            "mcq": {
                "question": "If f(x) = x² - 2, what is f(3)?",
                "options": ["4", "7", "11", "1"],
                "correct": 1,
                "hint": "3² - 2 = 9 - 2.",
            },
            "match": {
                "pairs": [
                    {"left": "f(-2)", "right": "2"},
                    {"left": "f(-1)", "right": "-1"},
                    {"left": "f(0)", "right": "-2"},
                ]
            },
            "nat": {
                "question": "Find f(3) for f(x) = x² - 2.",
                "answer": "7",
                "unit": "",
                "hint": "9 - 2 = ?",
            },
        },
        "exercise": {
            "problem": "If f(x) = x² - 2, find f(-3).",
            "hint": "(-3)² = 9, then subtract 2.",
            "options": ["-11", "7", "-7", "11"],
            "correct": 1,
            "solution": "f(-3) = (-3)² - 2 = 9 - 2 = 7.",
        },
        "sum_drill": {
            "title": "Spot the Mistake with Negative Squares!",
            "problem": "A student evaluated f(-2) for f(x) = x² - 2.",
            "steps": [
                {"step": "Step 1: f(-2) = (-2)² - 2", "is_mistake": False},
                {"step": "Step 2: (-2)² = -4, so -4 - 2 = -6", "is_mistake": True},
                {"step": "Step 3: f(0) = 0² - 2 = -2", "is_mistake": False},
            ],
            "explanation": "(-2) × (-2) = +4, not -4! So f(-2) = 4 - 2 = 2.",
            "correct_step": "Step 2 should be: (-2)² = 4, so 4 - 2 = 2.",
        },
        "reflection": {
            "prompt": "Why can two different inputs like -2 and +2 both be allowed in a function?",
            "key_lesson": "Each input just needs ONE output; different inputs are allowed to share or have their own outputs.",
        },
    },
    {
        "sum_title": "Example 1.8: Identifying Which Relations Are Functions",
        "title": "Testing Relations for Functions",
        "problem": "If X = {-5, 1, 3, 4} and Y = {a, b, c}, which of the following are functions from X to Y? (i) R₁ = {(-5,a), (1,a), (3,b)} (ii) R₂ = {(-5,b), (1,b), (3,a), (4,c)} (iii) R₃ = {(-5,a), (1,a), (3,b), (4,c), (1,b)}.",
        "steps": [
            "(i) R₁ = {(-5,a), (1,a), (3,b)}: Element 4 ∈ X has NO image in Y. So R₁ is NOT a function.",
            "(ii) R₂ = {(-5,b), (1,b), (3,a), (4,c)}: Every element of X (-5, 1, 3, 4) has a unique image in Y. So R₂ IS a function.",
            "(iii) R₃ = {(-5,a), (1,a), (3,b), (4,c), (1,b)}: Element 1 ∈ X has TWO images (a and b). So R₃ is NOT a function.",
        ],
        "final_answer": "Only R₂ is a function; R₁ and R₃ are not functions.",
        "concept": {
            "title": "Two Golden Rules of a Function",
            "simple_english": "Rule 1: NO element of X can be left out. Rule 2: NO element of X can have two different outputs!",
            "real_life_example": "Think of students (X) and their birthday month (Y): every student has a month, and nobody has two birthday months!",
            "key_takeaways": [
                "Missing input in X ⇒ NOT a function.",
                "One input with two outputs ⇒ NOT a function.",
            ],
        },
        "symbols": [
            {"symbol": "R₁, R₂, R₃", "name": "Relations", "read_as": "R one, R two, R three", "meaning": "Three candidate relations from X to Y."},
        ],
        "formula_mastery": {
            "formula_title": "Function Checklist",
            "formula": "Every x ∈ X has EXACTLY 1 image in Y",
            "variables": [
                {"var": "At least 1", "meaning": "No element of X left unmapped"},
                {"var": "At most 1", "meaning": "No element of X mapped twice"},
            ],
            "check_question": "Why is R₁ = {(-5,a), (1,a), (3,b)} NOT a function from X = {-5,1,3,4}?",
            "check_options": ["-5 and 1 both go to a", "4 ∈ X has no image", "c is unused", "a is used twice"],
            "check_correct": 1,
        },
        "warmup": {
            "mcq": {
                "question": "Why is R₃ = {(-5,a), (1,a), (3,b), (4,c), (1,b)} NOT a function?",
                "options": ["4 goes to c", "1 has two images: a and b", "Y has 3 elements", "X has 4 elements"],
                "correct": 1,
                "hint": "Look at the pairs starting with 1.",
            },
            "match": {
                "pairs": [
                    {"left": "R₁", "right": "Not a function (4 has no image)"},
                    {"left": "R₂", "right": "Function (every x has 1 image)"},
                    {"left": "R₃", "right": "Not a function (1 has 2 images)"},
                ]
            },
            "nat": {
                "question": "How many elements of X = {-5, 1, 3, 4} must have an image for R to be a function?",
                "answer": "4",
                "unit": "elements",
                "hint": "All 4 elements of X must be mapped.",
            },
        },
        "exercise": {
            "problem": "For X = {1, 2, 3} and Y = {p, q}, which IS a function?",
            "hint": "1, 2, and 3 must each appear as first coordinate exactly once.",
            "options": ["{(1,p), (2,q)}", "{(1,p), (2,p), (3,p)}", "{(1,p), (1,q), (2,p), (3,q)}", "{(1,p), (3,q)}"],
            "correct": 1,
            "solution": "In {(1,p), (2,p), (3,p)}, every element 1, 2, 3 has exactly one image.",
        },
        "sum_drill": {
            "title": "Spot the Mistake in Function Testing!",
            "problem": "A student tested R₂ = {(-5,b), (1,b), (3,a), (4,c)}.",
            "steps": [
                {"step": "Step 1: Domain elements -5, 1, 3, 4 all have images.", "is_mistake": False},
                {"step": "Step 2: Since -5 and 1 both map to b, R₂ is NOT a function.", "is_mistake": True},
                {"step": "Step 3: Check each x has only one y.", "is_mistake": False},
            ],
            "explanation": "Two different inputs (-5 and 1) CAN share the same output b! Only one input having two outputs is forbidden.",
            "correct_step": "Step 2 should be: R₂ IS a function because -5 has 1 image (b) and 1 has 1 image (b).",
        },
        "reflection": {
            "prompt": "Can two inputs share the same output in a function?",
            "key_lesson": "Yes (many-to-one is a valid function), but one input can never have two outputs.",
        },
    },
    {
        "sum_title": "Example 1.9: Evaluating f(1), f(x + 1) and f(x) + f(1)",
        "title": "Function Substitution f(x) = 2x - x²",
        "problem": "Given f(x) = 2x - x², find (i) f(1) (ii) f(x + 1) (iii) f(x) + f(1).",
        "steps": [
            "(i) Put x = 1: f(1) = 2(1) - (1)² = 2 - 1 = 1.",
            "(ii) Replace x with (x + 1): f(x + 1) = 2(x + 1) - (x + 1)².",
            "= 2x + 2 - (x² + 2x + 1) = 2x + 2 - x² - 2x - 1 = 1 - x².",
            "(iii) f(x) + f(1) = (2x - x²) + 1 = -x² + 2x + 1.",
            "Note: f(x + 1) ≠ f(x) + f(1).",
        ],
        "final_answer": "(i) 1, (ii) 1 - x², (iii) -x² + 2x + 1",
        "concept": {
            "title": "Substituting Expressions into f(x)",
            "simple_english": "To find f(x + 1), replace EVERY x in f(x) with (x + 1) inside parentheses. Remember f(a + b) is usually NOT equal to f(a) + f(b)!",
            "real_life_example": "Always use brackets when subtracting (x + 1)² so you don't forget to flip all signs!",
            "key_takeaways": [
                "(x + 1)² = x² + 2x + 1.",
                "In general, f(a + b) ≠ f(a) + f(b).",
            ],
        },
        "symbols": [
            {"symbol": "f(x + 1)", "name": "Shifted Input", "read_as": "f of x plus 1", "meaning": "Substitute (x + 1) wherever x appears in f(x)."},
        ],
        "formula_mastery": {
            "formula_title": "Square of a Binomial",
            "formula": "(x + 1)² = x² + 2x + 1",
            "variables": [
                {"var": "f(1)", "meaning": "Value at x = 1"},
                {"var": "f(x + 1)", "meaning": "Value at x + 1"},
            ],
            "check_question": "What is f(1) for f(x) = 2x - x²?",
            "check_options": ["0", "1", "2", "-1"],
            "check_correct": 1,
        },
        "warmup": {
            "mcq": {
                "question": "When expanding -(x + 1)², what do you get?",
                "options": ["-x² + 2x + 1", "-x² - 2x - 1", "-x² - 1", "x² - 2x - 1"],
                "correct": 1,
                "hint": "Distribute the minus sign to all three terms of x² + 2x + 1.",
            },
            "match": {
                "pairs": [
                    {"left": "f(1)", "right": "1"},
                    {"left": "f(x + 1)", "right": "1 - x²"},
                    {"left": "f(x) + f(1)", "right": "-x² + 2x + 1"},
                ]
            },
            "nat": {
                "question": "Find f(1) if f(x) = 2x - x².",
                "answer": "1",
                "unit": "",
                "hint": "2(1) - 1² = ?",
            },
        },
        "exercise": {
            "problem": "If f(x) = 2x - x², find f(2).",
            "hint": "Substitute x = 2.",
            "options": ["0", "2", "4", "-2"],
            "correct": 0,
            "solution": "f(2) = 2(2) - 2² = 4 - 4 = 0.",
        },
        "sum_drill": {
            "title": "Spot the Mistake in f(x + 1)!",
            "problem": "A student computed f(x + 1) for f(x) = 2x - x².",
            "steps": [
                {"step": "Step 1: f(x + 1) = 2(x + 1) - (x + 1)²", "is_mistake": False},
                {"step": "Step 2: = 2x + 2 - x² + 2x + 1", "is_mistake": True},
                {"step": "Step 3: Simplify carefully.", "is_mistake": False},
            ],
            "explanation": "The minus sign before (x + 1)² must apply to every term: -(x² + 2x + 1) = -x² - 2x - 1.",
            "correct_step": "Step 2 should be: 2x + 2 - x² - 2x - 1 = 1 - x².",
        },
        "reflection": {
            "prompt": "Is f(x + 1) equal to f(x) + f(1)?",
            "key_lesson": "No! Here 1 - x² ≠ -x² + 2x + 1.",
        },
    },
    {
        "sum_title": "Example 1.10: Vertical Line Test on Graphs",
        "title": "Vertical Line Test",
        "problem": "Using vertical line test, determine which of the given curves (Fig. 1.18(a)–(d)) represent a function.",
        "steps": [
            "Rule: A curve represents a function if EVERY vertical line intersects the curve at AT MOST ONE point.",
            "Fig. 1.18(a) and Fig. 1.18(c): A vertical line meets each curve at two points P and Q ⇒ NOT a function.",
            "Fig. 1.18(b) and Fig. 1.18(d): Every vertical line meets each curve at most once ⇒ IS a function.",
        ],
        "final_answer": "Fig. 1.18(b) and Fig. 1.18(d) represent functions; (a) and (c) do not.",
        "concept": {
            "title": "Visualizing Functions with Vertical Lines",
            "simple_english": "Imagine sliding a vertical ruler left-to-right across a graph. If the ruler EVER hits the curve at 2 or more points at the same time, one x has 2 outputs — so it's NOT a function!",
            "real_life_example": "A circle fails the vertical line test because a vertical line cuts it at top and bottom.",
            "key_takeaways": [
                "Vertical line hits 1 point (or 0) ⇒ Function.",
                "Vertical line hits 2+ points ⇒ NOT a function.",
            ],
        },
        "symbols": [
            {"symbol": "P, Q", "name": "Intersection Points", "read_as": "points P and Q", "meaning": "Two points where a vertical line cuts the curve."},
        ],
        "formula_mastery": {
            "formula_title": "Vertical Line Test",
            "formula": "Every vertical line cuts curve at ≤ 1 point ⇒ Function",
            "variables": [
                {"var": "Vertical line", "meaning": "Represents a single x-value"},
                {"var": "Hits ≥ 2 points", "meaning": "Same x has 2+ y-values (not a function)"},
            ],
            "check_question": "If a vertical line cuts a graph at 2 points P and Q, the graph is:",
            "check_options": ["A one-one function", "Not a function", "A linear function", "An onto function"],
            "check_correct": 1,
        },
        "warmup": {
            "mcq": {
                "question": "What does the Vertical Line Test check?",
                "options": ["Whether a graph is a function", "Whether a function is one-one", "Whether a graph is linear", "Whether a function is onto"],
                "correct": 0,
                "hint": "Vertical = function check; Horizontal = one-one check.",
            },
            "match": {
                "pairs": [
                    {"left": "Vertical line cuts at 1 point", "right": "Is a function"},
                    {"left": "Vertical line cuts at 2 points", "right": "Not a function"},
                    {"left": "Horizontal line test", "right": "Checks one-one"},
                ]
            },
            "nat": {
                "question": "At most how many points can a vertical line intersect a function's graph?",
                "answer": "1",
                "unit": "point",
                "hint": "Each x can have at most one y.",
            },
        },
        "exercise": {
            "problem": "Does the graph of a full circle represent a function y = f(x)?",
            "hint": "Draw a vertical line through the center of the circle.",
            "options": ["Yes, always", "No, it cuts at 2 points", "Only if radius is 1", "Yes, if centered at origin"],
            "correct": 1,
            "solution": "A vertical line cuts a circle at 2 points, so it is not a function.",
        },
        "sum_drill": {
            "title": "Spot the Mistake in Line Tests!",
            "problem": "A student used the vertical line test on a curve.",
            "steps": [
                {"step": "Step 1: Drew a vertical line x = 1.", "is_mistake": False},
                {"step": "Step 2: It hit the curve at 2 points, so the student concluded it is one-one.", "is_mistake": True},
                {"step": "Step 3: Vertical line tests whether it is a function.", "is_mistake": False},
            ],
            "explanation": "If a vertical line hits 2 points, it is NOT even a function!",
            "correct_step": "Step 2 should be: Since it hits 2 points, the curve is NOT a function.",
        },
        "reflection": {
            "prompt": "Why does 2 vertical intersections break the definition of a function?",
            "key_lesson": "Because one x-coordinate would have two different y-coordinates.",
        },
    },
    {
        "sum_title": "Example 1.11: Four Representations of f(x) = 3x - 1",
        "title": "Representing f(x) = 3x - 1 in 4 Ways",
        "problem": "Let A = {1, 2, 3, 4} and B = {2, 5, 8, 11, 14}. Let f: A → B be given by f(x) = 3x - 1. Represent f by (i) arrow diagram (ii) table form (iii) set of ordered pairs (iv) graphical form.",
        "steps": [
            "Compute images: f(1) = 3(1) - 1 = 2; f(2) = 3(2) - 1 = 5; f(3) = 3(3) - 1 = 8; f(4) = 3(4) - 1 = 11.",
            "(i) Arrow diagram: Draw arrows 1→2, 2→5, 3→8, 4→11 (14 has no incoming arrow).",
            "(ii) Table form: x: 1, 2, 3, 4 | f(x): 2, 5, 8, 11.",
            "(iii) Set of ordered pairs: f = {(1, 2), (2, 5), (3, 8), (4, 11)}.",
            "(iv) Graphical form: Plot points (1, 2), (2, 5), (3, 8), (4, 11) in the XY-plane.",
        ],
        "final_answer": "f = {(1, 2), (2, 5), (3, 8), (4, 11)} shown in arrow, table, ordered pair, and graph forms.",
        "concept": {
            "title": "4 Ways to Show the Same Function",
            "simple_english": "Every function can be shown as arrows, a table, ordered pairs, or dots on a graph — all four carry the exact same pairs!",
            "real_life_example": "First calculate f(x) for every x in A, then write those pairs in the 4 formats.",
            "key_takeaways": [
                "Always evaluate f(x) for all x ∈ A first.",
                "All 4 representations show the same (x, f(x)) pairs.",
            ],
        },
        "symbols": [
            {"symbol": "(x, f(x))", "name": "Point on Graph", "read_as": "x comma f of x", "meaning": "Coordinates plotted on the XY-plane."},
        ],
        "formula_mastery": {
            "formula_title": "Linear Rule",
            "formula": "f(x) = 3x - 1",
            "variables": [
                {"var": "x", "meaning": "1, 2, 3, 4"},
                {"var": "f(x)", "meaning": "2, 5, 8, 11"},
            ],
            "check_question": "What is f(4) for f(x) = 3x - 1?",
            "check_options": ["10", "11", "12", "13"],
            "check_correct": 1,
        },
        "warmup": {
            "mcq": {
                "question": "Which ordered pair belongs to f(x) = 3x - 1?",
                "options": ["(2, 6)", "(3, 8)", "(4, 14)", "(1, 3)"],
                "correct": 1,
                "hint": "3(3) - 1 = 9 - 1 = 8.",
            },
            "match": {
                "pairs": [
                    {"left": "f(1)", "right": "2"},
                    {"left": "f(2)", "right": "5"},
                    {"left": "f(4)", "right": "11"},
                ]
            },
            "nat": {
                "question": "Find f(3) when f(x) = 3x - 1.",
                "answer": "8",
                "unit": "",
                "hint": "3(3) - 1 = ?",
            },
        },
        "exercise": {
            "problem": "For f(x) = 3x - 1 with A = {1,2,3,4} and B = {2,5,8,11,14}, which element of B is NOT in the range?",
            "hint": "Check which number in B is not 2, 5, 8, or 11.",
            "options": ["2", "8", "11", "14"],
            "correct": 3,
            "solution": "Range is {2, 5, 8, 11}, so 14 is not in the range.",
        },
        "sum_drill": {
            "title": "Spot the Mistake in Ordered Pairs!",
            "problem": "A student wrote ordered pairs for f(x) = 3x - 1, A = {1, 2, 3, 4}.",
            "steps": [
                {"step": "Step 1: f(1) = 2 ⇒ (1, 2)", "is_mistake": False},
                {"step": "Step 2: f(2) = 5 ⇒ (5, 2)", "is_mistake": True},
                {"step": "Step 3: f(3) = 8 ⇒ (3, 8), f(4) = 11 ⇒ (4, 11)", "is_mistake": False},
            ],
            "explanation": "Ordered pairs are always (x, f(x)), never (f(x), x)!",
            "correct_step": "Step 2 should be: (2, 5).",
        },
        "reflection": {
            "prompt": "Which of the 4 representations makes it easiest to see if 14 has a pre-image?",
            "key_lesson": "The arrow diagram immediately shows 14 has no incoming arrow.",
        },
    },
    {
        "sum_title": "Example 1.12: Horizontal Line Test (One-One Check)",
        "title": "Horizontal Line Test",
        "problem": "Using horizontal line test (Fig. 1.35(a)–(c)), determine which of the given functions are one-one.",
        "steps": [
            "Rule: A function is one-one if EVERY horizontal line intersects the curve at AT MOST ONE point.",
            "Fig. 1.35(a) and Fig. 1.35(c): Horizontal lines meet each curve at only one point P ⇒ one-one functions.",
            "Fig. 1.35(b): A horizontal line intersects the curve at two points P and Q ⇒ NOT a one-one function.",
        ],
        "final_answer": "Fig. 1.35(a) and (c) are one-one; Fig. 1.35(b) is not one-one.",
        "concept": {
            "title": "Checking One-One with a Horizontal Ruler",
            "simple_english": "If a horizontal line hits a graph twice, two different x-values share the same y-value — that makes it many-one, NOT one-one!",
            "real_life_example": "A U-shaped parabola (x²) fails the horizontal line test because both -2 and +2 give 4.",
            "key_takeaways": [
                "Horizontal line hits ≤ 1 point ⇒ One-one (injection).",
                "Horizontal line hits ≥ 2 points ⇒ Many-one (not one-one).",
            ],
        },
        "symbols": [
            {"symbol": "1–1", "name": "One-One Function", "read_as": "one to one", "meaning": "Distinct inputs have distinct outputs."},
        ],
        "formula_mastery": {
            "formula_title": "Horizontal Line Test",
            "formula": "Every horizontal line cuts curve at ≤ 1 point ⇒ One-One",
            "variables": [
                {"var": "Horizontal line", "meaning": "Represents a single y-value"},
                {"var": "Hits ≥ 2 points", "meaning": "Two x-values share the same y"},
            ],
            "check_question": "If a horizontal line hits a function's graph at 2 points, the function is:",
            "check_options": ["One-one", "Many-one", "Bijective", "Not a function"],
            "check_correct": 1,
        },
        "warmup": {
            "mcq": {
                "question": "Which test checks if a function is ONE-ONE?",
                "options": ["Vertical line test", "Horizontal line test", "Diagonal test", "Circle test"],
                "correct": 1,
                "hint": "Horizontal lines check whether two x's share one y.",
            },
            "match": {
                "pairs": [
                    {"left": "Vertical line test", "right": "Checks if graph is a function"},
                    {"left": "Horizontal line test", "right": "Checks if function is one-one"},
                    {"left": "Hits 2 points horizontally", "right": "Many-one function"},
                ]
            },
            "nat": {
                "question": "At most how many times can a horizontal line cross a one-one function?",
                "answer": "1",
                "unit": "time",
                "hint": "One output can come from at most 1 input.",
            },
        },
        "exercise": {
            "problem": "Is f(x) = x² on ℝ a one-one function?",
            "hint": "Check f(-2) and f(2).",
            "options": ["Yes", "No, (-2)² = 2² = 4", "Only for negative x", "Yes, because it is a parabola"],
            "correct": 1,
            "solution": "f(-2) = 4 and f(2) = 4, so a horizontal line y = 4 cuts it twice ⇒ not one-one.",
        },
        "sum_drill": {
            "title": "Spot the Mistake in Horizontal vs Vertical Test!",
            "problem": "A student tested whether a graph is one-one.",
            "steps": [
                {"step": "Step 1: Checked a horizontal line y = 2.", "is_mistake": False},
                {"step": "Step 2: It hit the curve at 2 points, so the student said it is NOT a function.", "is_mistake": True},
                {"step": "Step 3: Actually it means two x-values share y = 2.", "is_mistake": False},
            ],
            "explanation": "Failing the horizontal line test means it is NOT one-one (it can still be a valid many-one function!).",
            "correct_step": "Step 2 should be: It is NOT a one-one function.",
        },
        "reflection": {
            "prompt": "How do you keep Vertical vs Horizontal line tests straight in your head?",
            "key_lesson": "Vertical = checks inputs (is it a Function?). Horizontal = checks outputs (is it One-One?).",
        },
    },
    {
        "sum_title": "Example 1.13: One-One but Not Onto Function",
        "title": "One-One but Not Onto",
        "problem": "Let A = {1, 2, 3}, B = {4, 5, 6, 7} and f = {(1, 4), (2, 5), (3, 6)} be a function from A to B. Show that f is one-one but not onto function.",
        "steps": [
            "Given A = {1, 2, 3}, B = {4, 5, 6, 7}, f = {(1, 4), (2, 5), (3, 6)}.",
            "Different elements of A (1, 2, 3) have different images in B (4, 5, 6). So f is one-one.",
            "Element 7 ∈ B (co-domain) has NO pre-image in A (Range = {4, 5, 6} ≠ B).",
            "Therefore, f is one-one but NOT an onto function (it is an into function).",
        ],
        "final_answer": "f is one-one (distinct images) but not onto (7 ∈ B has no pre-image).",
        "concept": {
            "title": "One-One vs Onto",
            "simple_english": "One-one means no two arrows land on the same target. Onto means EVERY target in B gets at least one arrow. Here 7 is left alone, so it's NOT onto!",
            "real_life_example": "3 guests sitting in 4 chairs: each guest gets their own chair (one-one), but 1 chair stays empty (not onto).",
            "key_takeaways": [
                "One-one: distinct inputs → distinct outputs.",
                "Onto: Range = Co-domain.",
            ],
        },
        "symbols": [
            {"symbol": "Range ≠ B", "name": "Not Onto", "read_as": "Range is not equal to B", "meaning": "At least one element of B has no pre-image."},
        ],
        "formula_mastery": {
            "formula_title": "Onto Condition",
            "formula": "f is onto ⇔ Range of f = Co-domain B",
            "variables": [
                {"var": "Range", "meaning": "{4, 5, 6}"},
                {"var": "Co-domain B", "meaning": "{4, 5, 6, 7}"},
            ],
            "check_question": "Which element in B proves f is NOT onto?",
            "check_options": ["4", "5", "6", "7"],
            "check_correct": 3,
        },
        "warmup": {
            "mcq": {
                "question": "If Range = {4, 5, 6} and Co-domain B = {4, 5, 6, 7}, then f is:",
                "options": ["Onto", "Into (not onto)", "Many-one", "Constant"],
                "correct": 1,
                "hint": "7 has no pre-image, so it is into (not onto).",
            },
            "match": {
                "pairs": [
                    {"left": "1→4, 2→5, 3→6", "right": "One-one"},
                    {"left": "7 ∈ B has no pre-image", "right": "Not onto (into)"},
                    {"left": "Range of f", "right": "{4, 5, 6}"},
                ]
            },
            "nat": {
                "question": "How many elements in B = {4, 5, 6, 7} have no pre-image?",
                "answer": "1",
                "unit": "element",
                "hint": "Only 7 has no pre-image.",
            },
        },
        "exercise": {
            "problem": "If n(A) = 3 and n(B) = 4, can any function f: A → B be onto?",
            "hint": "3 arrows can hit at most 3 items in B.",
            "options": ["Yes", "No, at least 1 item in B is always left out", "Only if f is constant", "Only if A ⊂ B"],
            "correct": 1,
            "solution": "3 elements in A can map to at most 3 elements in B, leaving at least 1 element of B unused.",
        },
        "sum_drill": {
            "title": "Spot the Mistake in Onto Check!",
            "problem": "A student checked f = {(1,4), (2,5), (3,6)} from A={1,2,3} to B={4,5,6,7}.",
            "steps": [
                {"step": "Step 1: 1, 2, 3 have distinct images 4, 5, 6 ⇒ one-one.", "is_mistake": False},
                {"step": "Step 2: Every element in A has an image ⇒ onto.", "is_mistake": True},
                {"step": "Step 3: Check Co-domain B = {4, 5, 6, 7}.", "is_mistake": False},
            ],
            "explanation": "Onto checks whether every element in B (co-domain) has a pre-image, not A!",
            "correct_step": "Step 2 should be: 7 ∈ B has no pre-image in A, so f is NOT onto.",
        },
        "reflection": {
            "prompt": "What is the other name for a function that is NOT onto?",
            "key_lesson": "An 'into' function.",
        },
    },
    {
        "sum_title": "Example 1.14: Finding Co-domain B for an Onto Function",
        "title": "Finding B for an Onto Function",
        "problem": "If A = {-2, -1, 0, 1, 2} and f: A → B is an onto function defined by f(x) = x² + x + 1 then find B.",
        "steps": [
            "Given A = {-2, -1, 0, 1, 2} and f(x) = x² + x + 1.",
            "f(-2) = (-2)² + (-2) + 1 = 4 - 2 + 1 = 3.",
            "f(-1) = (-1)² + (-1) + 1 = 1 - 1 + 1 = 1.",
            "f(0) = 0² + 0 + 1 = 1.",
            "f(1) = 1² + 1 + 1 = 3.",
            "f(2) = 2² + 2 + 1 = 7.",
            "Since f is onto, B = Range of f = {1, 3, 7}.",
        ],
        "final_answer": "B = {1, 3, 7}",
        "concept": {
            "title": "Onto Means Co-domain = Range",
            "simple_english": "Because f is given as an ONTO function, the set B must equal the exact set of outputs we get from plugging in every x from A!",
            "real_life_example": "Notice f(-1) = 1 and f(0) = 1 both give 1, and f(-2) = 3 and f(1) = 3 both give 3 — write each output only once in set B.",
            "key_takeaways": [
                "Onto ⇒ B = Range of f.",
                "Remove duplicate outputs when writing set B.",
            ],
        },
        "symbols": [
            {"symbol": "B = f(A)", "name": "Image Set", "read_as": "B equals f of A", "meaning": "For an onto function, B equals the range."},
        ],
        "formula_mastery": {
            "formula_title": "Onto Property",
            "formula": "f is onto ⇒ B = {f(x) | x ∈ A}",
            "variables": [
                {"var": "A", "meaning": "{-2, -1, 0, 1, 2}"},
                {"var": "B", "meaning": "{1, 3, 7}"},
            ],
            "check_question": "What is f(-2) for f(x) = x² + x + 1?",
            "check_options": ["1", "3", "7", "-1"],
            "check_correct": 1,
        },
        "warmup": {
            "mcq": {
                "question": "For f(x) = x² + x + 1, what is f(2)?",
                "options": ["5", "6", "7", "3"],
                "correct": 2,
                "hint": "2² + 2 + 1 = 4 + 2 + 1.",
            },
            "match": {
                "pairs": [
                    {"left": "f(-1)", "right": "1"},
                    {"left": "f(1)", "right": "3"},
                    {"left": "f(2)", "right": "7"},
                ]
            },
            "nat": {
                "question": "How many distinct elements are in set B?",
                "answer": "3",
                "unit": "elements",
                "hint": "B = {1, 3, 7}.",
            },
        },
        "exercise": {
            "problem": "If A = {-1, 0, 1} and f: A → B is onto with f(x) = x² + 1, find B.",
            "hint": "Compute f(-1), f(0), f(1).",
            "options": ["{1, 2}", "{0, 1, 2}", "{-1, 0, 1}", "{2}"],
            "correct": 0,
            "solution": "f(-1) = 2, f(0) = 1, f(1) = 2 ⇒ B = {1, 2}.",
        },
        "sum_drill": {
            "title": "Spot the Mistake in Writing Set B!",
            "problem": "A student computed outputs 3, 1, 1, 3, 7 for f(x) = x² + x + 1.",
            "steps": [
                {"step": "Step 1: f(-2)=3, f(-1)=1, f(0)=1, f(1)=3, f(2)=7", "is_mistake": False},
                {"step": "Step 2: B = {3, 1, 1, 3, 7}", "is_mistake": True},
                {"step": "Step 3: Since f is onto, B equals the range.", "is_mistake": False},
            ],
            "explanation": "Sets never contain duplicate elements! Write {1, 3, 7}.",
            "correct_step": "Step 2 should be: B = {1, 3, 7}.",
        },
        "reflection": {
            "prompt": "Why could we find B uniquely here?",
            "key_lesson": "Because the problem stated f is onto, meaning Co-domain B must equal Range.",
        },
    },
    {
        "sum_title": "Example 1.15: Images, Pre-images & Function Type of f(x) = 3x + 2",
        "title": "Images, Pre-images & Function Type",
        "problem": "Let f: ℕ → ℕ be defined by f(x) = 3x + 2, x ∈ ℕ. (i) Find the images of 1, 2, 3 (ii) Find the pre-images of 29, 53 (iii) Identify the type of function.",
        "steps": [
            "(i) Images: f(1) = 3(1) + 2 = 5; f(2) = 3(2) + 2 = 8; f(3) = 3(3) + 2 = 11.",
            "(ii) Pre-image of 29: 3x + 2 = 29 ⇒ 3x = 27 ⇒ x = 9.",
            "Pre-image of 53: 3x + 2 = 53 ⇒ 3x = 51 ⇒ x = 17.",
            "(iii) Different elements of ℕ have different images ⇒ f is one-one.",
            "Co-domain is ℕ, while Range = {5, 8, 11, 14, ...} ⊂ ℕ (1, 2, 3, 4 have no pre-images) ⇒ into.",
            "Thus f is a one-one and into function.",
        ],
        "final_answer": "(i) 5, 8, 11; (ii) 9, 17; (iii) One-one and into function.",
        "concept": {
            "title": "Image vs Pre-image",
            "simple_english": "Image = plug x in to get y. Pre-image = set f(x) = y and solve backwards for x!",
            "real_life_example": "To find who got score 29, solve 3x + 2 = 29 to get x = 9.",
            "key_takeaways": [
                "Image of a is f(a).",
                "Pre-image of b solves f(x) = b.",
            ],
        },
        "symbols": [
            {"symbol": "f: ℕ → ℕ", "name": "Natural to Natural", "read_as": "f maps N to N", "meaning": "Both domain and co-domain are {1, 2, 3, ...}."},
        ],
        "formula_mastery": {
            "formula_title": "Finding Pre-image",
            "formula": "3x + 2 = y ⇒ x = (y - 2) / 3",
            "variables": [
                {"var": "x", "meaning": "Pre-image in ℕ"},
                {"var": "y", "meaning": "Image in ℕ"},
            ],
            "check_question": "What is the pre-image of 29 under f(x) = 3x + 2?",
            "check_options": ["8", "9", "10", "89"],
            "check_correct": 1,
        },
        "warmup": {
            "mcq": {
                "question": "If f(x) = 3x + 2, what is the image of 2?",
                "options": ["5", "8", "11", "6"],
                "correct": 1,
                "hint": "3(2) + 2 = 6 + 2.",
            },
            "match": {
                "pairs": [
                    {"left": "Image of 1", "right": "5"},
                    {"left": "Pre-image of 29", "right": "9"},
                    {"left": "Pre-image of 53", "right": "17"},
                ]
            },
            "nat": {
                "question": "Find the pre-image of 53 under f(x) = 3x + 2.",
                "answer": "17",
                "unit": "",
                "hint": "3x + 2 = 53 ⇒ 3x = 51.",
            },
        },
        "exercise": {
            "problem": "Find the pre-image of 20 under f(x) = 3x + 2.",
            "hint": "Solve 3x + 2 = 20.",
            "options": ["5", "6", "7", "62"],
            "correct": 1,
            "solution": "3x + 2 = 20 ⇒ 3x = 18 ⇒ x = 6.",
        },
        "sum_drill": {
            "title": "Spot the Mistake in Pre-image!",
            "problem": "A student tried to find the pre-image of 29 for f(x) = 3x + 2.",
            "steps": [
                {"step": "Step 1: Plugged 29 into x: f(29) = 3(29) + 2 = 89", "is_mistake": True},
                {"step": "Step 2: Checked if f is one-one.", "is_mistake": False},
            ],
            "explanation": "f(29) gives the IMAGE of 29! For PRE-IMAGE, set 3x + 2 = 29 and solve for x = 9.",
            "correct_step": "Step 1 should be: 3x + 2 = 29 ⇒ 3x = 27 ⇒ x = 9.",
        },
        "reflection": {
            "prompt": "Why is f: ℕ → ℕ defined by f(x) = 3x + 2 NOT onto?",
            "key_lesson": "Numbers like 1, 2, 3, 4 in ℕ have no natural number pre-image.",
        },
    },
    {
        "sum_title": "Example 1.16: Forensic Thigh Bone Function h(b) = 2.47b + 54.10",
        "title": "Real-Life Function: Forensic Height",
        "problem": "Forensic scientists determine height (in cm) from thigh bone length b using h(b) = 2.47b + 54.10. (i) Verify h is one-one. (ii) Find height if b = 50 cm. (iii) Find b if height = 147.96 cm.",
        "steps": [
            "(i) Assume h(b₁) = h(b₂): 2.47b₁ + 54.10 = 2.47b₂ + 54.10.",
            "Subtract 54.10 and divide by 2.47: 2.47b₁ = 2.47b₂ ⇒ b₁ = b₂. Hence h is one-one.",
            "(ii) If b = 50 cm: h(50) = 2.47(50) + 54.10 = 123.50 + 54.10 = 177.6 cm.",
            "(iii) If h(b) = 147.96: 2.47b + 54.10 = 147.96 ⇒ 2.47b = 93.86 ⇒ b = 93.86 / 2.47 = 38 cm.",
        ],
        "final_answer": "(i) One-one; (ii) 177.6 cm; (iii) 38 cm.",
        "concept": {
            "title": "Proving One-One Algebraically",
            "simple_english": "To prove a formula is one-one, start with h(b₁) = h(b₂) and simplify until you get b₁ = b₂!",
            "real_life_example": "Each thigh bone length gives one unique height, so scientists can work backwards from height to bone length.",
            "key_takeaways": [
                "h(b₁) = h(b₂) ⇒ b₁ = b₂ proves one-one.",
                "Subtract constant first before dividing when solving backwards.",
            ],
        },
        "symbols": [
            {"symbol": "⇒", "name": "Implies", "read_as": "implies", "meaning": "The left equation leads to the right equation."},
        ],
        "formula_mastery": {
            "formula_title": "Forensic Height Formula",
            "formula": "h(b) = 2.47b + 54.10",
            "variables": [
                {"var": "b", "meaning": "Thigh bone length (cm)"},
                {"var": "h(b)", "meaning": "Person's height (cm)"},
            ],
            "check_question": "What is 2.47 × 50?",
            "check_options": ["123.5", "12.35", "247", "100.5"],
            "check_correct": 0,
        },
        "warmup": {
            "mcq": {
                "question": "To prove h is one-one, we start by assuming:",
                "options": ["b₁ ≠ b₂", "h(b₁) = h(b₂)", "h(0) = 0", "b = 50"],
                "correct": 1,
                "hint": "Assume h(b₁) = h(b₂) and show it forces b₁ = b₂.",
            },
            "match": {
                "pairs": [
                    {"left": "h(b₁) = h(b₂) ⇒ b₁ = b₂", "right": "One-one proof"},
                    {"left": "b = 50 cm", "right": "h = 177.6 cm"},
                    {"left": "h = 147.96 cm", "right": "b = 38 cm"},
                ]
            },
            "nat": {
                "question": "If height is 147.96 cm, find thigh bone length b (in cm).",
                "answer": "38",
                "unit": "cm",
                "hint": "(147.96 - 54.10) / 2.47 = 93.86 / 2.47.",
            },
        },
        "exercise": {
            "problem": "Using h(b) = 2.47b + 54.10, find height when b = 40 cm.",
            "hint": "2.47 × 40 = 98.8, then add 54.10.",
            "options": ["152.9 cm", "142.9 cm", "162.9 cm", "150.9 cm"],
            "correct": 0,
            "solution": "h(40) = 2.47(40) + 54.10 = 98.8 + 54.10 = 152.9 cm.",
        },
        "sum_drill": {
            "title": "Spot the Mistake in Solving for b!",
            "problem": "A student solved 2.47b + 54.10 = 147.96.",
            "steps": [
                {"step": "Step 1: 2.47b = 147.96 + 54.10", "is_mistake": True},
                {"step": "Step 2: Divide by 2.47 to find b.", "is_mistake": False},
            ],
            "explanation": "Moving +54.10 to the right side changes its sign to -54.10!",
            "correct_step": "Step 1 should be: 2.47b = 147.96 - 54.10 = 93.86.",
        },
        "reflection": {
            "prompt": "Why are linear functions f(x) = mx + c (m ≠ 0) always one-one?",
            "key_lesson": "Because mx₁ + c = mx₂ + c always simplifies to x₁ = x₂.",
        },
    },
    {
        "sum_title": "Example 1.17: Finding Unknowns a and b in f(x) = 3x - 5",
        "title": "Finding Unknowns (a, 4) & (1, b)",
        "problem": "Let f be a function from ℝ to ℝ defined by f(x) = 3x - 5. Find the values of a and b given that (a, 4) and (1, b) belong to f.",
        "steps": [
            "Given f(x) = 3x - 5.",
            "(a, 4) ∈ f means the image of a is 4, i.e., f(a) = 4.",
            "3a - 5 = 4 ⇒ 3a = 9 ⇒ a = 3.",
            "(1, b) ∈ f means the image of 1 is b, i.e., f(1) = b.",
            "3(1) - 5 = b ⇒ b = 3 - 5 = -2.",
            "Thus a = 3 and b = -2.",
        ],
        "final_answer": "a = 3, b = -2",
        "concept": {
            "title": "Turning Ordered Pairs into Equations",
            "simple_english": "Every ordered pair (x, y) on f simply means f(x) = y! Plug x in and set it equal to y.",
            "real_life_example": "(a, 4) ⇒ f(a) = 4; (1, b) ⇒ f(1) = b.",
            "key_takeaways": [
                "(x, y) ∈ f means f(x) = y.",
            ],
        },
        "symbols": [
            {"symbol": "(a, 4) ∈ f", "name": "Point on Function", "read_as": "pair a, 4 belongs to f", "meaning": "Means f(a) = 4."},
        ],
        "formula_mastery": {
            "formula_title": "Pair to Equation",
            "formula": "(x, y) ∈ f ⇔ f(x) = y",
            "variables": [
                {"var": "a", "meaning": "Input whose output is 4"},
                {"var": "b", "meaning": "Output when input is 1"},
            ],
            "check_question": "What equation comes from (a, 4) ∈ f when f(x) = 3x - 5?",
            "check_options": ["3(4) - 5 = a", "3a - 5 = 4", "a - 5 = 4", "3a + 5 = 4"],
            "check_correct": 1,
        },
        "warmup": {
            "mcq": {
                "question": "If (1, b) belongs to f(x) = 3x - 5, what is b?",
                "options": ["2", "-2", "8", "-8"],
                "correct": 1,
                "hint": "b = 3(1) - 5.",
            },
            "match": {
                "pairs": [
                    {"left": "(a, 4) ∈ f", "right": "f(a) = 4 ⇒ a = 3"},
                    {"left": "(1, b) ∈ f", "right": "f(1) = b ⇒ b = -2"},
                ]
            },
            "nat": {
                "question": "Find a if 3a - 5 = 4.",
                "answer": "3",
                "unit": "",
                "hint": "3a = 9 ⇒ a = ?",
            },
        },
        "exercise": {
            "problem": "If f(x) = 2x + 3 and (a, 11) ∈ f, find a.",
            "hint": "Solve 2a + 3 = 11.",
            "options": ["3", "4", "5", "25"],
            "correct": 1,
            "solution": "2a + 3 = 11 ⇒ 2a = 8 ⇒ a = 4.",
        },
        "sum_drill": {
            "title": "Spot the Mistake in (a, 4)!",
            "problem": "A student used (a, 4) ∈ f where f(x) = 3x - 5.",
            "steps": [
                {"step": "Step 1: Set x = 4 and found f(4) = 3(4) - 5 = 7", "is_mistake": True},
                {"step": "Step 2: Found b = f(1) = -2", "is_mistake": False},
            ],
            "explanation": "In (a, 4), a is x and 4 is f(x)! You should solve 3a - 5 = 4, not plug in 4.",
            "correct_step": "Step 1 should be: f(a) = 4 ⇒ 3a - 5 = 4 ⇒ a = 3.",
        },
        "reflection": {
            "prompt": "How do you translate (p, q) ∈ f into an equation?",
            "key_lesson": "Always write f(p) = q.",
        },
    },
    {
        "sum_title": "Example 1.18: Piecewise Function Evaluation",
        "title": "Piecewise Function Evaluation",
        "problem": "If f: ℝ → ℝ is defined by f(x) = { 2x + 7 if x < -2; x² - 2 if -2 ≤ x < 3; 3x - 2 if x ≥ 3 }, find (i) f(4) (ii) f(-2) (iii) f(4) + 2f(1) (iv) (f(1) - 3f(4)) / f(-3).",
        "steps": [
            "Interval I (x < -2): f(x) = 2x + 7. Interval II (-2 ≤ x < 3): f(x) = x² - 2. Interval III (x ≥ 3): f(x) = 3x - 2.",
            "(i) x = 4 ≥ 3 (Interval III): f(4) = 3(4) - 2 = 10.",
            "(ii) x = -2 lies in -2 ≤ x < 3 (Interval II): f(-2) = (-2)² - 2 = 4 - 2 = 2.",
            "(iii) x = 1 lies in Interval II: f(1) = 1² - 2 = -1. So f(4) + 2f(1) = 10 + 2(-1) = 8.",
            "(iv) x = -3 < -2 (Interval I): f(-3) = 2(-3) + 7 = 1. So (f(1) - 3f(4)) / f(-3) = (-1 - 3(10)) / 1 = -31.",
        ],
        "final_answer": "(i) 10, (ii) 2, (iii) 8, (iv) -31",
        "concept": {
            "title": "Picking the Right Formula Interval",
            "simple_english": "A piecewise function has 3 different rules for 3 regions of the number line. First check which region your x belongs to, then use ONLY that rule!",
            "real_life_example": "Watch the ≤ sign: -2 belongs to -2 ≤ x < 3 (NOT x < -2)!",
            "key_takeaways": [
                "Always check the interval condition before substituting x.",
                "Boundary x = -2 uses ≤ (-2 ≤ x < 3).",
            ],
        },
        "symbols": [
            {"symbol": "-2 ≤ x < 3", "name": "Half-Open Interval", "read_as": "-2 less than or equal to x less than 3", "meaning": "Includes -2, excludes 3."},
        ],
        "formula_mastery": {
            "formula_title": "Interval Selection",
            "formula": "x < -2 → 2x+7 | -2 ≤ x < 3 → x²-2 | x ≥ 3 → 3x-2",
            "variables": [
                {"var": "x = 4", "meaning": "Uses 3x - 2"},
                {"var": "x = -2, 1", "meaning": "Uses x² - 2"},
                {"var": "x = -3", "meaning": "Uses 2x + 7"},
            ],
            "check_question": "Which formula is used for f(-2)?",
            "check_options": ["2x + 7", "x² - 2", "3x - 2", "All three"],
            "check_correct": 1,
        },
        "warmup": {
            "mcq": {
                "question": "Which interval contains x = 4?",
                "options": ["x < -2", "-2 ≤ x < 3", "x ≥ 3", "None"],
                "correct": 2,
                "hint": "4 is greater than or equal to 3.",
            },
            "match": {
                "pairs": [
                    {"left": "f(4)", "right": "10"},
                    {"left": "f(-2)", "right": "2"},
                    {"left": "f(-3)", "right": "1"},
                ]
            },
            "nat": {
                "question": "Calculate f(4) + 2f(1) using f(4)=10 and f(1)=-1.",
                "answer": "8",
                "unit": "",
                "hint": "10 + 2(-1) = ?",
            },
        },
        "exercise": {
            "problem": "Using the same piecewise function, find f(3).",
            "hint": "3 satisfies x ≥ 3.",
            "options": ["7", "13", "8", "9"],
            "correct": 0,
            "solution": "For x = 3 ≥ 3, use 3x - 2: 3(3) - 2 = 7.",
        },
        "sum_drill": {
            "title": "Spot the Mistake at Boundary x = -2!",
            "problem": "A student evaluated f(-2) for the piecewise function.",
            "steps": [
                {"step": "Step 1: Used 2x + 7 because -2 is at the edge of x < -2.", "is_mistake": True},
                {"step": "Step 2: Computed f(4) = 3(4) - 2 = 10.", "is_mistake": False},
            ],
            "explanation": "x < -2 does NOT include -2! Look for ≤: -2 ≤ x < 3 uses x² - 2.",
            "correct_step": "Step 1 should be: -2 ≤ x < 3 ⇒ f(-2) = (-2)² - 2 = 2.",
        },
        "reflection": {
            "prompt": "What is the very first thing you do in a piecewise function problem?",
            "key_lesson": "Check which interval contains x before plugging into a formula.",
        },
    },
    {
        "sum_title": "Example 1.19: Composition f ∘ g and g ∘ f",
        "title": "Finding f ∘ g and g ∘ f",
        "problem": "Find f ∘ g and g ∘ f when f(x) = 2x + 1 and g(x) = x² - 2.",
        "steps": [
            "Given f(x) = 2x + 1 and g(x) = x² - 2.",
            "f ∘ g(x) = f(g(x)) = f(x² - 2) = 2(x² - 2) + 1 = 2x² - 4 + 1 = 2x² - 3.",
            "g ∘ f(x) = g(f(x)) = g(2x + 1) = (2x + 1)² - 2 = 4x² + 4x + 1 - 2 = 4x² + 4x - 1.",
            "From above, f ∘ g ≠ g ∘ f.",
        ],
        "final_answer": "f ∘ g(x) = 2x² - 3 and g ∘ f(x) = 4x² + 4x - 1",
        "concept": {
            "title": "Order Matters in Composition!",
            "simple_english": "f ∘ g(x) means put the WHOLE g(x) inside f(x). g ∘ f(x) means put the WHOLE f(x) inside g(x). Almost always, f ∘ g ≠ g ∘ f!",
            "real_life_example": "Put on socks then shoes ≠ put on shoes then socks!",
            "key_takeaways": [
                "f ∘ g(x) = f(g(x)).",
                "Composition is generally NOT commutative: f ∘ g ≠ g ∘ f.",
            ],
        },
        "symbols": [
            {"symbol": "f ∘ g", "name": "Composition", "read_as": "f circle g (f of g)", "meaning": "Apply g first, then f."},
        ],
        "formula_mastery": {
            "formula_title": "Function Composition",
            "formula": "(f ∘ g)(x) = f(g(x))",
            "variables": [
                {"var": "Inner function", "meaning": "g(x) evaluated first"},
                {"var": "Outer function", "meaning": "f applied to g(x)"},
            ],
            "check_question": "What is f ∘ g(x) when f(x) = 2x + 1 and g(x) = x² - 2?",
            "check_options": ["2x² - 3", "4x² + 4x - 1", "2x² - 1", "2x² + 3"],
            "check_correct": 0,
        },
        "warmup": {
            "mcq": {
                "question": "What does (g ∘ f)(x) mean?",
                "options": ["g(x) × f(x)", "g(f(x))", "f(g(x))", "g(x) + f(x)"],
                "correct": 1,
                "hint": "Apply f first, then g.",
            },
            "match": {
                "pairs": [
                    {"left": "f ∘ g(x)", "right": "2x² - 3"},
                    {"left": "g ∘ f(x)", "right": "4x² + 4x - 1"},
                    {"left": "Commutative?", "right": "Generally No (f∘g ≠ g∘f)"},
                ]
            },
            "nat": {
                "question": "Using f ∘ g(x) = 2x² - 3, find f ∘ g(2).",
                "answer": "5",
                "unit": "",
                "hint": "2(2²) - 3 = 8 - 3.",
            },
        },
        "exercise": {
            "problem": "If f(x) = 2x + 1 and g(x) = x² - 2, find g ∘ f(1).",
            "hint": "First f(1) = 3, then g(3) = 3² - 2.",
            "options": ["5", "7", "9", "-1"],
            "correct": 1,
            "solution": "f(1) = 3, g(3) = 9 - 2 = 7.",
        },
        "sum_drill": {
            "title": "Spot the Mistake in f ∘ g(x)!",
            "problem": "A student found f ∘ g(x) for f(x) = 2x + 1 and g(x) = x² - 2.",
            "steps": [
                {"step": "Step 1: f ∘ g(x) = f(g(x))", "is_mistake": False},
                {"step": "Step 2: = 2(x² - 2) + 1 = 2x² - 2 + 1", "is_mistake": True},
                {"step": "Step 3: Combine constants.", "is_mistake": False},
            ],
            "explanation": "2 must multiply BOTH terms inside (x² - 2): 2 × (-2) = -4!",
            "correct_step": "Step 2 should be: 2x² - 4 + 1 = 2x² - 3.",
        },
        "reflection": {
            "prompt": "Why is f ∘ g ≠ g ∘ f here?",
            "key_lesson": "Because 2x² - 3 ≠ 4x² + 4x - 1; order of operations changes the result.",
        },
    },
    {
        "sum_title": "Example 1.20: Decomposing √(2x² - 5x + 3) as Composition",
        "title": "Function as a Composition",
        "problem": "Represent the function f(x) = √(2x² - 5x + 3) as a composition of two functions.",
        "steps": [
            "Look at the inner expression and outer operation in √(2x² - 5x + 3).",
            "Let f₂(x) = 2x² - 5x + 3 (inner quadratic) and f₁(x) = √x (outer square root).",
            "Then f(x) = √(2x² - 5x + 3) = √(f₂(x)) = f₁(f₂(x)) = (f₁ ∘ f₂)(x).",
        ],
        "final_answer": "f(x) = (f₁ ∘ f₂)(x) where f₁(x) = √x and f₂(x) = 2x² - 5x + 3.",
        "concept": {
            "title": "Splitting a Function into Inside + Outside",
            "simple_english": "To write a complex formula as f₁ ∘ f₂, ask: what happens FIRST (inner f₂) and what happens LAST (outer f₁)?",
            "real_life_example": "In √(2x² - 5x + 3), you first compute 2x² - 5x + 3, then take √ of it.",
            "key_takeaways": [
                "Inner function f₂(x) = 2x² - 5x + 3.",
                "Outer function f₁(x) = √x.",
            ],
        },
        "symbols": [
            {"symbol": "f₁ ∘ f₂", "name": "Composite Decomposition", "read_as": "f one of f two", "meaning": "f₁(f₂(x))."},
        ],
        "formula_mastery": {
            "formula_title": "Decomposition",
            "formula": "f(x) = f₁(f₂(x)) = (f₁ ∘ f₂)(x)",
            "variables": [
                {"var": "f₂(x)", "meaning": "2x² - 5x + 3 (inner)"},
                {"var": "f₁(x)", "meaning": "√x (outer)"},
            ],
            "check_question": "In f(x) = √(2x² - 5x + 3), what is the outer function f₁(x)?",
            "check_options": ["2x²", "√x", "x - 5", "2x² - 5x + 3"],
            "check_correct": 1,
        },
        "warmup": {
            "mcq": {
                "question": "If f₁(x) = √x and f₂(x) = 2x² - 5x + 3, which equals √(2x² - 5x + 3)?",
                "options": ["f₂ ∘ f₁(x)", "f₁ ∘ f₂(x)", "f₁(x) + f₂(x)", "f₁(x) × f₂(x)"],
                "correct": 1,
                "hint": "f₁(f₂(x)) puts f₂ inside √.",
            },
            "match": {
                "pairs": [
                    {"left": "Inner function f₂(x)", "right": "2x² - 5x + 3"},
                    {"left": "Outer function f₁(x)", "right": "√x"},
                    {"left": "Composition", "right": "f₁(f₂(x))"},
                ]
            },
            "nat": {
                "question": "If f₂(x) = 2x² - 5x + 3, find f₂(0).",
                "answer": "3",
                "unit": "",
                "hint": "2(0) - 5(0) + 3 = ?",
            },
        },
        "exercise": {
            "problem": "Represent h(x) = (3x + 1)² as f₁ ∘ f₂.",
            "hint": "Inner is 3x + 1, outer is squaring.",
            "options": ["f₁(x) = x², f₂(x) = 3x + 1", "f₁(x) = 3x + 1, f₂(x) = x²", "f₁(x) = 3x, f₂(x) = x² + 1", "f₁(x) = x, f₂(x) = 3x"],
            "correct": 0,
            "solution": "f₁(f₂(x)) = (3x + 1)².",
        },
        "sum_drill": {
            "title": "Spot the Mistake in Order of Decomposition!",
            "problem": "A student wrote √(2x² - 5x + 3) using f₁(x) = √x and f₂(x) = 2x² - 5x + 3.",
            "steps": [
                {"step": "Step 1: Let f₁(x) = √x and f₂(x) = 2x² - 5x + 3.", "is_mistake": False},
                {"step": "Step 2: f(x) = (f₂ ∘ f₁)(x)", "is_mistake": True},
            ],
            "explanation": "(f₂ ∘ f₁)(x) = f₂(√x) = 2x - 5√x + 3, which is wrong! It must be (f₁ ∘ f₂)(x).",
            "correct_step": "Step 2 should be: f(x) = (f₁ ∘ f₂)(x).",
        },
        "reflection": {
            "prompt": "How do you decide which function is f₁ and which is f₂?",
            "key_lesson": "The innermost expression is f₂(x) and the outer wrapper is f₁(x).",
        },
    },
    {
        "sum_title": "Example 1.21: Finding k when f ∘ g = g ∘ f",
        "title": "Finding k when f ∘ g = g ∘ f",
        "problem": "If f(x) = 3x - 2, g(x) = 2x + k and if f ∘ g = g ∘ f, then find the value of k.",
        "steps": [
            "f ∘ g(x) = f(g(x)) = f(2x + k) = 3(2x + k) - 2 = 6x + 3k - 2.",
            "g ∘ f(x) = g(f(x)) = g(3x - 2) = 2(3x - 2) + k = 6x - 4 + k.",
            "Given f ∘ g = g ∘ f ⇒ 6x + 3k - 2 = 6x - 4 + k.",
            "Cancel 6x on both sides: 3k - 2 = k - 4 ⇒ 2k = -2 ⇒ k = -1.",
        ],
        "final_answer": "k = -1",
        "concept": {
            "title": "Equating Two Compositions",
            "simple_english": "Compute f ∘ g(x) and g ∘ f(x) separately, set them equal, cancel the matching x-terms, and solve for k!",
            "real_life_example": "Notice 6x appears on both sides and cancels out cleanly.",
            "key_takeaways": [
                "Expand brackets carefully: 3(2x + k) = 6x + 3k.",
                "Cancel 6x from both sides to isolate k.",
            ],
        },
        "symbols": [
            {"symbol": "f ∘ g = g ∘ f", "name": "Commuting Functions", "read_as": "f of g equals g of f", "meaning": "Both compositions produce the exact same expression."},
        ],
        "formula_mastery": {
            "formula_title": "Equating Compositions",
            "formula": "6x + 3k - 2 = 6x - 4 + k ⇒ k = -1",
            "variables": [
                {"var": "k", "meaning": "Unknown constant to solve"},
            ],
            "check_question": "What is 3(2x + k) - 2?",
            "check_options": ["6x + k - 2", "6x + 3k - 2", "5x + 3k - 2", "6x + 3k - 6"],
            "check_correct": 1,
        },
        "warmup": {
            "mcq": {
                "question": "What is g(3x - 2) when g(x) = 2x + k?",
                "options": ["6x - 2 + k", "6x - 4 + k", "6x + 4 + k", "5x - 4 + k"],
                "correct": 1,
                "hint": "2(3x - 2) + k = 6x - 4 + k.",
            },
            "match": {
                "pairs": [
                    {"left": "f ∘ g(x)", "right": "6x + 3k - 2"},
                    {"left": "g ∘ f(x)", "right": "6x - 4 + k"},
                    {"left": "Value of k", "right": "-1"},
                ]
            },
            "nat": {
                "question": "Solve 3k - 2 = k - 4 for k.",
                "answer": "-1",
                "unit": "",
                "hint": "2k = -2.",
            },
        },
        "exercise": {
            "problem": "If f(x) = 2x - 1 and g(x) = 3x + k with f ∘ g = g ∘ f, find k.",
            "hint": "2(3x+k)-1 = 3(2x-1)+k ⇒ 6x+2k-1 = 6x-3+k.",
            "options": ["-2", "2", "-1", "1"],
            "correct": 0,
            "solution": "2k - 1 = k - 3 ⇒ k = -2.",
        },
        "sum_drill": {
            "title": "Spot the Mistake in Distributing!",
            "problem": "A student computed f(2x + k) for f(x) = 3x - 2.",
            "steps": [
                {"step": "Step 1: f(2x + k) = 3(2x + k) - 2", "is_mistake": False},
                {"step": "Step 2: = 6x + k - 2", "is_mistake": True},
                {"step": "Step 3: Set equal to g(f(x)).", "is_mistake": False},
            ],
            "explanation": "3 multiplies BOTH 2x and k: 3(2x + k) = 6x + 3k!",
            "correct_step": "Step 2 should be: 6x + 3k - 2.",
        },
        "reflection": {
            "prompt": "Why did x disappear when solving for k?",
            "key_lesson": "Both f ∘ g and g ∘ f had the same 6x term, leaving a simple equation in k.",
        },
    },
    {
        "sum_title": "Example 1.22: Finding k when f ∘ f(k) = 5",
        "title": "Self-Composition f ∘ f(k) = 5",
        "problem": "Find k if f ∘ f(k) = 5 where f(k) = 2k - 1.",
        "steps": [
            "Given f(k) = 2k - 1.",
            "f ∘ f(k) = f(f(k)) = f(2k - 1).",
            "= 2(2k - 1) - 1 = 4k - 2 - 1 = 4k - 3.",
            "Given f ∘ f(k) = 5 ⇒ 4k - 3 = 5 ⇒ 4k = 8 ⇒ k = 2.",
        ],
        "final_answer": "k = 2",
        "concept": {
            "title": "Applying a Function to Itself",
            "simple_english": "f ∘ f(k) means apply f to k, and then apply f AGAIN to the result!",
            "real_life_example": "Check your answer: f(2) = 2(2) - 1 = 3, then f(3) = 2(3) - 1 = 5!",
            "key_takeaways": [
                "f(f(k)) replaces k with (2k - 1) inside 2k - 1.",
                "Always double-check by plugging k back in!",
            ],
        },
        "symbols": [
            {"symbol": "f ∘ f", "name": "Self Composition", "read_as": "f of f", "meaning": "Apply function f twice: f(f(k))."},
        ],
        "formula_mastery": {
            "formula_title": "Double Application",
            "formula": "f(f(k)) = 2(2k - 1) - 1 = 4k - 3",
            "variables": [
                {"var": "k", "meaning": "Input value"},
            ],
            "check_question": "What is f(f(k)) when f(k) = 2k - 1?",
            "check_options": ["4k - 1", "4k - 2", "4k - 3", "2k - 3"],
            "check_correct": 2,
        },
        "warmup": {
            "mcq": {
                "question": "If f(k) = 2k - 1, what is f(2k - 1)?",
                "options": ["4k - 1", "4k - 3", "4k + 1", "2k - 2"],
                "correct": 1,
                "hint": "2(2k - 1) - 1 = 4k - 2 - 1.",
            },
            "match": {
                "pairs": [
                    {"left": "f(k)", "right": "2k - 1"},
                    {"left": "f ∘ f(k)", "right": "4k - 3"},
                    {"left": "Solution k", "right": "2"},
                ]
            },
            "nat": {
                "question": "Solve 4k - 3 = 5 for k.",
                "answer": "2",
                "unit": "",
                "hint": "4k = 8 ⇒ k = ?",
            },
        },
        "exercise": {
            "problem": "If f(k) = 2k - 1 and f ∘ f(k) = 9, find k.",
            "hint": "4k - 3 = 9 ⇒ 4k = 12.",
            "options": ["2", "3", "4", "5"],
            "correct": 1,
            "solution": "4k - 3 = 9 ⇒ 4k = 12 ⇒ k = 3.",
        },
        "sum_drill": {
            "title": "Spot the Mistake in f(f(k))!",
            "problem": "A student computed f ∘ f(k) for f(k) = 2k - 1.",
            "steps": [
                {"step": "Step 1: f(f(k)) = 2(2k - 1) - 1", "is_mistake": False},
                {"step": "Step 2: = 4k - 1 - 1 = 4k - 2", "is_mistake": True},
                {"step": "Step 3: Equated to 5.", "is_mistake": False},
            ],
            "explanation": "2 × (-1) = -2, so 4k - 2 - 1 = 4k - 3!",
            "correct_step": "Step 2 should be: 4k - 2 - 1 = 4k - 3.",
        },
        "reflection": {
            "prompt": "How can you instantly verify k = 2 is right?",
            "key_lesson": "Compute f(2) = 3, then f(3) = 5 — matches f ∘ f(2) = 5!",
        },
    },
    {
        "sum_title": "Example 1.23: Associative Property of Composition",
        "title": "Proving (f ∘ g) ∘ h = f ∘ (g ∘ h)",
        "problem": "If f(x) = 2x + 3, g(x) = 1 - 2x and h(x) = 3x. Prove that (f ∘ g) ∘ h = f ∘ (g ∘ h).",
        "steps": [
            "LHS: First find (f ∘ g)(x) = f(g(x)) = 2(1 - 2x) + 3 = 2 - 4x + 3 = 5 - 4x.",
            "Then ((f ∘ g) ∘ h)(x) = (f ∘ g)(h(x)) = (f ∘ g)(3x) = 5 - 4(3x) = 5 - 12x ... (1)",
            "RHS: First find (g ∘ h)(x) = g(h(x)) = g(3x) = 1 - 2(3x) = 1 - 6x.",
            "Then (f ∘ (g ∘ h))(x) = f(1 - 6x) = 2(1 - 6x) + 3 = 2 - 12x + 3 = 5 - 12x ... (2)",
            "From (1) and (2), (f ∘ g) ∘ h = f ∘ (g ∘ h) is proved.",
        ],
        "final_answer": "Both LHS and RHS equal 5 - 12x, so (f ∘ g) ∘ h = f ∘ (g ∘ h).",
        "concept": {
            "title": "Composition is Always Associative!",
            "simple_english": "Even though f ∘ g ≠ g ∘ f, grouping three functions with brackets NEVER changes the answer: (f ∘ g) ∘ h = f ∘ (g ∘ h)!",
            "real_life_example": "Compute the bracketed pair first on each side, then compose with the third function.",
            "key_takeaways": [
                "Composition of 3 functions is ALWAYS associative.",
                "LHS groups (f ∘ g) first; RHS groups (g ∘ h) first.",
            ],
        },
        "symbols": [
            {"symbol": "(f ∘ g) ∘ h", "name": "Left Grouping", "read_as": "f circle g, circle h", "meaning": "Compose f and g first, then plug h(x) in."},
        ],
        "formula_mastery": {
            "formula_title": "Associative Law",
            "formula": "(f ∘ g) ∘ h = f ∘ (g ∘ h)",
            "variables": [
                {"var": "(f ∘ g)(x)", "meaning": "5 - 4x"},
                {"var": "(g ∘ h)(x)", "meaning": "1 - 6x"},
            ],
            "check_question": "What do both LHS and RHS simplify to?",
            "check_options": ["5 - 12x", "5 + 12x", "1 - 12x", "5 - 6x"],
            "check_correct": 0,
        },
        "warmup": {
            "mcq": {
                "question": "For f(x) = 2x + 3 and g(x) = 1 - 2x, what is (f ∘ g)(x)?",
                "options": ["5 - 4x", "4 - 4x", "5 + 4x", "1 - 4x"],
                "correct": 0,
                "hint": "2(1 - 2x) + 3 = 2 - 4x + 3.",
            },
            "match": {
                "pairs": [
                    {"left": "(f ∘ g)(x)", "right": "5 - 4x"},
                    {"left": "(g ∘ h)(x)", "right": "1 - 6x"},
                    {"left": "Final LHS & RHS", "right": "5 - 12x"},
                ]
            },
            "nat": {
                "question": "Evaluate 5 - 12x when x = 0.",
                "answer": "5",
                "unit": "",
                "hint": "5 - 0 = ?",
            },
        },
        "exercise": {
            "problem": "If (f ∘ g) ∘ h(x) = 5 - 12x, what is its value at x = 1?",
            "hint": "5 - 12(1).",
            "options": ["-7", "7", "17", "-17"],
            "correct": 0,
            "solution": "5 - 12(1) = -7.",
        },
        "sum_drill": {
            "title": "Spot the Mistake in Associative Proof!",
            "problem": "A student computed (g ∘ h)(x) for g(x) = 1 - 2x and h(x) = 3x.",
            "steps": [
                {"step": "Step 1: (g ∘ h)(x) = g(h(x)) = g(3x)", "is_mistake": False},
                {"step": "Step 2: = 1 - 2 + 3x = -1 + 3x", "is_mistake": True},
                {"step": "Step 3: Plug into f.", "is_mistake": False},
            ],
            "explanation": "2x means 2 TIMES x, so g(3x) = 1 - 2(3x) = 1 - 6x!",
            "correct_step": "Step 2 should be: 1 - 2(3x) = 1 - 6x.",
        },
        "reflection": {
            "prompt": "Compare Commutative vs Associative for function composition:",
            "key_lesson": "Not commutative in general (f ∘ g ≠ g ∘ f), but ALWAYS associative ((f ∘ g) ∘ h = f ∘ (g ∘ h)).",
        },
    },
    {
        "sum_title": "Example 1.24: Solving gff(x) = fgg(x)",
        "title": "Solving gff(x) = fgg(x)",
        "problem": "Find x if gff(x) = fgg(x), given f(x) = 3x + 1 and g(x) = x + 3.",
        "steps": [
            "gff(x) = g[f{f(x)}] = g[f(3x + 1)].",
            "f(3x + 1) = 3(3x + 1) + 1 = 9x + 3 + 1 = 9x + 4.",
            "So gff(x) = g(9x + 4) = (9x + 4) + 3 = 9x + 7 ... (1)",
            "fgg(x) = f[g{g(x)}] = f[g(x + 3)] = f[(x + 3) + 3] = f(x + 6).",
            "f(x + 6) = 3(x + 6) + 1 = 3x + 18 + 1 = 3x + 19 ... (2)",
            "Equating (1) and (2): 9x + 7 = 3x + 19 ⇒ 6x = 12 ⇒ x = 2.",
        ],
        "final_answer": "x = 2",
        "concept": {
            "title": "Working from the Inside Out",
            "simple_english": "gff(x) means g(f(f(x))). Always peel from the inside out: first f(x), then f of that, then g of that!",
            "real_life_example": "Nested brackets work just like Russian nesting dolls — start from the innermost one!",
            "key_takeaways": [
                "gff(x) = g(f(f(x))).",
                "fgg(x) = f(g(g(x))).",
            ],
        },
        "symbols": [
            {"symbol": "gff(x)", "name": "Triple Composition", "read_as": "g of f of f of x", "meaning": "g(f(f(x)))."},
        ],
        "formula_mastery": {
            "formula_title": "Inner-to-Outer Evaluation",
            "formula": "gff(x) = 9x + 7, fgg(x) = 3x + 19",
            "variables": [
                {"var": "gff(x)", "meaning": "9x + 7"},
                {"var": "fgg(x)", "meaning": "3x + 19"},
            ],
            "check_question": "What is f(f(x)) when f(x) = 3x + 1?",
            "check_options": ["9x + 2", "9x + 4", "6x + 2", "9x + 1"],
            "check_correct": 1,
        },
        "warmup": {
            "mcq": {
                "question": "What is g(g(x)) when g(x) = x + 3?",
                "options": ["x + 3", "x + 6", "x + 9", "2x + 6"],
                "correct": 1,
                "hint": "(x + 3) + 3 = x + 6.",
            },
            "match": {
                "pairs": [
                    {"left": "f(f(x))", "right": "9x + 4"},
                    {"left": "gff(x)", "right": "9x + 7"},
                    {"left": "fgg(x)", "right": "3x + 19"},
                ]
            },
            "nat": {
                "question": "Solve 9x + 7 = 3x + 19 for x.",
                "answer": "2",
                "unit": "",
                "hint": "6x = 12 ⇒ x = ?",
            },
        },
        "exercise": {
            "problem": "Check x = 2: what is gff(2) for f(x) = 3x + 1, g(x) = x + 3?",
            "hint": "f(2) = 7, f(7) = 22, g(22) = ?",
            "options": ["25", "19", "22", "21"],
            "correct": 0,
            "solution": "f(2)=7 → f(7)=22 → g(22)=25 (and fgg(2) = f(g(5)) = f(8) = 25!).",
        },
        "sum_drill": {
            "title": "Spot the Mistake in gff(x)!",
            "problem": "A student computed f(f(x)) for f(x) = 3x + 1.",
            "steps": [
                {"step": "Step 1: f(f(x)) = f(3x + 1)", "is_mistake": False},
                {"step": "Step 2: = 3(3x + 1) + 1 = 9x + 1 + 1 = 9x + 2", "is_mistake": True},
                {"step": "Step 3: Apply g to get gff(x).", "is_mistake": False},
            ],
            "explanation": "3 × 1 = 3, so 3(3x + 1) + 1 = 9x + 3 + 1 = 9x + 4!",
            "correct_step": "Step 2 should be: 9x + 3 + 1 = 9x + 4.",
        },
        "reflection": {
            "prompt": "What is the safest way to handle triple compositions like gff(x)?",
            "key_lesson": "Write nested brackets g(f(f(x))) and evaluate one layer at a time from inside out.",
        },
    },
]
