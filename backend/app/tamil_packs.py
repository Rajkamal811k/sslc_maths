"""Tamil translations for per-chapter Concept, Symbols, Formula Mastery, Warm-Up, and Sum Drill."""

CHAPTER_TA_PACKS = {
    1: {
        "concept_ta": {
            "title": "உறவுகளும் சார்புகளும் என்றால் என்ன?",
            "simple_english": "உறவு (Relation) என்பது இரு கணங்களில் உள்ள உறுப்புகளை இணைப்பதாகும். சார்பு (Function) என்பது ஒவ்வொரு உள்ளீட்டிற்கும் (x) ஒரே ஒரு வெளியீட்டை (y) மட்டும் தரும் சிறப்பு உறவாகும்!",
            "real_life_example": "உங்கள் வரிசை எண் (Roll No) → உங்கள் பெயர். ஒரு வரிசை எண்ணிற்கு ஒரே ஒரு மாணவர் மட்டுமே இருப்பார்!",
            "key_takeaways": [
                "A × B என்பது A மற்றும் B கணங்களின் அனைத்து வரிசைச் சோடிகளின் (a, b) கணம்.",
                "உறவு R என்பது A × B-ன் உட்கணம் (R ⊆ A × B).",
                "சார்பில் ஒவ்வொரு உள்ளீட்டிற்கும் ஒரே ஒரு வெளியீடு மட்டுமே இருக்கும்.",
            ],
        },
        "symbols_ta": [
            {"symbol": "A × B", "name": "கார்டீசியன் பெருக்கல்", "read_as": "A கிராஸ் B", "meaning": "a ∈ A, b ∈ B என்ற அனைத்து (a, b) வரிசைச் சோடிகளின் கணம்."},
            {"symbol": "f: A → B", "name": "சார்பு", "read_as": "f என்பது A-லிருந்து B-க்கு", "meaning": "A-ன் ஒவ்வொரு உறுப்பையும் B-ன் ஒரு உறுப்புடன் இணைக்கும் விதி."},
            {"symbol": "n(A)", "name": "ஆதி எண்", "read_as": "n ஆஃப் A", "meaning": "கணம் A-ல் உள்ள உறுப்புகளின் எண்ணிக்கை."},
            {"symbol": "f ∘ g(x)", "name": "சார்புகளின் சேர்ப்பு", "read_as": "f ஆஃப் g ஆஃப் x", "meaning": "முதலில் g(x) கண்டுபிடித்து, பின்னர் f-ல் இடவும்: f(g(x))."},
        ],
        "formula_ta": {
            "formula_title": "கார்டீசியன் பெருக்கல் எண்ணிக்கை",
            "check_question": "கணம் A-ல் 4 சட்டைகளும் B-ல் 3 கால்சட்டைகளும் இருந்தால், எத்தனை ஜோடிகள் n(A × B) உருவாக்கலாம்?",
        },
        "warmup_ta": {
            "mcq_question": "f: A → B என்ற சார்புக்கு எது எப்போதும் உண்மை?",
            "mcq_options": [
                "ஒரு உள்ளீட்டிற்கு இரண்டு வெளியீடுகள் இருக்கலாம்",
                "ஒவ்வொரு உள்ளீட்டிற்கும் ஒரே ஒரு வெளியீடு மட்டுமே இருக்கும்",
                "B-ல் உள்ள அனைத்தும் பயன்பட வேண்டும்",
                "A மற்றும் B சம அளவில் இருக்க வேண்டும்",
            ],
            "nat_question": "n(A) = 3 மற்றும் n(B) = 5 எனில், n(A × B) காண்க.",
        },
    },
    2: {
        "concept_ta": {
            "title": "எண்களும் தொடர்வரிசைகளும்",
            "simple_english": "யூக்ளிடின் வகுத்தல் துணைத் தேற்றம் (a = bq + r) மீதியைத் தருகிறது. கூட்டுத் தொடர்வரிசையில் (A.P.) ஒரே எண்ணை (d) கூட்டுவோம்; பெருக்குத் தொடர்வரிசையில் (G.P.) ஒரே எண்ணால் (r) பெருக்குவோம்!",
            "real_life_example": "தினமும் ₹10, ₹20, ₹30 எனச் சேமிப்பது கூட்டுத் தொடர்வரிசை (d = 10) ஆகும்!",
            "key_takeaways": [
                "a = bq + r, 0 ≤ r < |b|.",
                "கூட்டுத் தொடர்வரிசை (A.P.): tₙ = a + (n - 1)d.",
                "பெருக்குத் தொடர்வரிசை (G.P.): tₙ = a · rⁿ⁻¹.",
            ],
        },
        "symbols_ta": [
            {"symbol": "a = bq + r", "name": "வகுத்தல் துணைத் தேற்றம்", "read_as": "a சமம் b q கூட்டல் r", "meaning": "வகுபடும் எண் = வகுக்கும் எண் × ஈவு + மீதி."},
            {"symbol": "a ≡ b (mod n)", "name": "மட்டு ஒருங்கிசைவு", "read_as": "a என்பது b மட்டு n", "meaning": "a - b என்பது n-ஆல் வகுபடும்."},
            {"symbol": "tₙ", "name": "n-வது உறுப்பு", "read_as": "t n", "meaning": "தொடர்வரிசையில் n-வது இடத்தில் உள்ள எண்."},
            {"symbol": "Sₙ", "name": "n உறுப்புகளின் கூடுதல்", "read_as": "S n", "meaning": "முதல் n உறுப்புகளின் கூட்டுத்தொகை."},
        ],
        "formula_ta": {
            "formula_title": "யூக்ளிட் & தொடர்வரிசை சூத்திரங்கள்",
            "check_question": "34-ஐ 5-ஆல் வகுக்கும்போது கிடைக்கும் மீதி r என்ன?",
        },
        "warmup_ta": {
            "mcq_question": "a = bq + r என்பதில் மீதி r எதைப் பூர்த்தி செய்ய வேண்டும்?",
            "mcq_options": ["r < 0", "0 ≤ r < |b|", "r ≥ b", "r = q"],
            "nat_question": "34-ஐ 5-ஆல் வகுக்கும்போது கிடைக்கும் மீதி r காண்க.",
        },
    },
    3: {
        "concept_ta": {
            "title": "இயற்கணிதம் & இருபடிச் சமன்பாடுகள்",
            "simple_english": "மூன்று மாறிகளில் அமைந்த நேரிய சமன்பாடுகள், பல்லுறுப்புக்கோவைகளின் மீ.பொ.வ (GCD) & மீ.பொ.ம (LCM), வர்க்கமூலம், இருபடிச் சமன்பாடுகள் மற்றும் அணிகள் ஆகியவற்றை எளிதாகத் தீர்க்கலாம்!",
            "real_life_example": "ஒரு பந்தை மேலே எறியும்போது அது செல்லும் வளைவுப் பாதை பரவளையம் (Parabola) ஆகும்!",
            "key_takeaways": [
                "f(x) × g(x) = LCM × GCD.",
                "இருபடிச் சமன்பாடு: x = (-b ± √(b² - 4ac)) / (2a).",
                "மூலங்களின் கூடுதல் α + β = -b/a; பெருக்கல் αβ = c/a.",
            ],
        },
        "symbols_ta": [
            {"symbol": "Δ = b² - 4ac", "name": "தன்மைக்காட்டி", "read_as": "டெல்டா", "meaning": "மூலங்களின் தன்மையைக் கண்டறிய உதவும் மதிப்பு."},
            {"symbol": "Aᵀ", "name": "நிரை நிரல் மாற்று அணி", "read_as": "A டிரான்ஸ்போஸ்", "meaning": "நிரைகளையும் நிரல்களையும் இடமாற்றிய அணி."},
        ],
        "formula_ta": {
            "formula_title": "இருபடிச் சூத்திரம் & அணிகள்",
            "check_question": "x² + 8x - 65 = 0 என்பதன் மூலங்களின் கூடுதல் α + β என்ன?",
        },
        "warmup_ta": {
            "mcq_question": "Δ = b² - 4ac = 0 எனில், மூலங்களின் தன்மை என்ன?",
            "mcq_options": ["மெய் மற்றும் சமமில்லை", "மெய் மற்றும் சமம்", "மெய் மூலங்கள் இல்லை", "கற்பனை"],
            "nat_question": "x² + 7x + 10 = 0 என்பதன் மூலங்களின் பெருக்கல் αβ காண்க.",
        },
    },
    4: {
        "concept_ta": {
            "title": "வடிவியல்: வடிவொத்த முக்கோணங்கள் & தொடுகோடுகள்",
            "simple_english": "ஒரே வடிவமும் சம கோணங்களும் கொண்ட முக்கோணங்கள் வடிவொத்தவை (∼). வட்டத்தின் தொடுகோடு ஆரத்திற்கு எப்போதும் 90° செங்குத்தாக இருக்கும்!",
            "real_life_example": "சாலையைத் தொடும் சைக்கிள் சக்கரம் ஒரு தொடுகோடு (Tangent) ஆகும்!",
            "key_takeaways": [
                "தேல்ஸ் தேற்றம்: DE ∥ BC ⇒ AD/DB = AE/EC.",
                "பிதாகரஸ் தேற்றம்: கர்ணம்² = பக்கம்₁² + பக்கம்₂².",
                "வெளிப்புள்ளியிலிருந்து வரையப்படும் இரு தொடுகோடுகள் சமம்: PA = PB.",
            ],
        },
        "symbols_ta": [
            {"symbol": "∼", "name": "வடிவொத்தது", "read_as": "வடிவொத்தது", "meaning": "சம கோணங்கள் மற்றும் விகிதசமப் பக்கங்கள் கொண்டவை."},
            {"symbol": "⊥", "name": "செங்குத்து", "read_as": "செங்குத்து", "meaning": "90° கோணத்தில் வெட்டும் கோடுகள்."},
        ],
        "formula_ta": {
            "formula_title": "தேல்ஸ், பிதாகரஸ் & தொடுகோடு",
            "check_question": "வட்டத்தின் ஆரம் 5 செ.மீ மற்றும் OP = 13 செ.மீ எனில், தொடுகோட்டின் நீளம் PA என்ன?",
        },
        "warmup_ta": {
            "mcq_question": "எந்தப் பக்கங்கள் செங்கோண முக்கோணத்தை அமைக்கும்?",
            "mcq_options": ["3, 4, 6", "5, 12, 13", "6, 8, 11", "4, 5, 6"],
            "nat_question": "6 செ.மீ மற்றும் 8 செ.மீ பக்கங்கள் கொண்ட செங்கோண முக்கோணத்தின் கர்ணம் காண்க.",
        },
    },
    5: {
        "concept_ta": {
            "title": "ஆயத்தொலை வடிவியல்",
            "simple_english": "(x, y) புள்ளிகளைக் கொண்டு முக்கோணத்தின் பரப்பளவு, கோட்டின் சாய்வு (m), மற்றும் நேர்க்கோட்டின் சமன்பாடுகளைக் காணலாம்!",
            "real_life_example": "45° சாய்தளத்தின் சாய்வு m = tan 45° = 1 ஆகும்!",
            "key_takeaways": [
                "முக்கோணப் பரப்பளவு = 0 ⇔ புள்ளிகள் ஒரு கோடமைந்தவை.",
                "இணைக் கோடுகள்: m₁ = m₂ | செங்குத்துக் கோடுகள்: m₁ · m₂ = -1.",
                "சாய்வு-வெட்டுத்துண்டு வடிவம்: y = mx + c.",
            ],
        },
        "symbols_ta": [
            {"symbol": "m", "name": "சாய்வு", "read_as": "சாய்வு m", "meaning": "(y₂ - y₁)/(x₂ - x₁) = tan θ."},
            {"symbol": "x/a + y/b = 1", "name": "வெட்டுத்துண்டு வடிவம்", "read_as": "x/a + y/b = 1", "meaning": "x-வெட்டுத்துண்டு a மற்றும் y-வெட்டுத்துண்டு b கொண்ட கோடு."},
        ],
        "formula_ta": {
            "formula_title": "சாய்வு & நேர்க்கோடு",
            "check_question": "3x - 7y = 11 என்ற கோட்டின் சாய்வு m என்ன?",
        },
        "warmup_ta": {
            "mcq_question": "மூன்று புள்ளிகள் ஒரு கோடமைந்தவை எனில் முக்கோணத்தின் பரப்பளவு:",
            "mcq_options": ["1", "0", "-1", "வரையறுக்கப்படவில்லை"],
            "nat_question": "(0,0), (4,0), (0,3) உச்சிகள் கொண்ட முக்கோணத்தின் பரப்பளவு காண்க.",
        },
    },
    6: {
        "concept_ta": {
            "title": "முக்கோணவியல்: முற்றொருமைகள் & உயரங்கள்",
            "simple_english": "sin²θ + cos²θ = 1 போன்ற மூன்று அடிப்படை முற்றொருமைகளையும், ஏற்றக்கோணம் / இறக்கக்கோணம் பயன்படுத்தி கோபுரத்தின் உயரத்தையும் கண்டறியலாம்!",
            "real_life_example": "கலங்கரை விளக்கத்தின் உச்சியிலிருந்து கப்பலைப் பார்ப்பது இறக்கக்கோணம் ஆகும்!",
            "key_takeaways": [
                "sin²θ + cos²θ = 1 | 1 + tan²θ = sec²θ | 1 + cot²θ = cosec²θ.",
                "tan θ = எதிர்பக்கம் / அடுத்துள்ள பக்கம்.",
            ],
        },
        "symbols_ta": [
            {"symbol": "θ", "name": "கோணம்", "read_as": "தீட்டா", "meaning": "ஏற்றக்கோணம் அல்லது இறக்கக்கோணம்."},
        ],
        "formula_ta": {
            "formula_title": "முக்கோணவியல் முற்றொருமைகள்",
            "check_question": "(sec θ + tan θ)(sec θ - tan θ) என்பதன் மதிப்பு என்ன?",
        },
        "warmup_ta": {
            "mcq_question": "1 + cot²θ எதற்குச் சமம்?",
            "mcq_options": ["sec²θ", "cosec²θ", "tan²θ", "1 - sin²θ"],
            "nat_question": "sin²30° + cos²30° மதிப்பு காண்க.",
        },
    },
    7: {
        "concept_ta": {
            "title": "அளவியல்: பரப்பளவு & கன அளவு",
            "simple_english": "உருளை, கூம்பு, கோளம், அரைக்கோளம் மற்றும் இடைக்கண்டத்தின் (Frustum) வளைபரப்பு, மொத்தப் புறப்பரப்பு மற்றும் கன அளவுகளைக் கணக்கிடலாம். உருக்கி வார்க்கும்போது கன அளவு மாறாது!",
            "real_life_example": "1 கன மீட்டர் (1 m³) = 1000 லிட்டர்!",
            "key_takeaways": [
                "உருளை: CSA = 2πrh, கன அளவு = πr²h.",
                "கூம்பு: CSA = πrl, கன அளவு = ⅓πr²h.",
                "கோளம்: பரப்பு = 4πr², கன அளவு = ⁴⁄₃πr³.",
            ],
        },
        "symbols_ta": [
            {"symbol": "l", "name": "சாயுயரம்", "read_as": "l", "meaning": "கூம்பின் சாயுயரம் √(r² + h²)."},
        ],
        "formula_ta": {
            "formula_title": "வளைபரப்பு & கன அளவு",
            "check_question": "ஒரு உருளையை நிரப்ப ஒரே ஆரமும் உயரமும் கொண்ட எத்தனை கூம்புகள் தேவை?",
        },
        "warmup_ta": {
            "mcq_question": "r = 7 மீ, h = 24 மீ கொண்ட கூம்பின் சாயுயரம் l என்ன?",
            "mcq_options": ["25 மீ", "31 மீ", "17 மீ", "26 மீ"],
            "nat_question": "அடிப்பரப்பு 250 மீ² மற்றும் உயரம் 2 மீ கொண்ட உருளையின் கன அளவு காண்க.",
        },
    },
    8: {
        "concept_ta": {
            "title": "புள்ளியியலும் நிகழ்தகவும்",
            "simple_english": "திட்ட விலக்கம் (σ) தரவுகளின் பரவலைக் காட்டுகிறது. மாறுபாட்டுக் கெழு (C.V.) குறைவாக இருந்தால் அந்தத் தரவு அதிக நிலைத்தன்மை கொண்டது! நிகழ்தகவு P(E) எப்போதும் 0 முதல் 1 வரை இருக்கும்.",
            "real_life_example": "லீப் ஆண்டில் 53 சனிக்கிழமைகள் வர நிகழ்தகவு 2/7 ஆகும்!",
            "key_takeaways": [
                "வீச்சு R = L - S; திட்ட விலக்கம் σ = √(Σxᵢ²/n - x̄²).",
                "C.V. = (σ / x̄) × 100%.",
                "P(A ∪ B) = P(A) + P(B) - P(A ∩ B).",
            ],
        },
        "symbols_ta": [
            {"symbol": "σ", "name": "திட்ட விலக்கம்", "read_as": "சிக்மா", "meaning": "விலக்க வர்க்கச் சராசரியின் மிகை வர்க்கமூலம்."},
            {"symbol": "P(A ∪ B)", "name": "நிகழ்தகவு கூட்டல் தேற்றம்", "read_as": "P ஆஃப் A அல்லது B", "meaning": "A அல்லது B நிகழ்வதற்கான நிகழ்தகவு."},
        ],
        "formula_ta": {
            "formula_title": "புள்ளியியல் & நிகழ்தகவு",
            "check_question": "P(A) = 0.37, P(B) = 0.42, P(A ∩ B) = 0.09 எனில், P(A ∪ B) என்ன?",
        },
        "warmup_ta": {
            "mcq_question": "ஒரு தரவின் மாறுபாட்டுக் கெழு (C.V.) குறைவாக இருந்தால், அது:",
            "mcq_options": ["அதிக நிலைத்தன்மை கொண்டது", "குறைந்த நிலைத்தன்மை கொண்டது", "பூஜ்ஜியமாகும்", "எதிர்மறையாகும்"],
            "nat_question": "25, 67, 48, 53, 18, 39, 44 ஆகிய தரவின் வீச்சு (Range) காண்க.",
        },
    },
}


CHAPTER_TG_PACKS = {
    1: {
        "concept_tg": {
            "title": "Relations & Functions-na Enna? (Tanglish)",
            "simple_english": "Relation-na rendu group-la irukura items-a pair panradhu. Function-na oru special rule: ovvoru input-kum OREY oru output mattum thaan irukkanum — vending machine button press panna oru snack varum la, adhe mathiri!",
            "real_life_example": "Unga Roll Number → Unga Peru. Oru roll number oru student-ku mattum thaan irukkum, so idhu oru Function!",
            "key_takeaways": [
                "A × B-na Set A-la ulla ellame Set B-la ulla ellame kooda pair aagum.",
                "Relation R-na A × B-oda oru chinna part (subset).",
                "Function-na oru input-ku OREY oru output mattum thaan!",
            ],
        },
    },
    2: {
        "concept_tg": {
            "title": "Numbers & Sequences (Tanglish)",
            "simple_english": "Euclid Lemma (a = bq + r) divide pannumbodhu kidaikira remainder r-a sollum (r eppovume 0 ≤ r < b). A.P.-la same number-a add pannite povom (d); G.P.-la same number-ala multiply pannite povom (r)!",
            "real_life_example": "Daily ₹10, ₹20, ₹30-nu save panradhu A.P. (d = 10); 2, 4, 8, 16-nu double aagradhu G.P. (r = 2)!",
            "key_takeaways": [
                "a = bq + r, remainder r eppovume positive & < |b|.",
                "A.P. nth term: tₙ = a + (n - 1)d.",
                "G.P. nth term: tₙ = a · rⁿ⁻¹.",
            ],
        },
    },
    3: {
        "concept_tg": {
            "title": "Algebra & Quadratic Equations (Tanglish)",
            "simple_english": "x, y-na unknown numbers! Quadratic equation ax² + bx + c = 0-ku 2 answers (roots) irukkum. Δ = b² - 4ac check panna, roots real-aa, equal-aa, illa no real roots-aa nu easy-aa therinjidum!",
            "real_life_example": "Ball-a mela thookki potta adhu pogura U-shape path thaan Parabola!",
            "key_takeaways": [
                "f(x) × g(x) = LCM × GCD.",
                "Roots sum α + β = -b/a; product αβ = c/a.",
                "Matrix-la Rows × Columns order romba mukkiyam!",
            ],
        },
    },
    4: {
        "concept_tg": {
            "title": "Geometry: Similar Triangles & Tangents (Tanglish)",
            "simple_english": "Similar triangles-na shape same-aa irukkum (angles equal), size mattum chinna/perusa irukkum! Circle-a oru point-la mattum thodura line thaan Tangent — adhu radius-ku eppovume 90° perpendicular-aa irukkum!",
            "real_life_example": "Road-a thodura cycle wheel oru Tangent; chinnadha irukura photo-vum adhooda big poster-um Similar!",
            "key_takeaways": [
                "Thales (BPT): DE ∥ BC na AD/DB = AE/EC.",
                "Pythagoras: Hypotenuse² = Side₁² + Side₂².",
                "Veli point P-la irundhu varayira 2 tangents PA = PB equal!",
            ],
        },
    },
    5: {
        "concept_tg": {
            "title": "Coordinate Geometry (Tanglish)",
            "simple_english": "Graph-la (x, y) points vechu triangle area, line-oda steepness (Slope m), and straight line equation ellame easy-aa kandupudikalam! Area = 0 vandha 3 points-um ore straight line-la (collinear) irukku nu artham!",
            "real_life_example": "45° ramp-oda slope m = tan 45° = 1!",
            "key_takeaways": [
                "Collinear points ⇒ Triangle Area = 0.",
                "Parallel lines: m₁ = m₂ | Perpendicular lines: m₁ · m₂ = -1.",
                "Line forms: y = mx + c, x/a + y/b = 1.",
            ],
        },
    },
    6: {
        "concept_tg": {
            "title": "Trigonometry (Tanglish)",
            "simple_english": "sin²θ + cos²θ = 1 thaan base identity! Proof sum-la stuck aana, ellathaiyum sin θ & cos θ-ku mathunga. Mela paartha Angle of Elevation, keela paartha Angle of Depression!",
            "real_life_example": "Lighthouse mela irundhu sea-la irukura ship-a paartha adhu Angle of Depression!",
            "key_takeaways": [
                "sin²θ + cos²θ = 1 | 1 + tan²θ = sec²θ | 1 + cot²θ = cosec²θ.",
                "Height & distance-ku mostly tan θ = Opp / Adj use pannuvom.",
            ],
        },
    },
    7: {
        "concept_tg": {
            "title": "Mensuration: Surface Area & Volume (Tanglish)",
            "simple_english": "C.S.A.-na pakkathu wrapper area mattum (tin label mathiri). T.S.A.-na top & bottom circle-aiyum add pannanum! Oru solid-a melt panni vera shape-aa maathinaalum Volume eppovume maaradhu!",
            "real_life_example": "1 cubic meter (1 m³) = 1000 litres!",
            "key_takeaways": [
                "Cylinder: CSA = 2πrh, Vol = πr²h.",
                "Cone: CSA = πrl, Vol = ⅓πr²h (3 cones = 1 cylinder).",
                "Sphere: Area = 4πr², Vol = ⁴⁄₃πr³.",
            ],
        },
    },
    8: {
        "concept_tg": {
            "title": "Statistics & Probability (Tanglish)",
            "simple_english": "Standard Deviation (σ) data evlo spread aayirukku-nu kaattum. C.V. kammi-aa irundha adhu romba consistent! Probability P(E) eppovume 0 to 1 kulla thaan irukkum!",
            "real_life_example": "Leap year-la 53 Saturdays vara chance = 2/7!",
            "key_takeaways": [
                "Range = L - S; C.V. = (σ / x̄) × 100%.",
                "Ella value-koodavum constant add panna σ maaradhu!",
                "P(A ∪ B) = P(A) + P(B) - P(A ∩ B).",
            ],
        },
    },
}
