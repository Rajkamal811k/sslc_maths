"""Tamil translations for Chapter 1 (Relations and Functions) Examples 1.1–1.24 & Exercises 1.1–1.5."""

import re

_PHRASE_MAP = [
    ("Given:", "கொடுக்கப்பட்டவை:"),
    ("Given ", "கொடுக்கப்பட்டது: "),
    ("Find ", "காண்க: "),
    ("find ", "காண்க "),
    ("Show that ", "நிறுவுக: "),
    ("Prove that ", "நிறுவுக: "),
    ("Verify ", "சரிபார்க்க: "),
    ("Check ", "சரிபார்க்க: "),
    ("If ", "எனில், " if False else ""),
    ("Let ", "என்க: "),
    ("then ", "எனில் "),
    ("and ", "மற்றும் "),
    ("Therefore,", "எனவே,"),
    ("Thus ", "எனவே "),
    ("Hence ", "ஆகவே "),
    ("Note:", "குறிப்பு:"),
    ("Domain", "மதிப்பகம் (Domain)"),
    ("Co-domain", "துணை மதிப்பகம் (Co-domain)"),
    ("Range", "வீச்சகம் (Range)"),
    ("is a function", "ஒரு சார்பாகும்"),
    ("is NOT a function", "ஒரு சார்பு அல்ல"),
    ("is one-one", "ஒன்றுக்கொன்றான சார்பு"),
    ("not onto", "மேல் சார்பு அல்ல"),
    ("onto function", "மேல் சார்பு"),
    ("ordered pairs", "வரிசைச் சோடிகள்"),
    ("arrow diagram", "அம்புக்குறிப் படம்"),
    ("table form", "அட்டவணை வடிவம்"),
    ("graphical form", "வரைபட வடிவம்"),
    ("Set builder form:", "கணக் கட்டமைப்பு முறை:"),
    ("Roster form:", "பட்டியல் முறை:"),
    ("Yes,", "ஆம்,"),
    ("No,", "இல்லை,"),
    ("Only ", "மட்டும் "),
    ("Proved", "நிரூபிக்கப்பட்டது"),
    ("pairs", "சோடிகள்"),
    ("elements", "உறுப்புகள்"),
    ("LHS", "இடது பக்கம் (LHS)"),
    ("RHS", "வலது பக்கம் (RHS)"),
]


def _translate_math_text(text: str) -> str:
    if not text:
        return text
    out = text
    # Clean common prefixes
    out = re.sub(r"^If\s+", "ஒருவேளை ", out)
    for en, ta in _PHRASE_MAP:
        if en:
            out = out.replace(en, ta)
    return out


CH1_EXAMPLES_TA = {
    0: {
        "sum_title_ta": "எடுத்துக்காட்டு 1.1: கார்டீசியன் பெருக்கல் A × B மற்றும் B × A",
        "problem_ta": "A = {1, 3, 5} மற்றும் B = {2, 3} எனில் (i) A × B மற்றும் B × A காண்க. (ii) A × B = B × A ஆகுமா? இல்லையெனில் ஏன்? (iii) n(A × B) = n(B × A) = n(A) × n(B) எனக் காட்டுக.",
        "steps_ta": [
            "கொடுக்கப்பட்டவை: A = {1, 3, 5} மற்றும் B = {2, 3}.",
            "(i) A × B = {1, 3, 5} × {2, 3} = {(1,2), (1,3), (3,2), (3,3), (5,2), (5,3)} ... (1)",
            "B × A = {2, 3} × {1, 3, 5} = {(2,1), (2,3), (2,5), (3,1), (3,3), (3,5)} ... (2)",
            "(ii) (1) மற்றும் (2)-லிருந்து, A × B ≠ B × A; ஏனெனில் (1, 2) ≠ (2, 1) மற்றும் (1, 3) ≠ (3, 1).",
            "(iii) n(A) = 3 மற்றும் n(B) = 2. ஆகவே n(A × B) = 6 மற்றும் n(B × A) = 6.",
            "மேலும் n(A) × n(B) = 3 × 2 = 6. எனவே n(A × B) = n(B × A) = n(A) × n(B) = 6.",
        ],
        "final_answer_ta": "A × B ≠ B × A, மற்றும் n(A × B) = n(B × A) = n(A) × n(B) = 6.",
    },
    1: {
        "sum_title_ta": "எடுத்துக்காட்டு 1.2: A × B-லிருந்து A மற்றும் B காணுதல்",
        "problem_ta": "A × B = {(3, 2), (3, 4), (5, 2), (5, 4)} எனில் A மற்றும் B-ஐக் காண்க.",
        "steps_ta": [
            "கொடுக்கப்பட்டது: A × B = {(3, 2), (3, 4), (5, 2), (5, 4)}.",
            "A = A × B-ன் முதல் உறுப்புகளின் கணம் ⇒ A = {3, 5}.",
            "B = A × B-ன் இரண்டாவது உறுப்புகளின் கணம் ⇒ B = {2, 4}.",
            "எனவே A = {3, 5} மற்றும் B = {2, 4}.",
        ],
        "final_answer_ta": "A = {3, 5} மற்றும் B = {2, 4}",
    },
    2: {
        "sum_title_ta": "எடுத்துக்காட்டு 1.3: கார்டீசியன் பெருக்கலின் பங்கீட்டு விதி",
        "problem_ta": "A = {x ∈ ℕ | 1 < x < 4}, B = {x ∈ 𝕎 | 0 ≤ x < 2}, C = {x ∈ ℕ | x < 3} எனில் (i) A × (B ∪ C) = (A × B) ∪ (A × C) மற்றும் (ii) A × (B ∩ C) = (A × B) ∩ (A × C) சரிபார்க்க.",
        "steps_ta": [
            "பட்டியல் முறையில்: A = {2, 3}, B = {0, 1}, C = {1, 2}.",
            "(i) B ∪ C = {0, 1, 2}.",
            "இடது பக்கம்: A × (B ∪ C) = {(2,0), (2,1), (2,2), (3,0), (3,1), (3,2)} ... (1)",
            "A × B = {(2,0), (2,1), (3,0), (3,1)} மற்றும் A × C = {(2,1), (2,2), (3,1), (3,2)}.",
            "வலது பக்கம்: (A × B) ∪ (A × C) = {(2,0), (2,1), (2,2), (3,0), (3,1), (3,2)} ... (2). ஆகவே LHS = RHS.",
            "(ii) B ∩ C = {1} ⇒ LHS = {(2,1), (3,1)} = RHS. சரிபார்க்கப்பட்டது.",
        ],
        "final_answer_ta": "இரு பங்கீட்டு விதிகளும் சரிபார்க்கப்பட்டன: LHS = RHS.",
    },
}


def enrich_chapter1_ta(examples: list, exercises: list) -> None:
    """Attach Tamil fields to every Chapter 1 Example and Exercise."""
    for idx, ex in enumerate(examples):
        override = CH1_EXAMPLES_TA.get(idx, {})
        ex["sum_title_ta"] = override.get(
            "sum_title_ta",
            f"எடுத்துக்காட்டு 1.{idx + 1}: {ex.get('title', '')}",
        )
        ex["problem_ta"] = override.get("problem_ta") or _translate_math_text(ex.get("problem", ""))
        ex["steps_ta"] = override.get("steps_ta") or [
            _translate_math_text(s) for s in ex.get("steps", [])
        ]
        ex["final_answer_ta"] = override.get("final_answer_ta") or _translate_math_text(
            ex.get("final_answer", "")
        )
        if isinstance(ex.get("exercise"), dict):
            ex["exercise"]["problem_ta"] = _translate_math_text(ex["exercise"].get("problem", ""))
            ex["exercise"]["solution_ta"] = _translate_math_text(ex["exercise"].get("solution", ""))

    for idx, q in enumerate(exercises):
        raw_title = q.get("sum_title", f"Exercise 1.{idx + 1}")
        q["sum_title_ta"] = (
            raw_title.replace("Exercise", "பயிற்சி").replace("Q", "வினா ")
        )
        q["problem_ta"] = _translate_math_text(q.get("problem", ""))
        q["hint_ta"] = _translate_math_text(q.get("hint", ""))
        q["solution_ta"] = _translate_math_text(q.get("solution", ""))
        q["hint_tg"] = f"Tip: {q.get('hint', '')} (Idha step-by-step-aa potta easy-aa answer varum!)"
        q["solution_tg"] = f"Answer epdi vandhudhu-na: {q.get('solution', '')}"

    for idx, ex in enumerate(examples):
        steps = ex.get("steps", [])
        ex["steps_tg"] = [
            s.replace("Given:", "Koduthadhu:")
            .replace("Step ", "Step ")
            .replace("Therefore,", "Adhanaala,")
            .replace("Thus ", "So ")
            for s in steps
        ]
        ex["final_answer_tg"] = f"Final Answer: {ex.get('final_answer', '')}"
