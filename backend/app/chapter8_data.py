"""All 31 Textbook Examples (Example 8.1 – Example 8.31) and Exercises (Exercise 8.1 – Exercise 8.4)
for Chapter 8: Statistics and Probability, each enriched with topic-specific 8-stage learning data.
"""

_TOPIC_PACKS = {
    "stats": {
        "concept": {
            "title": "Range, Variance, Standard Deviation & C.V.",
            "simple_english": "Dispersion tells how spread out data is! Adding a constant to every value NEVER changes Standard Deviation (σ). Multiplying every value by k multiplies σ by |k|. To compare two datasets with different units, use Coefficient of Variation (C.V. = (σ/x̄)×100%) — smaller C.V. = more consistent!",
            "real_life_example": "Batsman A & B both average 40 runs, but B's smaller σ means B is much more consistent.",
            "key_takeaways": ["Range = L - S; Coeff = (L-S)/(L+S).", "σ = √(Σxᵢ²/n - x̄²); Variance = σ².", "C.V. = (σ / x̄) × 100%."],
        },
        "symbols": [{"symbol": "σ", "name": "Standard Deviation", "read_as": "sigma", "meaning": "Positive square root of Variance (σ²)."}],
        "formula_mastery": {
            "formula_title": "Dispersion & C.V. Formulas",
            "formula": "σ = √(Σxᵢ²/n - x̄²)  |  C.V. = (σ / x̄) × 100%",
            "variables": [{"var": "x̄", "meaning": "Arithmetic mean"}, {"var": "σ²", "meaning": "Variance"}],
            "check_question": "If σ = 2.45 and we add 3 to every value in the data, what is the new σ?",
            "check_options": ["5.45", "2.45 (unchanged)", "7.35", "0.45"],
            "check_correct": 1,
        },
        "warmup": {
            "mcq": {"question": "If variance of a dataset is 0.49, what is its standard deviation?", "options": ["0.07", "0.7", "4.9", "0.2401"], "correct": 1, "hint": "σ = √(Variance) = √0.49."},
            "match": {"pairs": [{"left": "Range", "right": "L - S"}, {"left": "Variance", "right": "σ²"}, {"left": "More consistent", "right": "Smaller C.V."}]},
            "nat": {"question": "Find the range of 25, 67, 48, 53, 18, 39, 44.", "answer": "49", "unit": "", "hint": "67 - 18 = ?"},
        },
        "sum_drill": {
            "title": "Spot the Mistake in Adding a Constant to σ!",
            "problem": "Data has σ = 4.5. Every value is decreased by 5.",
            "steps": [{"step": "Step 1: Mean decreases by 5.", "is_mistake": False}, {"step": "Step 2: New σ = 4.5 - 5 = -0.5", "is_mistake": True}],
            "explanation": "Standard deviation is NEVER negative and NEVER changes when adding/subtracting a constant! New σ = 4.5.",
            "correct_step": "Step 2 should be: New σ = 4.5 (unchanged).",
        },
    },
    "prob": {
        "concept": {
            "title": "Probability & Addition Theorem",
            "simple_english": "Probability P(E) = n(E)/n(S) always lies between 0 and 1! Complement P(Ē) = 1 - P(E). For two events, P(A ∪ B) = P(A) + P(B) - P(A ∩ B); if mutually exclusive, P(A ∩ B) = 0!",
            "real_life_example": "A leap year has 366 days = 52 weeks + 2 extra days, so P(53 Saturdays) = 2/7!",
            "key_takeaways": ["0 ≤ P(E) ≤ 1; P(E) + P(Ē) = 1.", "P(A ∪ B) = P(A) + P(B) - P(A ∩ B).", "P(only A) = P(A) - P(A ∩ B)."],
        },
        "symbols": [{"symbol": "P(A ∪ B)", "name": "Union Probability", "read_as": "P of A or B", "meaning": "Probability that at least one of A or B occurs."}],
        "formula_mastery": {
            "formula_title": "Addition Theorem",
            "formula": "P(A ∪ B) = P(A) + P(B) - P(A ∩ B)",
            "variables": [{"var": "n(S)", "meaning": "Total sample space outcomes"}],
            "check_question": "If P(A) = 0.37, P(B) = 0.42, P(A ∩ B) = 0.09, find P(A ∪ B).",
            "check_options": ["0.79", "0.70", "0.88", "0.33"],
            "check_correct": 1,
        },
        "warmup": {
            "mcq": {"question": "What is the probability of getting 53 Saturdays in a leap year?", "options": ["1/7", "2/7", "52/366", "1/366"], "correct": 1, "hint": "2 extra days out of 7 pairs: {Fri-Sat, Sat-Sun}."},
            "match": {"pairs": [{"left": "Sure event", "right": "P = 1"}, {"left": "Impossible event", "right": "P = 0"}, {"left": "Two dice n(S)", "right": "36"}]},
            "nat": {"question": "If P(blue) = 5/9, find P(not blue) as a decimal? Wait: how many favourable outcomes for 'not blue' out of 9 balls?", "answer": "4", "unit": "balls", "hint": "9 - 5 = ?"},
        },
        "sum_drill": {
            "title": "Spot the Mistake in Addition Theorem!",
            "problem": "Two dice are rolled. A = doublet (6/36), B = sum 4 (3/36).",
            "steps": [{"step": "Step 1: Found P(A)=6/36, P(B)=3/36.", "is_mistake": False}, {"step": "Step 2: Added 6/36 + 3/36 = 9/36 = 1/4 without subtracting (2,2).", "is_mistake": True}],
            "explanation": "(2, 2) is BOTH a doublet AND has sum 4! Subtract P(A ∩ B) = 1/36 to get 8/36 = 2/9.",
            "correct_step": "Step 2 should be: 6/36 + 3/36 - 1/36 = 8/36 = 2/9.",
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
        "reflection": {"prompt": f"What is the key formula in Example {num} ({title})?", "key_lesson": final_answer},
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


CHAPTER_8_EXAMPLES = [
    _ex("8.1", "Range & Coefficient of Range", "Find range and coeff. of range of: 25, 67, 48, 53, 18, 39, 44.", ["L = 67, S = 18 ⇒ R = 49.", "Coeff = 49 / (67 + 18) = 49/85 = 0.576."], "R = 49, Coeff = 0.576", "stats"),
    _ex("8.2", "Range of Grouped Age Distribution", "Ages 16-18(0), 18-20(4), 20-22(6), 22-24(8), 24-26(2), 26-28(2). Find range.", ["Skip 16-18 since frequency is 0! L = 28, S = 18 ⇒ R = 10 years."], "10 years", "stats"),
    _ex("8.3", "Smallest Value from Range", "Range = 13.67, Largest = 70.08. Find Smallest S.", ["S = L - R = 70.08 - 13.67 = 56.41."], "56.41", "stats"),
    _ex("8.4", "S.D. by Direct Method (TVs Sold)", "TVs sold: 13, 8, 4, 9, 7, 12, 10. Find S.D.", ["Σx = 63, Σx² = 623, n = 7 ⇒ σ = √(89 - 81) = √8 ≈ 2.83."], "2.83", "stats"),
    _ex("8.5", "S.D. by Mean Method (Rainfall)", "Rainfall: 17.8, 19.2, 16.3, 12.5, 12.8, 11.4 cm. Find S.D.", ["Mean = 15, Σd² = 51.22 ⇒ σ = √(51.22/6) = √8.53 ≈ 2.9."], "2.9", "stats"),
    _ex("8.6", "S.D. by Assumed Mean Method", "Marks: 25, 29, 30, 33, 35, 37, 38, 40, 44, 48. Find S.D.", ["Take A = 35 ⇒ Σd = 9, Σd² = 453 ⇒ σ = √(45.3 - 0.81) = 6.67."], "6.67", "stats"),
    _ex("8.7", "S.D. by Step Deviation Method", "Amounts: 5, 10, 15, 20, 25, 30, 35, 40. Find S.D.", ["A = 20, c = 5 ⇒ Σd = 4, Σd² = 44 ⇒ σ = 5√(44/8 - 1/16) ≈ 11.45."], "11.45", "stats"),
    _ex("8.8", "Adding 3 to All Data Values", "Find S.D. of 7, 4, 8, 10, 11, then add 3 to each and find new S.D.", ["Original σ = √6 ≈ 2.45; New σ = √6 ≈ 2.45 (unchanged)."], "Both equal √6 ≈ 2.45", "stats"),
    _ex("8.9", "Multiplying Data by 4", "Find S.D. of 2, 3, 5, 7, 8, then multiply each by 4.", ["Original σ = √5.2 ≈ 2.28; New σ = 4√5.2 ≈ 9.12."], "2.28 and 9.12 (4×)", "stats"),
    _ex("8.10", "Mean & Variance of First n Natural Numbers", "Find mean and variance of 1, 2, 3, ..., n.", ["x̄ = (n + 1)/2; σ² = (n² - 1)/12."], "Mean = (n+1)/2, Variance = (n²-1)/12", "stats"),
    _ex("8.11", "S.D. of Grouped TV Hours (Mean Method)", "x: 6..12, f: 3,6,9,13,8,5,4 (N=48). Find S.D.", ["x̄ = 432/48 = 9; Σfd² = 124 ⇒ σ = √(124/48) ≈ 1.6."], "1.6", "stats"),
    _ex("8.12", "S.D. of Slip Test (Assumed Mean)", "x: 4,6,8,10,12; f: 7,3,5,9,5 (N=29). Find S.D.", ["A = 8 ⇒ Σfd = 4, Σfd² = 240 ⇒ σ ≈ 2.87."], "2.87", "stats"),
    _ex("8.13", "S.D. of Continuous Marks (Step Deviation)", "Marks 0-10..60-70 with f: 8,12,17,14,9,7,4 (N=71). Find S.D.", ["A = 35, c = 10 ⇒ Σfd = -30, Σfd² = 210 ⇒ σ = 10√2.779 ≈ 16.67."], "16.67", "stats"),
    _ex("8.14", "Correcting Wrong Observation (8 → 23)", "n = 15, x̄ = 10, σ = 5; 8 was wrongly read instead of 23. Find correct mean & S.D.", ["Correct Σx = 165 ⇒ x̄ = 11; Correct Σx² = 2340 ⇒ σ = √(156 - 121) = √35 ≈ 5.9."], "Mean = 11, S.D. ≈ 5.9", "stats"),
    _ex("8.15", "Find S.D. from Mean & C.V.", "Mean = 25.6, C.V. = 18.75. Find S.D.", ["18.75 = (σ/25.6)×100 ⇒ σ = 4.8."], "4.8", "stats"),
    _ex("8.16", "Consistency of Heights vs Weights", "Height (x̄=155, σ²=72.25) vs Weight (x̄=46.50, σ²=28.09). Which is more consistent?", ["C.V.(H) = 5.48%, C.V.(W) = 11.40% ⇒ Height is more consistent."], "Height (C.V. 5.48% < 11.40%)", "stats"),
    _ex("8.17", "Sample Space of Two Dice (Tree Diagram)", "Express the sample space for rolling two dice.", ["6 × 6 = 36 ordered pairs from (1,1) to (6,6)."], "n(S) = 36 outcomes", "prob"),
    _ex("8.18", "Blue & Green Balls Probability", "5 blue, 4 green balls. Find P(blue) and P(not blue).", ["P(blue) = 5/9; P(not blue) = 1 - 5/9 = 4/9."], "5/9 and 4/9", "prob"),
    _ex("8.19", "Two Dice Sum Probabilities", "Two dice rolled: P(sum=4), P(sum>10), P(sum<13).", ["(i) 3/36 = 1/12; (ii) 3/36 = 1/12; (iii) 36/36 = 1."], "(i) 1/12, (ii) 1/12, (iii) 1", "prob"),
    _ex("8.20", "Two Coins Different Faces", "Two coins tossed. Find P(different faces).", ["{HT, TH} out of 4 ⇒ 2/4 = 1/2."], "1/2", "prob"),
    _ex("8.21", "53 Saturdays in a Leap Year", "Probability that a leap year has 53 Saturdays?", ["2 extra days out of 7 pairs: {Fri-Sat, Sat-Sun} ⇒ 2/7."], "2/7", "prob"),
    _ex("8.22", "Die Odd Number & Coin Head", "Die rolled and coin tossed. P(odd & head)?", ["{1H, 3H, 5H} out of 12 ⇒ 3/12 = 1/4."], "1/4", "prob"),
    _ex("8.23", "Balls in Bag (6 Green, x Red, 2x Black)", "P(Green) = 3 × P(Red). Find black balls and total balls.", ["6/(6+3x) = 3x/(6+3x) ⇒ x = 2 ⇒ Black = 4, Total = 12."], "Black = 4, Total = 12", "prob"),
    _ex("8.24", "Spinning Arrow (1 to 12)", "Numbers 1..12: P(7), P(prime), P(composite).", ["(i) 1/12; (ii) {2,3,5,7,11} ⇒ 5/12; (iii) {4,6,8,9,10,12} ⇒ 6/12 = 1/2."], "(i) 1/12, (ii) 5/12, (iii) 1/2", "prob"),
    _ex("8.25", "Addition Theorem P(A ∪ B)", "P(A) = 0.37, P(B) = 0.42, P(A ∩ B) = 0.09. Find P(A ∪ B).", ["0.37 + 0.42 - 0.09 = 0.70."], "0.70", "prob"),
    _ex("8.26", "Yellow or Red Flower", "80 yellow, 70 red, 50 white flowers. Find P(yellow or red).", ["Mutually exclusive: 80/200 + 70/200 = 150/200 = 3/4."], "3/4", "prob"),
    _ex("8.27", "Two Dice: Doublet or Sum 4", "Two dice rolled. Find P(doublet or sum 4).", ["6/36 + 3/36 - 1/36 = 8/36 = 2/9."], "2/9", "prob"),
    _ex("8.28", "P(A or B) & P(neither A nor B)", "P(A)=1/4, P(B)=1/2, P(A∩B)=1/8. Find P(A∪B) and P(Ā∩B̄).", ["P(A∪B) = 1/4 + 1/2 - 1/8 = 5/8; P(neither) = 1 - 5/8 = 3/8."], "5/8 and 3/8", "prob"),
    _ex("8.29", "Apartment Door (Even, Square, or Cube)", "Doors 1..100: P(even or perfect square or perfect cube).", ["50/100 + 10/100 + 4/100 - 5/100 - 2/100 - 2/100 + 1/100 = 56/100 = 14/25."], "14/25", "prob"),
    _ex("8.30", "NCC and NSS in Class of 50", "28 NCC, 30 NSS, 18 both out of 50. Find P(only NCC), P(only NSS), P(exactly one).", ["(i) 10/50 = 1/5; (ii) 12/50 = 6/25; (iii) 1/5 + 6/25 = 11/25."], "(i) 1/5, (ii) 6/25, (iii) 11/25", "prob"),
    _ex("8.31", "IIT Admission Inequality", "P(A) = 0.5, P(A ∩ B) = 0.3. Prove P(B) ≤ 0.8.", ["P(A ∪ B) ≤ 1 ⇒ 0.5 + P(B) - 0.3 ≤ 1 ⇒ P(B) ≤ 0.8."], "Proved: P(B) ≤ 0.8", "prob"),
]

CHAPTER_8_EXERCISES = [
    _q("Exercise 8.1 - Q1–Q15: Range, Variance & Standard Deviation", "Compute range, S.D. (ungrouped & grouped), clock strikes, first 21 naturals, constant shift/scale, corrected S.D., and missing 2 values (Ex 8.1).", "Q7: √((21²-1)/12) = √(440/12) ≈ 6.06; Q8: 4.5; Q9: σ=1.2, σ²=1.44.", ["Q7: 6.06, Q8: 4.5, Q9: σ=1.2, σ²=1.44", "Q8: -0.5", "Q9: σ=10.8", "None"], 0, "Q7: 6.06; Q8: 4.5; Q9: 1.44 & 1.2; Q15: 6 and 10.", "stats"),
    _q("Exercise 8.2 - Q1–Q8: Coefficient of Variation", "Find C.V., mean, S.D., Sathya vs Vidhya consistency, and Maths/Science/Social consistency (Ex 8.2).", "C.V. = (σ / x̄) × 100%; smaller C.V. = more consistent.", ["Q1: 52%; Q3: 7.2; Q7: Vidhya (2.5% < 5%)", "Q1: 26%; Q7: Sathya", "Q3: 4.8", "None"], 0, "Q1: 52%; Q2: 4.69; Q3: 7.2; Q7: Vidhya; Q8: Social Science (16.67%) most consistent.", "stats"),
    _q("Exercise 8.3 - Q1–Q13: Sample Space & Basic Probability", "Solve 3-coin tree, 2-ball selection, P(A):P(Ā)=17:15, 500–1000 squares, two dice, 3 coins, coloured balls, defective bulbs, circular target, Priya-Amuthan, and Dhana's game (Ex 8.3).", "Q3: n(A) = (17/32)×640 = 340; Q12: 6/36=1/6, 5/6, 10/36=5/18.", ["Q3: P(Ā)=15/32, n(A)=340; Q12: 1/6, 5/6, 5/18", "Q3: n(A)=300", "Q12: 1/3, 2/3, 1/6", "None"], 0, "Q3: 15/32 & 340; Q4: 3/8; Q10: 12; Q12: 1/6, 5/6, 5/18.", "prob"),
    _q("Exercise 8.4 - Q1–Q13: Addition Theorem of Probability", "Solve union/intersection formulas, mutually exclusive events, dice even/sum-8, 3-coin events, contracts, town females > 50, 3-event P(A,B,C), and class boys/girls (Ex 8.4).", "Use P(A ∪ B) = P(A) + P(B) - P(A ∩ B).", ["Q2(iii): 0.74; Q3: 0.2; Q4: 1.2", "Q2(iii): 0.90", "Q4: 0.8", "None"], 0, "Q2(i)0.58, (ii)0.52, (iii)0.74; Q3: 0.2; Q4: 1.2; Q5: 0.2.", "prob"),
]
