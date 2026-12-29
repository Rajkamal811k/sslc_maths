from sqlalchemy.orm import Session
from app.journey_seed import seed_journeys
from app.models.curriculum import Chapter, Question
from app.pdf_questions_seed import PDF_MCQS

SEED_CHAPTERS = [
    {
        "number": 1,
        "title_en": "Relations and Functions",
        "title_ta": "உறவுகளும் சார்புகளும்",
        "description_en": "Cartesian product, relations, functions, representation of functions, and composition of functions.",
        "description_ta": "கார்டீசியன் பெருக்கல், உறவுகள், சார்புகள் மற்றும் சார்புகளின் சேர்ப்பு.",
        "formulas_json": [
            {"name_en": "Cartesian Product Size", "name_ta": "கார்டீசியன் பெருக்கல் எண்ணிக்கை", "formula": "n(A × B) = n(A) × n(B)"},
            {"name_en": "Number of Relations", "name_ta": "உறவுகளின் எண்ணிக்கை", "formula": "2^(p × q) where n(A)=p, n(B)=q"},
        ],
        "questions": [
            {
                "question_text_en": "If n(A × B) = 6 and A = {1, 3}, then n(B) is:",
                "question_text_ta": "n(A × B) = 6 மற்றும் A = {1, 3} எனில், n(B) என்பது:",
                "options_json": ["1", "2", "3", "6"],
                "correct_option": 2,
                "solution_en": "n(A × B) = n(A) × n(B) ⇒ 6 = 2 × n(B) ⇒ n(B) = 3.",
                "solution_ta": "n(A × B) = n(A) × n(B) ⇒ 6 = 2 × n(B) ⇒ n(B) = 3.",
                "topic": "Cartesian Product",
                "difficulty": "easy",
            },
            {
                "question_text_en": "If f(x) = 2x² and g(x) = 1/(3x), then f ∘ g(x) is:",
                "question_text_ta": "f(x) = 2x² மற்றும் g(x) = 1/(3x) எனில், f ∘ g(x) என்பது:",
                "options_json": ["3/(2x²)", "2/(3x²)", "2/(9x²)", "1/(6x²)"],
                "correct_option": 2,
                "solution_en": "f(g(x)) = 2 × (1/(3x))² = 2/(9x²).",
                "solution_ta": "f(g(x)) = 2 × (1/(3x))² = 2/(9x²).",
                "topic": "Composition of Functions",
                "difficulty": "medium",
            },
        ],
    },
    {
        "number": 2,
        "title_en": "Numbers and Sequences",
        "title_ta": "எண்களும் தொடர்வரிசைகளும்",
        "description_en": "Euclid's division lemma, fundamental theorem of arithmetic, modular arithmetic, A.P., and G.P.",
        "description_ta": "யூக்ளிடின் வகுத்தல் துணைத் தேற்றம், கூட்டுத் தொடர்வரிசை மற்றும் பெருக்குத் தொடர்வரிசை.",
        "formulas_json": [
            {"name_en": "nth Term of A.P.", "name_ta": "கூட்டுத் தொடர்வரிசையின் n-வது உறுப்பு", "formula": "t_n = a + (n - 1)d"},
            {"name_en": "Sum of n terms of A.P.", "name_ta": "n உறுப்புகளின் கூடுதல் (A.P.)", "formula": "S_n = (n/2)[2a + (n - 1)d]"},
            {"name_en": "nth Term of G.P.", "name_ta": "பெருக்குத் தொடர்வரிசையின் n-வது உறுப்பு", "formula": "t_n = a r^(n - 1)"},
        ],
        "questions": [
            {
                "question_text_en": "Euclid's division lemma states that for positive integers a and b, there exist unique integers q and r such that a = bq + r, where r satisfies:",
                "question_text_ta": "யூக்ளிடின் வகுத்தல் துணைத் தேற்றத்தின்படி a = bq + r எனில், r-ன் நிபந்தனை:",
                "options_json": ["1 < r < b", "0 < r < b", "0 ≤ r < b", "0 < r ≤ b"],
                "correct_option": 2,
                "solution_en": "By Euclid's division lemma, remainder r satisfies 0 ≤ r < b.",
                "solution_ta": "யூக்ளிடின் வகுத்தல் துணைத் தேற்றத்தின்படி 0 ≤ r < b.",
                "topic": "Euclid's Division Lemma",
                "difficulty": "easy",
            },
            {
                "question_text_en": "In an A.P., the first term is 1 and the common difference is 4. Which of the following will be a term of this A.P.?",
                "question_text_ta": "ஒரு கூட்டுத் தொடர்வரிசையின் முதல் உறுப்பு 1 மற்றும் பொது வித்தியாசம் 4 எனில், கீழ்க்கண்டவற்றுள் எது அதன் உறுப்பாகும்?",
                "options_json": ["4551", "10091", "7881", "13531"],
                "correct_option": 2,
                "solution_en": "Terms have form 1 + 4k, so (term - 1) is divisible by 4. 7881 - 1 = 7880, which is divisible by 4.",
                "solution_ta": "7881 - 1 = 7880 என்பது 4-ஆல் வகுபடும்.",
                "topic": "Arithmetic Progression",
                "difficulty": "medium",
            },
        ],
    },
    {
        "number": 3,
        "title_en": "Algebra",
        "title_ta": "இயற்கணிதம்",
        "description_en": "Linear equations in three variables, GCD and LCM of polynomials, quadratic equations, and matrices.",
        "description_ta": "மூன்று மாறிகளில் அமைந்த நேரிய சமன்பாடுகள், இருபடிச் சமன்பாடுகள் மற்றும் அணிகள்.",
        "formulas_json": [
            {"name_en": "Quadratic Formula", "name_ta": "இருபடிச் சூத்திரம்", "formula": "x = (-b ± √(b² - 4ac)) / (2a)"},
            {"name_en": "Sum & Product of Roots", "name_ta": "மூலங்களின் கூடுதல் மற்றும் பெருக்கல்", "formula": "α + β = -b/a,  αβ = c/a"},
        ],
        "questions": [
            {
                "question_text_en": "The roots of the quadratic equation x² - 5x + 6 = 0 are:",
                "question_text_ta": "x² - 5x + 6 = 0 என்ற இருபடிச் சமன்பாட்டின் மூலங்கள்:",
                "options_json": ["2, 3", "-2, -3", "1, 6", "-1, 6"],
                "correct_option": 0,
                "solution_en": "(x - 2)(x - 3) = 0 ⇒ x = 2 or x = 3.",
                "solution_ta": "(x - 2)(x - 3) = 0 ⇒ x = 2 அல்லது x = 3.",
                "topic": "Quadratic Equations",
                "difficulty": "easy",
            },
        ],
    },
    {
        "number": 4,
        "title_en": "Geometry",
        "title_ta": "வடிவியல்",
        "description_en": "Similar triangles, Thales theorem, angle bisector theorem, Pythagoras theorem, and tangents.",
        "description_ta": "வடிவொத்த முக்கோணங்கள், தேல்ஸ் தேற்றம், பிதாகரஸ் தேற்றம் மற்றும் தொடுகோடுகள்.",
        "formulas_json": [
            {"name_en": "Pythagoras Theorem", "name_ta": "பிதாகரஸ் தேற்றம்", "formula": "AC² = AB² + BC²"},
            {"name_en": "Thales Theorem", "name_ta": "தேல்ஸ் தேற்றம்", "formula": "AD / DB = AE / EC"},
        ],
        "questions": [
            {
                "question_text_en": "A tangent is perpendicular to the radius at the:",
                "question_text_ta": "வட்டத்தின் தொடுகோடும் ஆரமும் செங்குத்தாக வெட்டிக்கொள்ளும் புள்ளி:",
                "options_json": ["Centre", "Point of contact", "Infinity", "Chord"],
                "correct_option": 1,
                "solution_en": "A tangent to a circle is always perpendicular to the radius at the point of contact.",
                "solution_ta": "தொடுகோடு தொடும் புள்ளியில் ஆரத்திற்கு செங்குத்தாக இருக்கும்.",
                "topic": "Tangents",
                "difficulty": "easy",
            },
        ],
    },
    {
        "number": 5,
        "title_en": "Coordinate Geometry",
        "title_ta": "ஆயத்தொலை வடிவியல்",
        "description_en": "Area of a triangle and quadrilateral, slope of a straight line, and equation of a straight line.",
        "description_ta": "முக்கோணம் மற்றும் நாற்கரத்தின் பரப்பு, நேர்க்கோட்டின் சாய்வு மற்றும் சமன்பாடு.",
        "formulas_json": [
            {"name_en": "Slope between two points", "name_ta": "இரு புள்ளிகளுக்கு இடைப்பட்ட சாய்வு", "formula": "m = (y₂ - y₁) / (x₂ - x₁)"},
            {"name_en": "Point-Slope Form", "name_ta": "புள்ளி-சாய்வு வடிவம்", "formula": "y - y₁ = m(x - x₁)"},
        ],
        "questions": [
            {
                "question_text_en": "The slope of the line joining (12, 3) and (4, a) is 1/8. The value of 'a' is:",
                "question_text_ta": "(12, 3) மற்றும் (4, a) ஆகிய புள்ளிகளை இணைக்கும் கோட்டின் சாய்வு 1/8 எனில், 'a'-ன் மதிப்பு:",
                "options_json": ["1", "4", "-5", "2"],
                "correct_option": 3,
                "solution_en": "(a - 3)/(4 - 12) = 1/8 ⇒ (a - 3)/(-8) = 1/8 ⇒ a - 3 = -1 ⇒ a = 2.",
                "solution_ta": "(a - 3)/(-8) = 1/8 ⇒ a - 3 = -1 ⇒ a = 2.",
                "topic": "Slope of a Line",
                "difficulty": "medium",
            },
        ],
    },
    {
        "number": 6,
        "title_en": "Trigonometry",
        "title_ta": "முக்கோணவியல்",
        "description_en": "Trigonometric identities, heights and distances, angles of elevation and depression.",
        "description_ta": "முக்கோணவியல் முற்றொருமைகள், உயரங்களும் தொலைவுகளும்.",
        "formulas_json": [
            {"name_en": "Fundamental Identity", "name_ta": "அடிப்படை முற்றொருமை", "formula": "sin²θ + cos²θ = 1"},
            {"name_en": "Sec-Tan Identity", "name_ta": "Sec-Tan முற்றொருமை", "formula": "1 + tan²θ = sec²θ"},
        ],
        "questions": [
            {
                "question_text_en": "The value of sin²θ + 1/(1 + tan²θ) is equal to:",
                "question_text_ta": "sin²θ + 1/(1 + tan²θ) -ன் மதிப்பு:",
                "options_json": ["tan²θ", "1", "cot²θ", "0"],
                "correct_option": 1,
                "solution_en": "1/(1 + tan²θ) = 1/sec²θ = cos²θ. So sin²θ + cos²θ = 1.",
                "solution_ta": "1/(1 + tan²θ) = cos²θ. எனவே sin²θ + cos²θ = 1.",
                "topic": "Trigonometric Identities",
                "difficulty": "easy",
            },
        ],
    },
    {
        "number": 7,
        "title_en": "Mensuration",
        "title_ta": "அளவியல்",
        "description_en": "Surface area and volume of cylinder, cone, sphere, hemisphere, and frustum.",
        "description_ta": "உருளை, கூம்பு, கோளம், அரைக்கோளம் ஆகியவற்றின் புறப்பரப்பளவு மற்றும் கன அளவு.",
        "formulas_json": [
            {"name_en": "Volume of Cone", "name_ta": "கூம்பின் கன அளவு", "formula": "V = (1/3)πr²h"},
            {"name_en": "TSA of Cylinder", "name_ta": "உருளையின் மொத்தப் புறப்பரப்பு", "formula": "TSA = 2πr(h + r)"},
        ],
        "questions": [
            {
                "question_text_en": "The curved surface area of a right circular cone of height 15 cm and base diameter 16 cm is:",
                "question_text_ta": "உயரம் 15 செ.மீ மற்றும் அடிவிட்டம் 16 செ.மீ கொண்ட நேர்வட்டக் கூம்பின் வளைபரப்பு:",
                "options_json": ["60π cm²", "68π cm²", "120π cm²", "136π cm²"],
                "correct_option": 3,
                "solution_en": "r = 8, h = 15 ⇒ l = √(8² + 15²) = 17. CSA = πrl = π × 8 × 17 = 136π cm².",
                "solution_ta": "r = 8, h = 15 ⇒ l = 17. வளைபரப்பு = πrl = 136π செ.மீ².",
                "topic": "Surface Area of Cone",
                "difficulty": "medium",
            },
        ],
    },
    {
        "number": 8,
        "title_en": "Statistics and Probability",
        "title_ta": "புள்ளியியலும் நிகழ்தகவும்",
        "description_en": "Measures of dispersion, standard deviation, coefficient of variation, and probability.",
        "description_ta": "பரவல் அளவைகள், திட்ட விலக்கம் மற்றும் நிகழ்தகவு.",
        "formulas_json": [
            {"name_en": "Probability", "name_ta": "நிகழ்தகவு", "formula": "P(A) = n(A) / n(S)"},
            {"name_en": "Addition Theorem", "name_ta": "கூட்டல் தேற்றம்", "formula": "P(A ∪ B) = P(A) + P(B) - P(A ∩ B)"},
        ],
        "questions": [
            {
                "question_text_en": "The probability of getting a job for a person is x/3. If the probability of not getting the job is 2/3, then the value of x is:",
                "question_text_ta": "ஒரு நபருக்கு வேலை கிடைப்பதற்கான நிகழ்தகவு x/3, கிடைக்காமல் இருப்பதற்கான நிகழ்தகவு 2/3 எனில், x-ன் மதிப்பு:",
                "options_json": ["2", "1", "3", "1.5"],
                "correct_option": 1,
                "solution_en": "P(E) + P(not E) = 1 ⇒ x/3 + 2/3 = 1 ⇒ x = 1.",
                "solution_ta": "x/3 + 2/3 = 1 ⇒ x = 1.",
                "topic": "Probability",
                "difficulty": "easy",
            },
        ],
    },
]


def seed_curriculum(db: Session) -> dict[str, int]:
    """Idempotently seed TN 10th Standard Maths chapters and sample questions."""
    chapters_created = 0
    questions_created = 0

    for item in SEED_CHAPTERS:
        chapter = db.query(Chapter).filter(Chapter.number == item["number"]).first()
        if not chapter:
            chapter = Chapter(
                number=item["number"],
                title_en=item["title_en"],
                title_ta=item["title_ta"],
                description_en=item["description_en"],
                description_ta=item["description_ta"],
                formulas_json=item["formulas_json"],
                is_published=True,
            )
            db.add(chapter)
            db.flush()
            chapters_created += 1

        # Sync exact PDF MCQs for this chapter (replace old sample/mock questions)
        pdf_list = PDF_MCQS.get(item["number"], [])
        pdf_texts = {q_text for _, q_text, _, _, _ in pdf_list}
        existing_qs = db.query(Question).filter(Question.chapter_id == chapter.id).all()
        for eq in existing_qs:
            if eq.question_text_en not in pdf_texts:
                db.delete(eq)

        existing_map = {
            eq.question_text_en: eq
            for eq in existing_qs
            if eq.question_text_en in pdf_texts
        }
        for _, q_text, opts, corr, topic in pdf_list:
            if q_text in existing_map:
                eq = existing_map[q_text]
                eq.options_json = opts
                eq.correct_option = corr
                eq.topic = topic
                eq.is_verified = True
                eq.is_published = True
            else:
                db.add(
                    Question(
                        chapter_id=chapter.id,
                        question_text_en=q_text,
                        question_text_ta="",
                        options_json=opts,
                        correct_option=corr,
                        solution_en=f"Official textbook answer: {opts[corr]}",
                        solution_ta="",
                        topic=topic,
                        difficulty="medium",
                        is_verified=True,
                        is_published=True,
                    )
                )
                questions_created += 1

    db.commit()
    journeys_seeded = seed_journeys(db)
    return {
        "chapters_created": chapters_created,
        "questions_created": questions_created,
        "journeys_seeded": journeys_seeded,
    }
