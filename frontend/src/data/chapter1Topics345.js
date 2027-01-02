// Prerequisites, Bite-Sized Step 1 Tasks, and Reflection Checks
// for Chapter 1 Topics 1.3 (Functions), 1.4 (Types of Functions), and 1.5 (Composition of Functions)

const makeTopicPrereq = (badge, title, intro, sections, questions) => ({
  badge,
  page1Title: title,
  intro,
  sections,
  questions,
});

// Shared Q&A building blocks (reused cleanly across related problems)
const SEC_FUNCTION_RULE = {
  heading: {
    en: "When is a Relation a Function?",
    ta: "ஒரு உறவு எப்போது சார்பு (Function) ஆகும்?",
    tg: "Relation eppodhu Function aagum?",
  },
  body: {
    en: "Every input in X must have ONLY ONE output in Y — no input can be left out, and no input can have 2 outputs!",
    ta: "X-ல் உள்ள ஒவ்வொரு உள்ளீட்டிற்கும் Y-ல் ஒரே ஒரு வெளியீடு மட்டுமே இருக்க வேண்டும்!",
    tg: "X-la irukura OVVORU input-kum Y-la OREY oru output mattum irukkanum! Yaarum miss aaga koodadhu, rendu arrow poga koodadhu!",
  },
  example: {
    en: "✓ (1, 2), (2, 4) → Function!  ✗ (1, 2), (1, 4) → NOT a function (1 has 2 outputs!).",
    ta: "✓ (1, 2), (2, 4) → சார்பு!  ✗ (1, 2), (1, 4) → சார்பு அல்ல.",
    tg: "✓ (1, 2), (2, 4) → Function!  ✗ (1, 2), (1, 4) → Function illa (1-ku 2 outputs!).",
  },
};

const SEC_DOMAIN_CODOMAIN_RANGE = {
  heading: {
    en: "What is Domain vs Co-domain vs Range?",
    ta: "மதிப்பகம், துணை மதிப்பகம், வீச்சகம் என்றால் என்ன?",
    tg: "Domain, Co-domain & Range na Enna?",
  },
  body: {
    en: "• Domain = ALL inputs (X).\n• Co-domain = ALL items in target set (Y).\n• Range = ONLY the items in Y that actually got an arrow!",
    ta: "• மதிப்பகம் (Domain) = X.\n• துணை மதிப்பகம் (Co-domain) = முழு Y.\n• வீச்சகம் (Range) = அம்பு பெற்ற Y உறுப்புகள் மட்டும்.",
    tg: "• Domain = ella inputs (X).\n• Co-domain = target set (Y) full-aa.\n• Range = arrow vandhu serndha Y items mattum!",
  },
  example: {
    en: "X={1,2}, Y={2,4,6}, R={(1,2),(2,4)} → Domain={1,2}, Co-domain={2,4,6}, Range={2,4}.",
    ta: "Domain={1,2}, Co-domain={2,4,6}, Range={2,4}.",
    tg: "Domain={1,2}, Co-domain={2,4,6}, Range={2,4}.",
  },
};

const SEC_VERTICAL_LINE = {
  heading: {
    en: "What is the Vertical Line Test?",
    ta: "குத்துக்கோட்டுச் சோதனை (Vertical Line Test) என்றால் என்ன?",
    tg: "Vertical Line Test na Enna?",
  },
  body: {
    en: "Draw a vertical line (top to bottom) anywhere on the graph. If it cuts the curve at MOST ONCE, it IS a function. If it cuts 2 or more times, it is NOT a function!",
    ta: "வரைபடத்தில் குத்துக்கோடு வரைந்தால், அது வளைவரையை அதிகபட்சம் 1 புள்ளியில் வெட்டினால் மட்டுமே சார்பு!",
    tg: "Graph mela top-to-bottom vertical line podunga. Curve-a 1 time mattum cut panna Function! 2+ times cut panna Function illa!",
  },
  example: {
    en: "A circle gets cut twice by a vertical line → NOT a function. A straight slant line gets cut once → Function!",
    ta: "வட்டம் 2 முறை வெட்டுபடும் → சார்பு அல்ல. நேர்க்கோடு 1 முறை → சார்பு!",
    tg: "Circle 2 times cut aagum → Function illa. Line 1 time → Function!",
  },
};

const SEC_ONE_ONE_ONTO = {
  heading: {
    en: "What is One-One vs Many-One?",
    ta: "ஒன்றுக்கொன்றான சார்பு (One-One) vs பலவற்றுள் ஒன்று (Many-One)?",
    tg: "One-One vs Many-One na Enna?",
  },
  body: {
    en: "• One-One: Different inputs ALWAYS give different outputs (no two inputs share an output).\n• Many-One: Two or more inputs point to the SAME output.",
    ta: "• ஒன்றுக்கொன்றான சார்பு: வெவ்வேறு உள்ளீடுகளுக்கு வெவ்வேறு வெளியீடுகள்.\n• பலவற்றுள் ஒன்று: இரண்டு உள்ளீடுகளுக்கு ஒரே வெளியீடு.",
    tg: "• One-One: Vera vera inputs-ku vera vera outputs.\n• Many-One: 2+ inputs ore output-ku pogum.",
  },
  example: {
    en: "f(1)=2, f(2)=4 → One-One.  f(1)=5, f(-1)=5 → Many-One.",
    ta: "f(1)=2, f(2)=4 → One-One.  f(1)=5, f(-1)=5 → Many-One.",
    tg: "f(1)=2, f(2)=4 → One-One.  f(1)=5, f(-1)=5 → Many-One.",
  },
};

const SEC_ONTO_INTO = {
  heading: {
    en: "What is Onto vs Into (and Bijective)?",
    ta: "மேல் சார்பு (Onto) vs உட்சார்பு (Into) & இருபுறச் சார்பு (Bijective)?",
    tg: "Onto vs Into & Bijective na Enna?",
  },
  body: {
    en: "• Onto: Range = Co-domain (NO item in B is left empty!).\n• Into: At least ONE item in B is left unused.\n• Bijective = BOTH One-One AND Onto!",
    ta: "• மேல் சார்பு (Onto): வீச்சகம் = துணை மதிப்பகம்.\n• உட்சார்பு (Into): B-ல் குறைந்தது ஒரு உறுப்பு மீதமுள்ளது.\n• இருபுறச் சார்பு (Bijective) = One-One + Onto.",
    tg: "• Onto: Range = Co-domain (B-la yaarum empty illa!).\n• Into: B-la atleast oru item unused.\n• Bijective = One-One + Onto rendume!",
  },
  example: {
    en: "B={4,5,6,7} & Range={4,5,6} → 7 is unused → Into (Not Onto).",
    ta: "B={4,5,6,7}, வீச்சகம்={4,5,6} → 7 மீதமுள்ளது → உட்சார்பு (Into).",
    tg: "B={4,5,6,7}, Range={4,5,6} → 7 unused → Into (Not Onto).",
  },
};

const SEC_PIECEWISE = {
  heading: {
    en: "How do Piecewise Functions work?",
    ta: "துண்டு வாரியான சார்பு (Piecewise Function) எவ்வாறு செயல்படுகிறது?",
    tg: "Piecewise Function epdi work aagum?",
  },
  body: {
    en: "Check WHICH interval (condition) your x falls into FIRST, then use ONLY that formula!",
    ta: "முதலில் x எந்த நிபந்தனையில் (interval) வருகிறது எனப் பார்த்து, அந்தச் சூத்திரத்தை மட்டும் பயன்படுத்தவும்!",
    tg: "Modhalla unga x endha condition-la varudhu nu paarunga, apparam ANDHA formula mattum use pannunga!",
  },
  example: {
    en: "If f(x) = 3x - 2 when x ≥ 3, then for x = 4 (since 4 ≥ 3): f(4) = 3(4) - 2 = 10.",
    ta: "x = 4 (4 ≥ 3) எனில் f(4) = 3(4) - 2 = 10.",
    tg: "x = 4 (4 ≥ 3) na f(4) = 3(4) - 2 = 10.",
  },
};

const SEC_COMPOSITION = {
  heading: {
    en: "What is (f ∘ g)(x)?",
    ta: "(f ∘ g)(x) என்றால் என்ன?",
    tg: "(f ∘ g)(x) na Enna?",
  },
  body: {
    en: "(f ∘ g)(x) = f(g(x))! Always start from the RIGHT: find g(x) FIRST, then plug that whole result into f( )!",
    ta: "(f ∘ g)(x) = f(g(x))! முதலில் வலதுபுறம் உள்ள g(x) கண்டுபிடித்து, அதை f-க்குள் இடவும்!",
    tg: "(f ∘ g)(x) = f(g(x))! Eppodhume RIGHT side-la irundhu start pannunga: modhalla g(x), adha apdiye f( ) kulla podunga!",
  },
  example: {
    en: "f(x)=2x+1, g(x)=x² → (f∘g)(x) = f(x²) = 2(x²)+1 = 2x²+1.",
    ta: "f(x)=2x+1, g(x)=x² → f(g(x)) = 2x²+1.",
    tg: "f(x)=2x+1, g(x)=x² → f(g(x)) = 2x²+1.",
  },
};

// Reusable 1-mark MCQ pools per topic
const Q_FUNC_POOL = [
  {
    id: "fn-q1",
    prompt: { en: "1. In a function, how many outputs can ONE input have?", ta: "1. ஒரு சார்பில், ஒரு உள்ளீட்டிற்கு எத்தனை வெளியீடுகள் இருக்கலாம்?", tg: "1. Oru function-la, oru input-ku ethana outputs irukkalaam?" },
    options: ["Only 1 output","2 or more outputs","None of the above","All of the above"],
    correct: 0,
    hint: { en: "Each input must have a UNIQUE (single) output!", ta: "ஒரே ஒரு வெளியீடு மட்டுமே!", tg: "OREY oru output mattum!" },
    explain: { en: "Yes! Exactly 1 output per input.", ta: "சரி! ஒரே ஒரு வெளியீடு.", tg: "Super! Only 1 output." },
  },
  {
    id: "fn-q2",
    prompt: { en: "2. Is {(1, 2), (1, 4), (2, 6)} a function?", ta: "2. {(1, 2), (1, 4), (2, 6)} ஒரு சார்பா?", tg: "2. {(1, 2), (1, 4), (2, 6)} function-aa?" },
    options: ["Yes","No, because 1 has two outputs (2 and 4)","Always true for all sets/values","False, order or condition fails"],
    correct: 1,
    hint: { en: "Look at input 1: it goes to both 2 and 4!", ta: "1-க்கு 2 மற்றும் 4 என இரு வெளியீடுகள் உள்ளன!", tg: "1-ku 2 & 4 nu rendu outputs irukku!" },
    explain: { en: "Right! Not a function.", ta: "சரி! சார்பு அல்ல.", tg: "Correct! Function illa." },
  },
  {
    id: "fn-q3",
    prompt: { en: "3. If X = {1, 2, 3}, Y = {4, 5, 6}, f = {(1, 4), (2, 5), (3, 5)}, is f a function?", ta: "3. f = {(1, 4), (2, 5), (3, 5)} ஒரு சார்பா?", tg: "3. f = {(1, 4), (2, 5), (3, 5)} function-aa?" },
    options: ["Yes (each input has 1 output)","No (2 and 3 share 5)","Always true for all sets/values","False, order or condition fails"],
    correct: 0,
    hint: { en: "Two inputs CAN share an output; one input just can't have 2 outputs!", ta: "இரு உள்ளீடுகள் ஒரே வெளியீட்டைப் பெறலாம்!", tg: "Rendu inputs ore output-ku pogalaam — adhu function dhaan!" },
    explain: { en: "Spot on! Every input in X has exactly 1 output.", ta: "சரி! இது சார்பு.", tg: "Super! Function dhaan." },
  },
  {
    id: "fn-q4",
    prompt: { en: "4. In f = {(1, 2), (2, 4)} from X = {1, 2} to Y = {2, 4, 6}, what is the Co-domain?", ta: "4. இதில் துணை மதிப்பகம் (Co-domain) எது?", tg: "4. Idhula Co-domain edhu?" },
    options: ["{2, 4}","{2, 4, 6}","∅ (Empty set)","{0}"],
    correct: 1,
    hint: { en: "Co-domain = the ENTIRE target set Y!", ta: "துணை மதிப்பகம் = முழு Y!", tg: "Co-domain = full Y set!" },
    explain: { en: "Yes! Co-domain = {2, 4, 6}, Range = {2, 4}.", ta: "சரி! {2, 4, 6}.", tg: "Super! {2, 4, 6}." },
  },
];

const Q_TYPES_POOL = [
  {
    id: "tp-q1",
    prompt: { en: "1. Which function gives a DIFFERENT output for every different input?", ta: "1. வெவ்வேறு உள்ளீடுகளுக்கு வெவ்வேறு வெளியீடுகள் தரும் சார்பு எது?", tg: "1. Vera vera inputs-ku vera vera outputs tharra function edhu?" },
    options: ["One-One (Injective)","Many-One","Onto (Surjective)","Into (Not Onto)"],
    correct: 0,
    hint: { en: "One input → one unique output.", ta: "ஒன்றுக்கொன்றான சார்பு!", tg: "One-One!" },
    explain: { en: "Yes! One-One.", ta: "சரி! ஒன்றுக்கொன்றான சார்பு.", tg: "Super! One-One." },
  },
  {
    id: "tp-q2",
    prompt: { en: "2. If Range = Co-domain, what is the function called?", ta: "2. வீச்சகம் = துணை மதிப்பகம் எனில் அது என்ன சார்பு?", tg: "2. Range = Co-domain na adhu enna function?" },
    options: ["Into","Onto (Surjective)","One-One (Injective)","Many-One"],
    correct: 1,
    hint: { en: "Every element in B is covered!", ta: "B-ன் அனைத்து உறுப்புகளும் பயன்படுகின்றன!", tg: "B-la ellaame use aayiduchu → Onto!" },
    explain: { en: "Correct! Onto.", ta: "சரி! மேல் சார்பு (Onto).", tg: "Correct! Onto." },
  },
  {
    id: "tp-q3",
    prompt: { en: "3. If f: A → B has an unused item in B, it is:", ta: "3. B-ல் ஒரு உறுப்பு மீதமிருந்தால் அது:", tg: "3. B-la oru item unused-aa irundha adhu:" },
    options: ["Onto","Into (Not Onto)","One-One (Injective)","Many-One"],
    correct: 1,
    hint: { en: "Range is strictly smaller than Co-domain → Into.", ta: "உட்சார்பு (Into).", tg: "Into!" },
    explain: { en: "Right! Into.", ta: "சரி! உட்சார்பு.", tg: "Super! Into." },
  },
  {
    id: "tp-q4",
    prompt: { en: "4. A function that is BOTH One-One AND Onto is called:", ta: "4. ஒன்றுக்கொன்றான மற்றும் மேல் சார்பு இரண்டும் கொண்டது:", tg: "4. One-One + Onto rendume irundha adhu:" },
    options: ["Constant","Bijective","One-One (Injective)","Many-One"],
    correct: 1,
    hint: { en: "'Bi-' means two (both One-One and Onto)!", ta: "இருபுறச் சார்பு (Bijective)!", tg: "Bijective!" },
    explain: { en: "Nailed it! Bijective.", ta: "சூப்பர்! இருபுறச் சார்பு.", tg: "Kalakkitinga! Bijective." },
  },
];

const Q_COMP_POOL = [
  {
    id: "cp-q1",
    prompt: { en: "1. What does (f ∘ g)(x) mean?", ta: "1. (f ∘ g)(x) என்றால் என்ன?", tg: "1. (f ∘ g)(x) na enna?" },
    options: ["f(g(x)) — do g first","g(f(x)) — do f first","0","x"],
    correct: 0,
    hint: { en: "Always start from the inner/right function g!", ta: "வலதுபுறம் உள்ள g முதலில்!", tg: "Right side-la irukura g dhaan first!" },
    explain: { en: "Yes! f(g(x)).", ta: "சரி! f(g(x)).", tg: "Super! f(g(x))." },
  },
  {
    id: "cp-q2",
    prompt: { en: "2. If f(x) = x + 2 and g(x) = 3x, what is f(g(1))?", ta: "2. f(x) = x + 2, g(x) = 3x எனில் f(g(1)) என்ன?", tg: "2. f(x) = x + 2, g(x) = 3x na f(g(1)) enna?" },
    options: ["5","9","6","4"],
    correct: 0,
    hint: { en: "g(1) = 3(1) = 3, then f(3) = 3 + 2.", ta: "g(1) = 3 → f(3) = 5.", tg: "g(1) = 3 → f(3) = 5." },
    explain: { en: "Correct! 5.", ta: "சரி! 5.", tg: "Correct! 5." },
  },
  {
    id: "cp-q3",
    prompt: { en: "3. From the same f(x) = x + 2 and g(x) = 3x, what is g(f(1))?", ta: "3. g(f(1)) என்ன?", tg: "3. g(f(1)) enna?" },
    options: ["5","9","6","4"],
    correct: 1,
    hint: { en: "f(1) = 1 + 2 = 3, then g(3) = 3(3).", ta: "f(1) = 3 → g(3) = 9.", tg: "f(1) = 3 → g(3) = 9." },
    explain: { en: "Spot on! 9 (so f ∘ g ≠ g ∘ f!).", ta: "சரி! 9.", tg: "Super! 9." },
  },
  {
    id: "cp-q4",
    prompt: { en: "4. Is (f ∘ g) ∘ h ALWAYS equal to f ∘ (g ∘ h)?", ta: "4. (f ∘ g) ∘ h = f ∘ (g ∘ h) எப்போதும் சமமா?", tg: "4. (f ∘ g) ∘ h = f ∘ (g ∘ h) eppodhume equal-aa?" },
    options: ["Yes (Associative property)","No","Always true for all sets/values","False, order or condition fails"],
    correct: 0,
    hint: { en: "Composition of functions is associative!", ta: "சார்புகளின் சேர்ப்புப் பண்பு எப்போதும் உண்மை!", tg: "Associative property eppodhume true!" },
    explain: { en: "Yes! Always true.", ta: "சரி! எப்போதும் உண்மை.", tg: "Super! Always true." },
  },
];

// Specific bite-sized tasks & reflection questions for every problem in 1.3, 1.4, 1.5
const TOPIC_345_SPECS = {
  // === 1.3 FUNCTIONS ===
  "example-5": {
    topic: "func",
    title: "Example 1.6: Function, Domain, Co-domain & Range",
    bite: [
      {
        id: "ex5-b1",
        type: "mcq",
        partLabel: { en: "Part 1 • Is R a Function?", ta: "பகுதி 1 • R சார்பா?", tg: "Part 1 • R Function-aa?" },
        prompt: { en: "X={1,2,3,4}, R={(1,2),(2,4),(3,6),(4,8)}. Does every x in X have exactly ONE output?", ta: "X-ன் ஒவ்வொரு உறுப்பிற்கும் ஒரே ஒரு வெளியீடு உள்ளதா?", tg: "X-la irukura ovvoru item-kum OREY output irukkaa?" },
        options: ["Yes, so R is a function!","No","Yes, every input has 1 output","No, one input has 2 outputs"],
        correct: 0,
        hint: { en: "1→2, 2→4, 3→6, 4→8: each has 1 output.", ta: "அனைத்திற்கும் 1 வெளியீடு உள்ளது.", tg: "Ellathukum 1 output irukku." },
        explain: { en: "Yes! R is a function.", ta: "சரி! R ஒரு சார்பு.", tg: "Super! R function dhaan." },
      },
      {
        id: "ex5-b2",
        type: "match",
        partLabel: { en: "Part 2 • Match Domain, Co-domain, Range", ta: "பகுதி 2 • மதிப்பகம், வீச்சகம் பொருத்துக", tg: "Part 2 • Match Pannunga" },
        prompt: { en: "Y = {2, 4, 6, 8, 10}, R = {(1,2),(2,4),(3,6),(4,8)}. Match:", ta: "சரியானவற்றைப் பொருத்துக:", tg: "Match pannunga:" },
        pairs: [
          { left: "Domain", right: "{1, 2, 3, 4}" },
          { left: "Co-domain", right: "{2, 4, 6, 8, 10}" },
          { left: "Range", right: "{2, 4, 6, 8}" },
        ],
        explain: { en: "Awesome! 10 is in Co-domain but not Range.", ta: "அருமை! 10 வீச்சகத்தில் இல்லை.", tg: "Super! 10 Range-la illa." },
      },
    ],
    reflect: [
      { id: "r-ex5-1", conceptTag: "Range vs Co-domain", prompt: { en: "If X={1,2}, Y={5,6,7} and f={(1,5),(2,6)}, what is the Range?", ta: "X={1,2}, Y={5,6,7}, f={(1,5),(2,6)} எனில் வீச்சகம்?", tg: "f={(1,5),(2,6)} na Range enna?" }, options: ["{5, 6}","{5, 6, 7}","∅ (Empty set)","{0}"], correct: 0, hint: { en: "7 has no arrow!", ta: "7-க்கு அம்பு இல்லை!", tg: "7-ku arrow illa!" }, explain: { en: "Yes! {5, 6}.", ta: "சரி! {5, 6}.", tg: "Super! {5, 6}." } },
    ],
  },
  "example-6": {
    topic: "func",
    title: "Example 1.7: f(x) = x² - 2",
    bite: [
      { id: "ex6-b1", type: "fill", partLabel: { en: "Evaluate f(-2)", ta: "f(-2) காண்க", tg: "f(-2) Find" }, prompt: { en: "f(x) = x² - 2. Plug x = -2: (-2)² - 2 = 4 - 2 =", ta: "f(-2) = (-2)² - 2 =", tg: "f(-2) = (-2)² - 2 =" }, prefix: "f(-2) = ", answer: "2", hint: { en: "(-2)² = +4, then 4 - 2.", ta: "4 - 2 = 2.", tg: "4 - 2 = 2." }, explain: { en: "Yes! f(-2) = 2.", ta: "சரி! 2.", tg: "Super! 2." } },
      { id: "ex6-b2", type: "mcq", partLabel: { en: "Is f a function?", ta: "f ஒரு சார்பா?", tg: "f Function-aa?" }, prompt: { en: "f = {(-2, 2), (-1, -1), (0, -2), (3, 7)}. Is f a function?", ta: "f ஒரு சார்பா?", tg: "f function-aa?" }, options: ["Yes, each x has 1 unique y","No","Always true for all sets/values","False, order or condition fails"], correct: 0, hint: { en: "Inputs -2, -1, 0, 3 each have 1 output.", ta: "ஒவ்வொரு x-க்கும் 1 வெளியீடு.", tg: "Ovvoru x-kum 1 output." }, explain: { en: "Right! Yes.", ta: "சரி! ஆம்.", tg: "Super! Yes." } },
    ],
    reflect: [
      { id: "r-ex6-1", conceptTag: "Plug In", prompt: { en: "If g(x) = x² - 1, what is g(-3)?", ta: "g(x) = x² - 1 எனில் g(-3) என்ன?", tg: "g(x) = x² - 1 na g(-3) enna?" }, options: ["8","-10","9","7"], correct: 0, hint: { en: "(-3)² = 9, 9 - 1 = 8.", ta: "9 - 1 = 8.", tg: "9 - 1 = 8." }, explain: { en: "Yes! 8.", ta: "சரி! 8.", tg: "Super! 8." } },
    ],
  },
  "example-7": {
    topic: "func",
    title: "Example 1.8: Identifying Functions",
    bite: [
      { id: "ex7-b1", type: "match", partLabel: { en: "Match R₁, R₂, R₃", ta: "R₁, R₂, R₃ பொருத்துக", tg: "Match R₁, R₂, R₃" }, prompt: { en: "X = {-5, 1, 3, 4}. Match each relation:", ta: "சரியானவற்றைப் பொருத்துக:", tg: "Match pannunga:" }, pairs: [{ left: "R₁ (3 is missing!)", right: "Not a function" }, { left: "R₂ (all 4 used once)", right: "Function ✓" }, { left: "R₃ (1 has two outputs)", right: "Not a function (2 arrows)" }], explain: { en: "Only R₂ is a function!", ta: "R₂ மட்டுமே சார்பு!", tg: "R₂ mattum dhaan function!" } },
    ],
    reflect: [
      { id: "r-ex7-1", conceptTag: "All Inputs", prompt: { en: "If X={1,2,3} and R={(1,a),(2,b)} (3 is missing), is R a function?", ta: "3-க்கு வெளியீடு இல்லையெனில் R சார்பா?", tg: "3 miss aana R function-aa?" }, options: ["Yes","No, 3 has no image","Always true for all sets/values","False, order or condition fails"], correct: 1, hint: { en: "Every element in X must have an image!", ta: "X-ன் அனைத்து உறுப்புகளுக்கும் நிழல் இருக்க வேண்டும்.", tg: "X-la yaarum miss aaga koodadhu!" }, explain: { en: "Correct! Not a function.", ta: "சரி! சார்பு அல்ல.", tg: "Correct! Function illa." } },
    ],
  },
  "example-8": {
    topic: "func",
    title: "Example 1.9: f(1), f(x+1), f(x)+f(1)",
    bite: [
      { id: "ex8-b1", type: "fill", partLabel: { en: "Part (i) • Find f(1)", ta: "பகுதி (i) • f(1) காண்க", tg: "Part (i) • f(1)" }, prompt: { en: "f(x) = 2x - x². Find f(1) = 2(1) - 1² =", ta: "f(1) = 2(1) - 1² =", tg: "f(1) = 2(1) - 1² =" }, prefix: "f(1) = ", answer: "1", hint: { en: "2 - 1 = 1.", ta: "2 - 1 = 1.", tg: "2 - 1 = 1." }, explain: { en: "Yes! f(1) = 1.", ta: "சரி! 1.", tg: "Super! 1." } },
      { id: "ex8-b2", type: "mcq", partLabel: { en: "Part (ii) • f(x + 1)", ta: "பகுதி (ii) • f(x + 1)", tg: "Part (ii) • f(x + 1)" }, prompt: { en: "Replace x with (x + 1) in 2x - x²: 2(x+1) - (x+1)² =", ta: "2(x+1) - (x+1)² சுருக்கினால்:", tg: "2(x+1) - (x+1)² =" }, options: ["1 - x²","x² + 1","1 + x²","0"], correct: 0, hint: { en: "2x + 2 - (x² + 2x + 1) = 1 - x².", ta: "2x + 2 - x² - 2x - 1 = 1 - x².", tg: "2x+2 - x²-2x-1 = 1 - x²." }, explain: { en: "Spot on! 1 - x².", ta: "சரி! 1 - x².", tg: "Super! 1 - x²." } },
    ],
    reflect: [
      { id: "r-ex8-1", conceptTag: "f(x+1)", prompt: { en: "If f(x) = 3x, what is f(x + 1)?", ta: "f(x) = 3x எனில் f(x + 1) என்ன?", tg: "f(x) = 3x na f(x + 1) enna?" }, options: ["3x + 1","3x + 3","3x - 1","0"], correct: 1, hint: { en: "3(x + 1) = 3x + 3.", ta: "3(x + 1) = 3x + 3.", tg: "3(x + 1) = 3x + 3." }, explain: { en: "Yes! 3x + 3.", ta: "சரி! 3x + 3.", tg: "Super! 3x + 3." } },
    ],
  },
  "example-9": {
    topic: "func",
    title: "Example 1.10: Vertical Line Test",
    bite: [
      { id: "ex9-b1", type: "mcq", partLabel: { en: "Vertical Line Rule", ta: "குத்துக்கோட்டு விதி", tg: "Vertical Line Rule" }, prompt: { en: "If a vertical line cuts a graph at 2 points, is it a function?", ta: "குத்துக்கோடு 2 புள்ளிகளில் வெட்டினால் அது சார்பா?", tg: "Vertical line 2 points-la cut panna function-aa?" }, options: ["Yes","No (1 input would have 2 outputs!)","Always true for all sets/values","False, order or condition fails"], correct: 1, hint: { en: "At most 1 cut = function!", ta: "அதிகபட்சம் 1 வெட்டு = சார்பு!", tg: "1 cut mattum dhaan function!" }, explain: { en: "Right! Figs (b) & (d) are functions; (a) & (c) are not.", ta: "சரி! (b), (d) சார்புகள்.", tg: "Super! (b) & (d) functions." } },
    ],
    reflect: [
      { id: "r-ex9-1", conceptTag: "Graph Test", prompt: { en: "A vertical line cuts a curve at ONLY 1 point everywhere. It is:", ta: "குத்துக்கோடு 1 புள்ளியில் மட்டும் வெட்டினால் அது:", tg: "Vertical line 1 point-la mattum cut panna adhu:" }, options: ["A Function","Not a Function","Yes, every input has 1 output","No, one input has 2 outputs"], correct: 0, hint: { en: "1 cut = 1 output per input!", ta: "1 வெட்டு = சார்பு!", tg: "1 cut = Function!" }, explain: { en: "Yes! A Function.", ta: "சரி! சார்பு.", tg: "Super! Function." } },
    ],
  },
  "example-10": {
    topic: "func",
    title: "Example 1.11: 4 Representations of f(x) = 3x - 1",
    bite: [
      { id: "ex10-b1", type: "match", partLabel: { en: "Find Pairs for f(x) = 3x - 1", ta: "ஜோடிகளைப் பொருத்துக", tg: "Pairs Match" }, prompt: { en: "A = {1, 2, 3, 4}, f(x) = 3x - 1. Match:", ta: "f(x) = 3x - 1 பொருத்துக:", tg: "Match pannunga:" }, pairs: [{ left: "f(1)", right: "2" }, { left: "f(2)", right: "5" }, { left: "f(3)", right: "8" }], explain: { en: "And f(4) = 11! So f = {(1,2),(2,5),(3,8),(4,11)}.", ta: "f(4) = 11!", tg: "And f(4) = 11!" } },
    ],
    reflect: [
      { id: "r-ex10-1", conceptTag: "Table Form", prompt: { en: "If f(x) = 3x - 1 and x = 5, what is f(5)?", ta: "f(5) = ?", tg: "f(5) = ?" }, options: ["14","15","13","16"], correct: 0, hint: { en: "3(5) - 1 = 15 - 1.", ta: "15 - 1 = 14.", tg: "15 - 1 = 14." }, explain: { en: "Yes! 14.", ta: "சரி! 14.", tg: "Super! 14." } },
    ],
  },
  "exercise-12": {
    topic: "func",
    title: "Exercise 1.3 - Q1: y = 2x on ℕ",
    bite: [
      { id: "q12-b1", type: "mcq", partLabel: { en: "Range of y = 2x on ℕ", ta: "வீச்சகம் காண்க", tg: "Range Enna?" }, prompt: { en: "If x ∈ {1, 2, 3, ...} and y = 2x, what is the Range?", ta: "y = 2x எனில் வீச்சகம் என்ன?", tg: "y = 2x na Range enna?" }, options: ["{1, 2, 3, ...}","{2, 4, 6, ...} (even natural numbers)","∅ (Empty set)","{0}"], correct: 1, hint: { en: "2(1)=2, 2(2)=4, 2(3)=6...", ta: "2, 4, 6, ...", tg: "2, 4, 6, ..." }, explain: { en: "Yes! {2, 4, 6, ...}, and it IS a function!", ta: "சரி! சார்பு ஆகும்.", tg: "Super! Function dhaan." } },
    ],
    reflect: [
      { id: "r-q12-1", conceptTag: "y = 2x", prompt: { en: "For y = 2x on ℕ, is 5 in the Range?", ta: "5 வீச்சகத்தில் வருமா?", tg: "5 Range-la varumaa?" }, options: ["Yes","No, Range has only even numbers","Always true for all sets/values","False, order or condition fails"], correct: 1, hint: { en: "2x is always even for x ∈ ℕ.", ta: "2x எப்போதும் இரட்டை எண்.", tg: "2x eppodhume even!" }, explain: { en: "Correct! 5 is odd, so not in Range.", ta: "சரி! 5 இல்லை.", tg: "Correct! 5 illa." } },
    ],
  },
  "exercise-13": {
    topic: "func",
    title: "Exercise 1.3 - Q2: f(x) = x² + 1 on {3, 4, 6, 8}",
    bite: [
      { id: "q13-b1", type: "fill", partLabel: { en: "Find f(3)", ta: "f(3) காண்க", tg: "f(3) Find" }, prompt: { en: "f(x) = x² + 1. What is f(3) = 3² + 1?", ta: "f(3) = 3² + 1 =", tg: "f(3) = 3² + 1 =" }, prefix: "f(3) = ", answer: "10", hint: { en: "9 + 1 = 10.", ta: "9 + 1 = 10.", tg: "9 + 1 = 10." }, explain: { en: "Yes! (3,10), (4,17), (6,37), (8,65) → Function!", ta: "சரி! இது சார்பு.", tg: "Super! Function dhaan." } },
    ],
    reflect: [
      { id: "r-q13-1", conceptTag: "f(x)=x²+1", prompt: { en: "What is f(5) if f(x) = x² + 1?", ta: "f(5) = ?", tg: "f(5) = ?" }, options: ["11","26","12","10"], correct: 1, hint: { en: "5² + 1 = 25 + 1.", ta: "25 + 1 = 26.", tg: "25 + 1 = 26." }, explain: { en: "Yes! 26.", ta: "சரி! 26.", tg: "Super! 26." } },
    ],
  },
  "exercise-14": {
    topic: "func",
    title: "Exercise 1.3 - Q3: f(x) = x² - 5x + 6",
    bite: [
      { id: "q14-b1", type: "fill", partLabel: { en: "Find f(2)", ta: "f(2) காண்க", tg: "f(2) Find" }, prompt: { en: "f(x) = x² - 5x + 6. Plug x = 2: 4 - 10 + 6 =", ta: "4 - 10 + 6 =", tg: "4 - 10 + 6 =" }, prefix: "f(2) = ", answer: "0", hint: { en: "4 + 6 = 10, 10 - 10 = 0.", ta: "10 - 10 = 0.", tg: "10 - 10 = 0." }, explain: { en: "Spot on! f(2) = 0.", ta: "சரி! 0.", tg: "Super! 0." } },
    ],
    reflect: [
      { id: "r-q14-1", conceptTag: "Evaluate", prompt: { en: "For f(x) = x² - 5x + 6, what is f(0)?", ta: "f(0) = ?", tg: "f(0) = ?" }, options: ["0","6","1","-1"], correct: 1, hint: { en: "0 - 0 + 6 = 6.", ta: "0 - 0 + 6 = 6.", tg: "0 - 0 + 6 = 6." }, explain: { en: "Yes! 6.", ta: "சரி! 6.", tg: "Super! 6." } },
    ],
  },
  "exercise-15": {
    topic: "func",
    title: "Exercise 1.3 - Q4: Graph Values & Image",
    bite: [
      { id: "q15-b1", type: "mcq", partLabel: { en: "Reading Graph Values", ta: "வரைபட மதிப்புகள்", tg: "Graph Values" }, prompt: { en: "On a graph, f(0) = 9 means which point is on the curve?", ta: "f(0) = 9 எனில் வரைபடத்தில் உள்ள புள்ளி எது?", tg: "f(0) = 9 na graph point edhu?" }, options: ["(0, 9)","(9, 0)","∅ (Empty set)","{(0, 0)}"], correct: 0, hint: { en: "x = 0, y = 9 → (0, 9).", ta: "(x, y) = (0, 9).", tg: "(0, 9)." }, explain: { en: "Yes! (0, 9).", ta: "சரி! (0, 9).", tg: "Super! (0, 9)." } },
    ],
    reflect: [
      { id: "r-q15-1", conceptTag: "Graph", prompt: { en: "If (7, 6) is on the graph of f, what is f(7)?", ta: "(7, 6) வரைபடத்தில் இருந்தால் f(7) என்ன?", tg: "(7, 6) graph-la irundha f(7) enna?" }, options: ["7","6","8","9"], correct: 1, hint: { en: "y-value is f(x)!", ta: "y மதிப்பே f(x)!", tg: "y value dhaan f(x)!" }, explain: { en: "Correct! 6.", ta: "சரி! 6.", tg: "Correct! 6." } },
    ],
  },
  "exercise-16": {
    topic: "func",
    title: "Exercise 1.3 - Q5: Difference Quotient [f(x+2)-f(2)]/x",
    bite: [
      { id: "q16-b1", type: "fill", partLabel: { en: "Find f(2)", ta: "f(2) காண்க", tg: "f(2)" }, prompt: { en: "f(x) = 2x + 5. What is f(2) = 2(2) + 5?", ta: "f(2) = 2(2) + 5 =", tg: "f(2) = 2(2) + 5 =" }, prefix: "f(2) = ", answer: "9", hint: { en: "4 + 5 = 9.", ta: "4 + 5 = 9.", tg: "4 + 5 = 9." }, explain: { en: "Yes! f(x+2) = 2x + 9, so (2x + 9 - 9)/x = 2!", ta: "சரி! விடை = 2.", tg: "Super! Answer = 2." } },
    ],
    reflect: [
      { id: "r-q16-1", conceptTag: "Simplify", prompt: { en: "For f(x) = 5x + 1, what is [f(x+2) - f(2)] / x?", ta: "f(x) = 5x + 1 எனில் விடை என்ன?", tg: "f(x) = 5x + 1 na answer enna?" }, options: ["5","2","6","4"], correct: 0, hint: { en: "5(x+2)+1 - 11 = 5x, divide by x → 5.", ta: "5x / x = 5.", tg: "5x / x = 5." }, explain: { en: "Nailed it! 5.", ta: "சூப்பர்! 5.", tg: "Kalakkitinga! 5." } },
    ],
  },
  "exercise-17": {
    topic: "func",
    title: "Exercise 1.3 - Q6: f(x) = 2x - 3",
    bite: [
      { id: "q17-b1", type: "fill", partLabel: { en: "Solve f(x) = 0", ta: "f(x) = 0 தீர்க்க", tg: "f(x) = 0 Solve" }, prompt: { en: "If 2x - 3 = 0, then 2x = 3. What is x? (Write as decimal 1.5)", ta: "2x - 3 = 0 எனில் x = ? (1.5)", tg: "2x - 3 = 0 na x = ? (1.5)" }, prefix: "x = ", answer: "1.5", hint: { en: "3 / 2 = 1.5.", ta: "3 / 2 = 1.5.", tg: "3 / 2 = 1.5." }, explain: { en: "Yes! x = 3/2 = 1.5.", ta: "சரி! 3/2.", tg: "Super! 3/2." } },
    ],
    reflect: [
      { id: "r-q17-1", conceptTag: "Solve f(x)=x", prompt: { en: "If f(x) = 2x - 3 and f(x) = x, what is x?", ta: "2x - 3 = x எனில் x = ?", tg: "2x - 3 = x na x = ?" }, options: ["3","-3","4","2"], correct: 0, hint: { en: "2x - x = 3 → x = 3.", ta: "2x - x = 3.", tg: "2x - x = 3." }, explain: { en: "Yes! x = 3.", ta: "சரி! 3.", tg: "Super! 3." } },
    ],
  },
  "exercise-18": {
    topic: "func",
    title: "Exercise 1.3 - Q7: Open Box Volume V(x)",
    bite: [
      { id: "q18-b1", type: "mcq", partLabel: { en: "Box Dimensions", ta: "பெட்டியின் அளவுகள்", tg: "Box Dimensions" }, prompt: { en: "A 24 cm square has x cut from all 4 corners. What is the new side length?", ta: "24 செ.மீ சதுரத்தின் இரு முனைகளிலும் x வெட்டினால் புதிய பக்கம்?", tg: "24 cm-la 2 pakkamum x cut panna new side enna?" }, options: ["24 - x","24 - 2x","24 + x","0"], correct: 1, hint: { en: "You cut x from BOTH ends!", ta: "இரு பக்கமும் x வெட்டப்படுகிறது!", tg: "2 sides-layum x cut panrom!" }, explain: { en: "Yes! V(x) = x(24 - 2x)².", ta: "சரி! V(x) = x(24 - 2x)².", tg: "Super! V(x) = x(24 - 2x)²." } },
    ],
    reflect: [
      { id: "r-q18-1", conceptTag: "Volume", prompt: { en: "For V(x) = x(24 - 2x)², what is V(1)?", ta: "V(1) = ?", tg: "V(1) = ?" }, options: ["484","576","485","483"], correct: 0, hint: { en: "1 × (22)² = 484.", ta: "1 × 22² = 484.", tg: "1 × 22² = 484." }, explain: { en: "Spot on! 484 cm³.", ta: "சரி! 484.", tg: "Super! 484." } },
    ],
  },
  "exercise-19": {
    topic: "func",
    title: "Exercise 1.3 - Q8: Find k in f(x) = 3 - 2x",
    bite: [
      { id: "q19-b1", type: "fill", partLabel: { en: "Solve f(x²) = (f(x))²", ta: "k காண்க", tg: "Find k" }, prompt: { en: "3 - 2x² = (3 - 2x)² gives 6x² - 12x + 6 = 0 → (x - 1)² = 0. What is x?", ta: "(x - 1)² = 0 எனில் x = ?", tg: "(x - 1)² = 0 na x = ?" }, prefix: "x = ", answer: "1", hint: { en: "x - 1 = 0 → x = 1.", ta: "x = 1.", tg: "x = 1." }, explain: { en: "Yes! x = 1.", ta: "சரி! 1.", tg: "Super! 1." } },
    ],
    reflect: [
      { id: "r-q19-1", conceptTag: "Check", prompt: { en: "For f(x) = 3 - 2x, what is f(1)?", ta: "f(1) = ?", tg: "f(1) = ?" }, options: ["1","5","2","0"], correct: 0, hint: { en: "3 - 2(1) = 1.", ta: "3 - 2 = 1.", tg: "3 - 2 = 1." }, explain: { en: "Correct! 1.", ta: "சரி! 1.", tg: "Correct! 1." } },
    ],
  },
  "exercise-20": {
    topic: "func",
    title: "Exercise 1.3 - Q9: Speed-Distance Plane Function",
    bite: [
      { id: "q20-b1", type: "fill", partLabel: { en: "Distance = Speed × Time", ta: "தூரம் = வேகம் × நேரம்", tg: "Distance = Speed × Time" }, prompt: { en: "Plane speed is 500 km/h. How many km in t = 2 hours?", ta: "500 கி.மீ/மணி வேகத்தில் 2 மணி நேரத்தில் தூரம்?", tg: "500 km/h speed-la 2 hours-la ethana km?" }, prefix: "d(2) = ", answer: "1000", hint: { en: "500 × 2 = 1000.", ta: "500 × 2 = 1000.", tg: "500 × 2 = 1000." }, explain: { en: "Yes! d(t) = 500t.", ta: "சரி! d(t) = 500t.", tg: "Super! d(t) = 500t." } },
    ],
    reflect: [
      { id: "r-q20-1", conceptTag: "d(t)=500t", prompt: { en: "With d(t) = 500t, how far in 3 hours?", ta: "3 மணி நேரத்தில் தூரம்?", tg: "3 hours-la ethana km?" }, options: ["1500 km","800 km","None of the above","All of the above"], correct: 0, hint: { en: "500 × 3.", ta: "500 × 3.", tg: "500 × 3." }, explain: { en: "Spot on! 1500 km.", ta: "சரி! 1500 கி.மீ.", tg: "Super! 1500 km." } },
    ],
  },
  "exercise-21": {
    topic: "func",
    title: "Exercise 1.3 - Q10: Forensic Height Table",
    bite: [
      { id: "q21-b1", type: "mcq", partLabel: { en: "Check Linear Formula", ta: "நேரியல் சூத்திரம்", tg: "Check Formula" }, prompt: { en: "If y = 0.9x + 24.5 and x = 40, what is y?", ta: "x = 40 எனில் y = 0.9(40) + 24.5 =", tg: "x = 40 na 0.9(40) + 24.5 =" }, options: ["60.5","40.5","61.5","59.5"], correct: 0, hint: { en: "0.9 × 40 = 36, 36 + 24.5 = 60.5.", ta: "36 + 24.5 = 60.5.", tg: "36 + 24.5 = 60.5." }, explain: { en: "Yes! y = 0.9x + 24.5 fits the table!", ta: "சரி! 60.5.", tg: "Super! 60.5." } },
    ],
    reflect: [
      { id: "r-q21-1", conceptTag: "Linear", prompt: { en: "In y = mx + c, what is m called?", ta: "y = mx + c-ல் m என்பது என்ன?", tg: "y = mx + c-la m na enna?" }, options: ["Slope (rate of change)","Constant","None of the above","All of the above"], correct: 0, hint: { en: "m is the slope!", ta: "m = சாய்வு!", tg: "m = slope!" }, explain: { en: "Correct! Slope.", ta: "சரி! சாய்வு.", tg: "Correct! Slope." } },
    ],
  },

  // === 1.4 TYPES OF FUNCTIONS ===
  "example-11": {
    topic: "types",
    title: "Example 1.12: Horizontal Line Test",
    bite: [
      { id: "ex11-b1", type: "mcq", partLabel: { en: "Horizontal Line Rule", ta: "கிடைமட்டக் கோட்டு விதி", tg: "Horizontal Line Rule" }, prompt: { en: "If a horizontal line cuts the graph at MOST ONCE, the function is:", ta: "கிடைமட்டக் கோடு அதிகபட்சம் 1 முறை வெட்டினால் அது:", tg: "Horizontal line 1 time mattum cut panna adhu:" }, options: ["One-One","Many-One","One-One (Injective)","Onto (Surjective)"], correct: 0, hint: { en: "1 cut = 1 input per y-value → One-One!", ta: "1 வெட்டு = ஒன்றுக்கொன்றான சார்பு!", tg: "1 cut = One-One!" }, explain: { en: "Yes! Figs (a) & (c) are one-one; (b) is not.", ta: "சரி! (a), (c) ஒன்றுக்கொன்றானவை.", tg: "Super! (a) & (c) One-One." } },
    ],
    reflect: [
      { id: "r-ex11-1", conceptTag: "Line Test", prompt: { en: "A horizontal line cuts a U-shaped parabola twice. It is:", ta: "U-வடிவ வளைவரையை கிடைமட்டக் கோடு 2 முறை வெட்டினால்:", tg: "Horizontal line U-shape-a 2 times cut panna:" }, options: ["One-One","Not One-One","One-One (Injective)","Many-One"], correct: 1, hint: { en: "2 cuts = 2 inputs share the same output!", ta: "2 வெட்டு = ஒன்றுக்கொன்றானதல்ல!", tg: "2 cuts = Not One-One!" }, explain: { en: "Correct! Not One-One.", ta: "சரி! ஒன்றுக்கொன்றானதல்ல.", tg: "Correct! Not One-One." } },
    ],
  },
  "example-12": {
    topic: "types",
    title: "Example 1.13: One-One but Not Onto",
    bite: [
      { id: "ex12-b1", type: "mcq", partLabel: { en: "Check Onto", ta: "மேல் சார்பா?", tg: "Onto Check" }, prompt: { en: "A={1,2,3}, B={4,5,6,7}, f={(1,4),(2,5),(3,6)}. Which element in B has NO pre-image?", ta: "B-ல் எந்த எண்ணிற்கு முன்-உரு இல்லை?", tg: "B-la endha number-ku arrow varala?" }, options: ["4","7","5","3"], correct: 1, hint: { en: "Range is {4, 5, 6}, Co-domain is {4, 5, 6, 7}.", ta: "7 மீதமுள்ளது!", tg: "7 unused!" }, explain: { en: "Yes! So f is One-One, but NOT Onto.", ta: "சரி! One-One ஆனால் Onto அல்ல.", tg: "Super! One-One, Not Onto." } },
    ],
    reflect: [
      { id: "r-ex12-1", conceptTag: "Onto Check", prompt: { en: "If B = {4, 5, 6} instead of {4, 5, 6, 7}, would f be Onto?", ta: "B = {4, 5, 6} ஆக இருந்தால் f மேல் சார்பாகுமா?", tg: "B = {4, 5, 6} aa irundha Onto aagumaa?" }, options: ["Yes, Range = B!","No","Always true for all sets/values","False, order or condition fails"], correct: 0, hint: { en: "No element left unused!", ta: "எதுவும் மீதமில்லை!", tg: "Yaarum unused illa!" }, explain: { en: "Yes! Then it would be Bijective!", ta: "சரி! இருபுறச் சார்பு ஆகும்.", tg: "Super! Bijective!" } },
    ],
  },
  "example-13": {
    topic: "types",
    title: "Example 1.14: Find B for Onto f(x) = x² + x + 1",
    bite: [
      { id: "ex13-b1", type: "fill", partLabel: { en: "Plug x = -1", ta: "x = -1 இடுக", tg: "Plug x = -1" }, prompt: { en: "f(x) = x² + x + 1. What is f(-1) = (-1)² + (-1) + 1?", ta: "f(-1) = 1 - 1 + 1 =", tg: "f(-1) = 1 - 1 + 1 =" }, prefix: "f(-1) = ", answer: "1", hint: { en: "1 - 1 + 1 = 1.", ta: "1 - 1 + 1 = 1.", tg: "1 - 1 + 1 = 1." }, explain: { en: "Yes! All outputs give B = {1, 3, 7} since f is onto!", ta: "சரி! B = {1, 3, 7}.", tg: "Super! B = {1, 3, 7}." } },
    ],
    reflect: [
      { id: "r-ex13-1", conceptTag: "Onto Rule", prompt: { en: "For an Onto function f: A → B, B must equal:", ta: "மேல் சார்புக்கு B என்பது எதற்குச் சமம்?", tg: "Onto function-ku B edhukku equal?" }, options: ["Range of f","Domain A","None of the above","All of the above"], correct: 0, hint: { en: "Onto means Co-domain B = Range!", ta: "B = வீச்சகம்!", tg: "B = Range!" }, explain: { en: "Correct! Range of f.", ta: "சரி! வீச்சகம்.", tg: "Correct! Range." } },
    ],
  },
  "example-14": {
    topic: "types",
    title: "Example 1.15: Images & Pre-images of 3x + 2",
    bite: [
      { id: "ex14-b1", type: "fill", partLabel: { en: "Pre-image of 29", ta: "29-ன் முன்-உரு", tg: "Pre-image of 29" }, prompt: { en: "Solve 3x + 2 = 29 → 3x = 27. What is x?", ta: "3x = 27 எனில் x = ?", tg: "3x = 27 na x = ?" }, prefix: "x = ", answer: "9", hint: { en: "27 ÷ 3 = 9.", ta: "27 ÷ 3 = 9.", tg: "27 ÷ 3 = 9." }, explain: { en: "Yes! Pre-image of 29 is 9, and of 53 is 17.", ta: "சரி! 9 மற்றும் 17.", tg: "Super! 9 & 17." } },
    ],
    reflect: [
      { id: "r-ex14-1", conceptTag: "Image", prompt: { en: "For f(x) = 3x + 2, what is the image of 4?", ta: "4-ன் நிழல் உரு என்ன?", tg: "4-oda image enna?" }, options: ["14","12","15","13"], correct: 0, hint: { en: "3(4) + 2 = 14.", ta: "12 + 2 = 14.", tg: "12 + 2 = 14." }, explain: { en: "Spot on! 14.", ta: "சரி! 14.", tg: "Super! 14." } },
    ],
  },
  "example-15": {
    topic: "types",
    title: "Example 1.16: Forensic h(b) = 2.47b + 54.10",
    bite: [
      { id: "ex15-b1", type: "mcq", partLabel: { en: "Find Height for b = 50", ta: "b = 50-க்கு உயரம்", tg: "b = 50 Height" }, prompt: { en: "h(50) = 2.47(50) + 54.10 = 123.5 + 54.10 =", ta: "123.5 + 54.10 =", tg: "123.5 + 54.10 =" }, options: ["177.6 cm","167.6 cm","None of the above","All of the above"], correct: 0, hint: { en: "123.5 + 54.1 = 177.6.", ta: "123.5 + 54.1 = 177.6.", tg: "123.5 + 54.1 = 177.6." }, explain: { en: "Yes! 177.6 cm.", ta: "சரி! 177.6 செ.மீ.", tg: "Super! 177.6 cm." } },
    ],
    reflect: [
      { id: "r-ex15-1", conceptTag: "One-One", prompt: { en: "Why is h(b) = 2.47b + 54.10 one-one?", ta: "h(b) ஏன் ஒன்றுக்கொன்றான சார்பு?", tg: "h(b) yen one-one?" }, options: ["h(b₁) = h(b₂) ⇒ b₁ = b₂","It has decimals","None of the above","All of the above"], correct: 0, hint: { en: "Different bone lengths give different heights!", ta: "வெவ்வேறு நீளங்களுக்கு வெவ்வேறு உயரம்!", tg: "Vera b-ku vera h!" }, explain: { en: "Correct!", ta: "சரி!", tg: "Correct!" } },
    ],
  },
  "example-16": {
    topic: "types",
    title: "Example 1.17: Find a, b in f(x) = 3x - 5",
    bite: [
      { id: "ex16-b1", type: "fill", partLabel: { en: "Find a from (a, 4)", ta: "a காண்க", tg: "Find a" }, prompt: { en: "3a - 5 = 4 → 3a = 9. What is a?", ta: "3a = 9 எனில் a = ?", tg: "3a = 9 na a = ?" }, prefix: "a = ", answer: "3", hint: { en: "9 ÷ 3 = 3.", ta: "9 ÷ 3 = 3.", tg: "9 ÷ 3 = 3." }, explain: { en: "Yes! a = 3, and for (1, b): b = 3(1) - 5 = -2.", ta: "சரி! a = 3, b = -2.", tg: "Super! a = 3, b = -2." } },
    ],
    reflect: [
      { id: "r-ex16-1", conceptTag: "Pair Plug-in", prompt: { en: "If (2, k) is on f(x) = 3x - 5, what is k?", ta: "(2, k) எனில் k = ?", tg: "(2, k) na k = ?" }, options: ["1","11","2","0"], correct: 0, hint: { en: "3(2) - 5 = 1.", ta: "6 - 5 = 1.", tg: "6 - 5 = 1." }, explain: { en: "Yes! k = 1.", ta: "சரி! 1.", tg: "Super! 1." } },
    ],
  },
  "example-17": {
    topic: "types",
    title: "Example 1.18: Piecewise Function",
    bite: [
      { id: "ex17-b1", type: "match", partLabel: { en: "Match x to Correct Branch", ta: "x-க்கு சரியான நிபந்தனை", tg: "Match Branch" }, prompt: { en: "Branches: x < -2 → 2x+7 | -2 ≤ x < 3 → x²-2 | x ≥ 3 → 3x-2. Match:", ta: "சரியான கிளையைப் பொருத்துக:", tg: "Match pannunga:" }, pairs: [{ left: "x = 4 (≥ 3)", right: "3(4) - 2 = 10" }, { left: "x = -2 (-2 ≤ x < 3)", right: "(-2)² - 2 = 2" }, { left: "x = -3 (< -2)", right: "2(-3) + 7 = 1" }], explain: { en: "Awesome! Always pick the branch FIRST!", ta: "அருமை!", tg: "Super! Branch first!" } },
    ],
    reflect: [
      { id: "r-ex17-1", conceptTag: "Boundary", prompt: { en: "In -2 ≤ x < 3 vs x ≥ 3, which branch does x = 3 use?", ta: "x = 3 எந்தக் கிளையைப் பயன்படுத்தும்?", tg: "x = 3 endha branch use pannum?" }, options: ["x ≥ 3 (3x - 2)","-2 ≤ x < 3 (x² - 2)","x ≥ 3 (3x + 2)","0"], correct: 0, hint: { en: "x ≥ 3 has '=' for 3!", ta: "x ≥ 3-ல் '=' உள்ளது!", tg: "x ≥ 3-la '=' irukku!" }, explain: { en: "Yes! x ≥ 3.", ta: "சரி! x ≥ 3.", tg: "Super! x ≥ 3." } },
    ],
  },
  "exercise-22": {
    topic: "types",
    title: "Exercise 1.4 - Q1: Vertical Line Test on Graphs",
    bite: [
      { id: "q22-b1", type: "mcq", partLabel: { en: "Vertical Line Check", ta: "குத்துக்கோட்டுச் சோதனை", tg: "Vertical Line Check" }, prompt: { en: "Which graph fails the vertical line test?", ta: "எந்த வரைபடம் சார்பு அல்ல?", tg: "Endha graph function illa?" }, options: ["Cuts curve 2+ times","Cuts curve at most once","None of the above","All of the above"], correct: 0, hint: { en: "2+ cuts = NOT a function.", ta: "2+ வெட்டு = சார்பு அல்ல.", tg: "2+ cuts = Function illa." }, explain: { en: "Right!", ta: "சரி!", tg: "Correct!" } },
    ],
    reflect: [
      { id: "r-q22-1", conceptTag: "Vertical Line", prompt: { en: "A horizontal straight line y = 5 is:", ta: "y = 5 என்ற கிடைமட்டக் கோடு:", tg: "y = 5 horizontal line:" }, options: ["A Function","Not a Function","Yes, every input has 1 output","No, one input has 2 outputs"], correct: 0, hint: { en: "A vertical line cuts y = 5 only ONCE!", ta: "குத்துக்கோடு 1 முறை மட்டுமே வெட்டும்!", tg: "Vertical line 1 time mattum cut pannum!" }, explain: { en: "Yes! Constant function.", ta: "சரி! மாறிலிச் சார்பு.", tg: "Super! Function dhaan." } },
    ],
  },
  "exercise-23": {
    topic: "types",
    title: "Exercise 1.4 - Q2: f(x) = x/2 - 1",
    bite: [
      { id: "q23-b1", type: "fill", partLabel: { en: "Evaluate f(4)", ta: "f(4) காண்க", tg: "f(4)" }, prompt: { en: "f(x) = x/2 - 1. What is f(4) = 4/2 - 1?", ta: "4/2 - 1 =", tg: "4/2 - 1 =" }, prefix: "f(4) = ", answer: "1", hint: { en: "2 - 1 = 1.", ta: "2 - 1 = 1.", tg: "2 - 1 = 1." }, explain: { en: "Yes! f(4) = 1.", ta: "சரி! 1.", tg: "Super! 1." } },
    ],
    reflect: [
      { id: "r-q23-1", conceptTag: "f(x)", prompt: { en: "For f(x) = x/2 - 1, what is f(10)?", ta: "f(10) = ?", tg: "f(10) = ?" }, options: ["4","5","3","6"], correct: 0, hint: { en: "10/2 - 1 = 5 - 1.", ta: "5 - 1 = 4.", tg: "5 - 1 = 4." }, explain: { en: "Yes! 4.", ta: "சரி! 4.", tg: "Super! 4." } },
    ],
  },
  "exercise-24": {
    topic: "types",
    title: "Exercise 1.4 - Q3: Represent f = {(1,2),(2,2),(3,2),(4,3),(5,4)}",
    bite: [
      { id: "q24-b1", type: "mcq", partLabel: { en: "Type of Function", ta: "சார்பின் வகை", tg: "Function Type" }, prompt: { en: "Since f(1)=2, f(2)=2, f(3)=2, this function is:", ta: "1, 2, 3 அனைத்திற்கும் 2 வருவதால் இது:", tg: "1, 2, 3 ellathukum 2 varudhu, so idhu:" }, options: ["One-One","Many-One","One-One (Injective)","Onto (Surjective)"], correct: 1, hint: { en: "Multiple inputs share the output 2!", ta: "பல உள்ளீடுகளுக்கு ஒரே வெளியீடு 2!", tg: "Many inputs → one output 2!" }, explain: { en: "Correct! Many-One.", ta: "சரி! பலவற்றுள் ஒன்று.", tg: "Correct! Many-One." } },
    ],
    reflect: [
      { id: "r-q24-1", conceptTag: "Range", prompt: { en: "What is the Range of {(1,2),(2,2),(3,2),(4,3),(5,4)}?", ta: "வீச்சகம் என்ன?", tg: "Range enna?" }, options: ["{2, 3, 4}","{1, 2, 3, 4, 5}","∅ (Empty set)","{0}"], correct: 0, hint: { en: "Unique second coordinates!", ta: "இரண்டாவது எண்கள்!", tg: "SECOND numbers!" }, explain: { en: "Yes! {2, 3, 4}.", ta: "சரி! {2, 3, 4}.", tg: "Super! {2, 3, 4}." } },
    ],
  },
  "exercise-25": {
    topic: "types",
    title: "Exercise 1.4 - Q4: f(x) = 2x - 1 on ℕ",
    bite: [
      { id: "q25-b1", type: "mcq", partLabel: { en: "Why Not Onto?", ta: "ஏன் மேல் சார்பு அல்ல?", tg: "Yen Onto Illa?" }, prompt: { en: "For f(x) = 2x - 1 on ℕ, Range = {1, 3, 5, ...}. Why is it NOT onto ℕ?", ta: "வீச்சகம் = {1, 3, 5, ...}. ஏன் ℕ-க்கு மேல் சார்பு அல்ல?", tg: "Range = {1, 3, 5, ...}. Yen Onto illa?" }, options: ["Even numbers like 2, 4 have no pre-image in ℕ","Because 1 is odd","None of the above","All of the above"], correct: 0, hint: { en: "2x - 1 = 2 gives x = 1.5 ∉ ℕ!", ta: "2, 4 போன்ற இரட்டை எண்களுக்கு ℕ-ல் முன்-உரு இல்லை!", tg: "Even numbers-ku pre-image illa!" }, explain: { en: "Spot on! One-One, but Not Onto.", ta: "சரி! One-One ஆனால் Onto அல்ல.", tg: "Super! One-One, Not Onto." } },
    ],
    reflect: [
      { id: "r-q25-1", conceptTag: "One-One", prompt: { en: "If 2x₁ - 1 = 2x₂ - 1, then:", ta: "2x₁ - 1 = 2x₂ - 1 எனில்:", tg: "2x₁ - 1 = 2x₂ - 1 na:" }, options: ["x₁ = x₂ (One-One!)","x₁ ≠ x₂","One-One (Injective)","Many-One"], correct: 0, hint: { en: "Add 1, divide by 2!", ta: "x₁ = x₂!", tg: "x₁ = x₂!" }, explain: { en: "Yes! Proves One-One.", ta: "சரி!", tg: "Super!" } },
    ],
  },
  "exercise-26": {
    topic: "types",
    title: "Exercise 1.4 - Q5: f(m) = m² + m + 3 on ℕ",
    bite: [
      { id: "q26-b1", type: "mcq", partLabel: { en: "One-One Proof on ℕ", ta: "ஒன்றுக்கொன்றான நிரூபணம்", tg: "One-One Proof" }, prompt: { en: "Since m₁, m₂ ∈ ℕ (positive), can m₁ + m₂ + 1 ever equal 0?", ta: "m₁, m₂ ∈ ℕ எனில் m₁ + m₂ + 1 = 0 ஆகுமா?", tg: "m₁, m₂ ∈ ℕ na m₁ + m₂ + 1 = 0 aagumaa?" }, options: ["No (it is ≥ 3), so m₁ - m₂ = 0 ⇒ m₁ = m₂!","Yes","Always true for all sets/values","False, order or condition fails"], correct: 0, hint: { en: "Natural numbers are ≥ 1!", ta: "இயல் எண்கள் ≥ 1!", tg: "Natural numbers ≥ 1!" }, explain: { en: "Yes! That proves f is One-One!", ta: "சரி! ஒன்றுக்கொன்றான சார்பு!", tg: "Super! One-One!" } },
    ],
    reflect: [
      { id: "r-q26-1", conceptTag: "Evaluate", prompt: { en: "For f(m) = m² + m + 3, what is f(2)?", ta: "f(2) = ?", tg: "f(2) = ?" }, options: ["9","7","10","8"], correct: 0, hint: { en: "4 + 2 + 3 = 9.", ta: "4 + 2 + 3 = 9.", tg: "4 + 2 + 3 = 9." }, explain: { en: "Correct! 9.", ta: "சரி! 9.", tg: "Correct! 9." } },
    ],
  },
  "exercise-27": {
    topic: "types",
    title: "Exercise 1.4 - Q6: f(x) = x³",
    bite: [
      { id: "q27-b1", type: "mcq", partLabel: { en: "Find Range & Type", ta: "வீச்சகம் & வகை", tg: "Range & Type" }, prompt: { en: "A = {1, 2, 3, 4}, B = ℕ, f(x) = x³. What is the Range?", ta: "வீச்சகம் என்ன?", tg: "Range enna?" }, options: ["{1, 8, 27, 64} (One-One & Into)","{1, 4, 9, 16}","One-One (Injective)","Many-One"], correct: 0, hint: { en: "1³=1, 2³=8, 3³=27, 4³=64.", ta: "1, 8, 27, 64.", tg: "1, 8, 27, 64." }, explain: { en: "Yes! One-One and Into.", ta: "சரி! One-One மற்றும் Into.", tg: "Super! One-One & Into." } },
    ],
    reflect: [
      { id: "r-q27-1", conceptTag: "Into", prompt: { en: "Why is f(x) = x³ from {1,2,3,4} to ℕ Into (not Onto)?", ta: "ஏன் உட்சார்பு?", tg: "Yen Into?" }, options: ["Numbers like 2, 3, 4 in ℕ have no cube root in A","Because 1³ = 1","None of the above","All of the above"], correct: 0, hint: { en: "Range ≠ ℕ!", ta: "வீச்சகம் ≠ ℕ!", tg: "Range ≠ ℕ!" }, explain: { en: "Spot on!", ta: "சரி!", tg: "Super!" } },
    ],
  },
  "exercise-28": {
    topic: "types",
    title: "Exercise 1.4 - Q7: Bijection Check on ℝ",
    bite: [
      { id: "q28-b1", type: "match", partLabel: { en: "Match (i) and (ii)", ta: "(i) & (ii) பொருத்துக", tg: "Match (i) & (ii)" }, prompt: { en: "Check bijection on ℝ → ℝ:", ta: "இருபுறச் சார்பா எனப் பொருத்துக:", tg: "Bijective-aa nu match pannunga:" }, pairs: [{ left: "(i) f(x) = 2x + 1", right: "Bijective ✓" }, { left: "(ii) f(x) = 3 - 4x²", right: "Not Bijective (f(1) = f(-1))" }], explain: { en: "Linear (m ≠ 0) on ℝ is Bijective; quadratic x² is not one-one!", ta: "2x+1 இருபுறச் சார்பு!", tg: "2x+1 Bijective!" } },
    ],
    reflect: [
      { id: "r-q28-1", conceptTag: "Not One-One", prompt: { en: "For f(x) = 3 - 4x², what are f(1) and f(-1)?", ta: "f(1) மற்றும் f(-1) என்ன?", tg: "f(1) & f(-1) enna?" }, options: ["Both equal -1","1 and -1","None of the above","All of the above"], correct: 0, hint: { en: "1² = (-1)² = 1 → 3 - 4 = -1.", ta: "3 - 4 = -1.", tg: "3 - 4 = -1." }, explain: { en: "Yes! Both equal -1, so not one-one.", ta: "சரி! -1.", tg: "Super! -1." } },
    ],
  },
  "exercise-29": {
    topic: "types",
    title: "Exercise 1.4 - Q8: Onto f(x) = ax + b",
    bite: [
      { id: "q29-b1", type: "fill", partLabel: { en: "Find b", ta: "b காண்க", tg: "Find b" }, prompt: { en: "A={-1,1}, B={0,2}. Adding f(-1)+f(1) = (-a+b)+(a+b) = 2b = 0+2 = 2. What is b?", ta: "2b = 2 எனில் b = ?", tg: "2b = 2 na b = ?" }, prefix: "b = ", answer: "1", hint: { en: "2 ÷ 2 = 1.", ta: "2 ÷ 2 = 1.", tg: "2 ÷ 2 = 1." }, explain: { en: "Yes! b = 1, and a = 1 or -1.", ta: "சரி! b = 1, a = ±1.", tg: "Super! b = 1, a = ±1." } },
    ],
    reflect: [
      { id: "r-q29-1", conceptTag: "Check", prompt: { en: "If a = 1, b = 1, what is f(1) for f(x) = ax + b?", ta: "a = 1, b = 1 எனில் f(1) = ?", tg: "a = 1, b = 1 na f(1) = ?" }, options: ["2","0","3","1"], correct: 0, hint: { en: "1(1) + 1 = 2.", ta: "1 + 1 = 2.", tg: "1 + 1 = 2." }, explain: { en: "Correct! 2.", ta: "சரி! 2.", tg: "Correct! 2." } },
    ],
  },
  "exercise-30": {
    topic: "types",
    title: "Exercise 1.4 - Q9: Piecewise Values",
    bite: [
      { id: "q30-b1", type: "match", partLabel: { en: "Evaluate Piecewise Parts", ta: "மதிப்புகளைப் பொருத்துக", tg: "Match Values" }, prompt: { en: "x>1: x+2 | -1≤x≤1: 2 | -3<x<-1: x-1. Match:", ta: "சரியான மதிப்பைப் பொருத்துக:", tg: "Match pannunga:" }, pairs: [{ left: "f(3)", right: "5" }, { left: "f(0)", right: "2" }, { left: "f(-1.5)", right: "-2.5" }], explain: { en: "Awesome!", ta: "அருமை!", tg: "Super!" } },
    ],
    reflect: [
      { id: "r-q30-1", conceptTag: "Piecewise", prompt: { en: "Using the same function, what is f(2) + f(-2)?", ta: "f(2) + f(-2) = ?", tg: "f(2) + f(-2) = ?" }, options: ["1 (since 4 + (-3))","7","8","6"], correct: 0, hint: { en: "f(2)=2+2=4; f(-2)=-2-1=-3.", ta: "4 + (-3) = 1.", tg: "4 + (-3) = 1." }, explain: { en: "Spot on! 1.", ta: "சரி! 1.", tg: "Super! 1." } },
    ],
  },
  "exercise-31": {
    topic: "types",
    title: "Exercise 1.4 - Q10: Piecewise on [-5, 9]",
    bite: [
      { id: "q31-b1", type: "fill", partLabel: { en: "Find f(7) - f(1)", ta: "f(7) - f(1) காண்க", tg: "f(7) - f(1)" }, prompt: { en: "f(7) = 3(7) - 4 = 17, and f(1) = 6(1) + 1 = 7. What is 17 - 7?", ta: "17 - 7 =", tg: "17 - 7 =" }, prefix: "17 - 7 = ", answer: "10", hint: { en: "17 - 7 = 10.", ta: "10.", tg: "10." }, explain: { en: "Yes! 10.", ta: "சரி! 10.", tg: "Super! 10." } },
    ],
    reflect: [
      { id: "r-q31-1", conceptTag: "Branch", prompt: { en: "For x = 2 in [-5≤x<2 vs 2≤x<6], which branch does x = 2 use?", ta: "x = 2 எந்தக் கிளையைப் பயன்படுத்தும்?", tg: "x = 2 endha branch?" }, options: ["5x² - 1 (since 2 ≤ x < 6)","6x + 1","5x² + 1 (since 2 ≤ x < 6)","0"], correct: 0, hint: { en: "Look for ≤ on 2!", ta: "2 ≤ x உள்ள கிளை!", tg: "2 ≤ x irukura branch!" }, explain: { en: "Correct! 5(4) - 1 = 19.", ta: "சரி! 19.", tg: "Correct! 19." } },
    ],
  },
  "exercise-32": {
    topic: "types",
    title: "Exercise 1.4 - Q11: Gravity S(t) = ½gt² + at + b",
    bite: [
      { id: "q32-b1", type: "mcq", partLabel: { en: "Is S(t) One-One for t ≥ 0?", ta: "t ≥ 0-க்கு S(t) ஒன்றுக்கொன்றானதா?", tg: "S(t) One-One-aa?" }, prompt: { en: "For t₁, t₂ ≥ 0 and g > 0, can ½g(t₁+t₂) + a = 0 when t₁ ≠ t₂?", ta: "t₁ ≠ t₂ எனில் S(t₁) = S(t₂) ஆகுமா?", tg: "t₁ ≠ t₂ na S(t₁) = S(t₂) aagumaa?" }, options: ["No! So S(t₁) = S(t₂) ⇒ t₁ = t₂ (One-One!)","Yes","One-One (Injective)","Many-One"], correct: 0, hint: { en: "Distance strictly increases as t ≥ 0 increases!", ta: "நேரம் t ≥ 0 கூடும்போது தூரம் கூடும்!", tg: "Time increase aaga distance increase aagum!" }, explain: { en: "Yes! One-One!", ta: "சரி! ஒன்றுக்கொன்றான சார்பு!", tg: "Super! One-One!" } },
    ],
    reflect: [
      { id: "r-q32-1", conceptTag: "Domain Limit", prompt: { en: "Why is t ≥ 0 important for S(t) to be one-one?", ta: "t ≥ 0 ஏன் முக்கியம்?", tg: "t ≥ 0 yen mukkiyam?" }, options: ["Time cannot be negative; without it, two t values could give the same height","Because g = 0","None of the above","All of the above"], correct: 0, hint: { en: "Parabolas are only one-one on one side (t ≥ 0)!", ta: "t ≥ 0-ல் மட்டுமே ஒருபுறமாகக் கூடும்!", tg: "One side mattum dhaan one-one!" }, explain: { en: "Spot on!", ta: "சரி!", tg: "Super!" } },
    ],
  },
  "exercise-33": {
    topic: "types",
    title: "Exercise 1.4 - Q12: Celsius to Fahrenheit",
    bite: [
      { id: "q33-b1", type: "match", partLabel: { en: "Match Celsius to Fahrenheit", ta: "செல்சியஸ் - பாரன்ஹீட் பொருத்துக", tg: "Match C to F" }, prompt: { en: "Using t(C) = 9C/5 + 32, match:", ta: "சரியானவற்றைப் பொருத்துக:", tg: "Match pannunga:" }, pairs: [{ left: "t(0)", right: "32°F" }, { left: "t(-10)", right: "14°F" }, { left: "C = F", right: "-40°" }], explain: { en: "And t(28) = 82.4°F, t(100) = 212°F!", ta: "t(28) = 82.4°F, t(100) = 212°F!", tg: "Super!" } },
    ],
    reflect: [
      { id: "r-q33-1", conceptTag: "C = F", prompt: { en: "At what temperature do Celsius and Fahrenheit read the exact same number?", ta: "எந்த வெப்பநிலையில் C = F ஆகும்?", tg: "Endha temp-la C = F?" }, options: ["-40°","0°","None of the above","All of the above"], correct: 0, hint: { en: "9C/5 + 32 = C → 4C/5 = -32 → C = -40.", ta: "C = -40°.", tg: "C = -40°." }, explain: { en: "Yes! -40°.", ta: "சரி! -40°.", tg: "Super! -40°." } },
    ],
  },

  // === 1.5 COMPOSITION OF FUNCTIONS ===
  "example-18": {
    topic: "comp",
    title: "Example 1.19: f ∘ g and g ∘ f",
    bite: [
      { id: "ex18-b1", type: "mcq", partLabel: { en: "Find f ∘ g(x)", ta: "f ∘ g(x) காண்க", tg: "Find f ∘ g(x)" }, prompt: { en: "f(x) = 2x + 1, g(x) = x² - 2. Plug g(x) into f: 2(x² - 2) + 1 =", ta: "2(x² - 2) + 1 =", tg: "2(x² - 2) + 1 =" }, options: ["2x² - 3","2x² - 1","2x² + 3","0"], correct: 0, hint: { en: "2x² - 4 + 1 = 2x² - 3.", ta: "2x² - 4 + 1 = 2x² - 3.", tg: "2x² - 4 + 1 = 2x² - 3." }, explain: { en: "Yes! 2x² - 3.", ta: "சரி! 2x² - 3.", tg: "Super! 2x² - 3." } },
    ],
    reflect: [
      { id: "r-ex18-1", conceptTag: "g ∘ f", prompt: { en: "With f(x)=2x+1 and g(x)=x²-2, what is g(f(0))?", ta: "g(f(0)) = ?", tg: "g(f(0)) = ?" }, options: ["-1","-3","0","-2"], correct: 0, hint: { en: "f(0) = 1 → g(1) = 1² - 2 = -1.", ta: "f(0)=1 → g(1)=-1.", tg: "f(0)=1 → g(1)=-1." }, explain: { en: "Spot on! -1.", ta: "சரி! -1.", tg: "Super! -1." } },
    ],
  },
  "example-19": {
    topic: "comp",
    title: "Example 1.20: Decompose √(2x² - 5x + 3)",
    bite: [
      { id: "ex19-b1", type: "match", partLabel: { en: "Split Outer & Inner Functions", ta: "வெளி & உள் சார்புகள்", tg: "Outer & Inner Match" }, prompt: { en: "Split f(x) = √(2x² - 5x + 3) into f₁(f₂(x)):", ta: "f₁ மற்றும் f₂ பொருத்துக:", tg: "Match f₁ & f₂:" }, pairs: [{ left: "Outer f₁(x)", right: "√x" }, { left: "Inner f₂(x)", right: "2x² - 5x + 3" }], explain: { en: "Yes! f₁(f₂(x)) = √(2x² - 5x + 3).", ta: "சரி!", tg: "Super!" } },
    ],
    reflect: [
      { id: "r-ex19-1", conceptTag: "Decompose", prompt: { en: "To write h(x) = (x + 5)² as f(g(x)), what is the inner g(x)?", ta: "h(x) = (x + 5)²-ல் உள் சார்பு g(x) எது?", tg: "h(x) = (x + 5)²-la inner g(x) edhu?" }, options: ["x + 5","x²","x - 5","0"], correct: 0, hint: { en: "x + 5 is inside the square!", ta: "x + 5 உள்ளே உள்ளது!", tg: "x + 5 ulla irukku!" }, explain: { en: "Correct! g(x) = x + 5.", ta: "சரி! x + 5.", tg: "Correct! x + 5." } },
    ],
  },
  "example-20": {
    topic: "comp",
    title: "Example 1.21: Find k when f ∘ g = g ∘ f",
    bite: [
      { id: "ex20-b1", type: "fill", partLabel: { en: "Solve for k", ta: "k காண்க", tg: "Solve k" }, prompt: { en: "f∘g = 6x + 3k - 2 and g∘f = 6x - 4 + k. Setting 3k - 2 = k - 4 gives 2k = -2. What is k?", ta: "2k = -2 எனில் k = ?", tg: "2k = -2 na k = ?" }, prefix: "k = ", answer: "-1", hint: { en: "-2 ÷ 2 = -1.", ta: "-2 ÷ 2 = -1.", tg: "-2 ÷ 2 = -1." }, explain: { en: "Yes! k = -1.", ta: "சரி! k = -1.", tg: "Super! k = -1." } },
    ],
    reflect: [
      { id: "r-ex20-1", conceptTag: "Equate", prompt: { en: "If 6x + 3k - 2 = 6x - 4 + k, which terms cancel out?", ta: "எது நீங்கும்?", tg: "Edhu cancel aagum?" }, options: ["6x on both sides","k","0","x"], correct: 0, hint: { en: "6x - 6x = 0!", ta: "6x நீங்கும்!", tg: "6x cancel aagum!" }, explain: { en: "Right! 6x cancels.", ta: "சரி!", tg: "Super!" } },
    ],
  },
  "example-21": {
    topic: "comp",
    title: "Example 1.22: Find k when f ∘ f(k) = 5",
    bite: [
      { id: "ex21-b1", type: "fill", partLabel: { en: "Solve 4k - 3 = 5", ta: "k காண்க", tg: "Solve k" }, prompt: { en: "f(k) = 2k - 1 ⇒ f(f(k)) = 2(2k - 1) - 1 = 4k - 3 = 5 ⇒ 4k = 8. What is k?", ta: "4k = 8 எனில் k = ?", tg: "4k = 8 na k = ?" }, prefix: "k = ", answer: "2", hint: { en: "8 ÷ 4 = 2.", ta: "8 ÷ 4 = 2.", tg: "8 ÷ 4 = 2." }, explain: { en: "Yes! k = 2.", ta: "சரி! k = 2.", tg: "Super! k = 2." } },
    ],
    reflect: [
      { id: "r-ex21-1", conceptTag: "Check", prompt: { en: "Check k = 2 in f(k) = 2k - 1: what is f(f(2))?", ta: "f(f(2)) = ?", tg: "f(f(2)) = ?" }, options: ["5","3","6","4"], correct: 0, hint: { en: "f(2) = 3 → f(3) = 5!", ta: "f(2)=3 → f(3)=5!", tg: "f(2)=3 → f(3)=5!" }, explain: { en: "Spot on! 5.", ta: "சரி! 5.", tg: "Super! 5." } },
    ],
  },
  "example-22": {
    topic: "comp",
    title: "Example 1.23: Associative Property",
    bite: [
      { id: "ex22-b1", type: "mcq", partLabel: { en: "Compute (f ∘ g) ∘ h", ta: "(f ∘ g) ∘ h காண்க", tg: "Find (f ∘ g) ∘ h" }, prompt: { en: "f(x)=2x+3, g(x)=1-2x, h(x)=3x. Both (f∘g)∘h and f∘(g∘h) simplify to:", ta: "இரண்டும் சுருக்கினால் கிடைப்பது:", tg: "Rendume simplify panna:" }, options: ["5 - 12x","5 + 12x","0","x"], correct: 0, hint: { en: "(f∘g)(x) = 5 - 4x; plug h(x) = 3x → 5 - 4(3x) = 5 - 12x.", ta: "5 - 4(3x) = 5 - 12x.", tg: "5 - 4(3x) = 5 - 12x." }, explain: { en: "Yes! 5 - 12x.", ta: "சரி! 5 - 12x.", tg: "Super! 5 - 12x." } },
    ],
    reflect: [
      { id: "r-ex22-1", conceptTag: "Associative", prompt: { en: "Does (f ∘ g) ∘ h = f ∘ (g ∘ h) hold for all functions?", ta: "சேர்ப்புப் பண்பு எப்போதும் உண்மையா?", tg: "Associative property eppodhume true-aa?" }, options: ["Yes, always!","Never","Always true for all sets/values","False, order or condition fails"], correct: 0, hint: { en: "Function composition is always associative.", ta: "எப்போதும் உண்மை!", tg: "Always true!" }, explain: { en: "Correct!", ta: "சரி!", tg: "Correct!" } },
    ],
  },
  "example-23": {
    topic: "comp",
    title: "Example 1.24: Solve gff(x) = fgg(x)",
    bite: [
      { id: "ex23-b1", type: "fill", partLabel: { en: "Solve 9x + 7 = 3x + 19", ta: "x காண்க", tg: "Solve x" }, prompt: { en: "gff(x) = 9x + 7 and fgg(x) = 3x + 19. So 6x = 12. What is x?", ta: "6x = 12 எனில் x = ?", tg: "6x = 12 na x = ?" }, prefix: "x = ", answer: "2", hint: { en: "12 ÷ 6 = 2.", ta: "12 ÷ 6 = 2.", tg: "12 ÷ 6 = 2." }, explain: { en: "Yes! x = 2.", ta: "சரி! x = 2.", tg: "Super! x = 2." } },
    ],
    reflect: [
      { id: "r-ex23-1", conceptTag: "Nested", prompt: { en: "With f(x)=3x+1 and g(x)=x+3, what is g(f(1))?", ta: "g(f(1)) = ?", tg: "g(f(1)) = ?" }, options: ["7","13","8","6"], correct: 0, hint: { en: "f(1) = 4 → g(4) = 7.", ta: "f(1)=4 → g(4)=7.", tg: "f(1)=4 → g(4)=7." }, explain: { en: "Spot on! 7.", ta: "சரி! 7.", tg: "Super! 7." } },
    ],
  },
  "exercise-34": {
    topic: "comp",
    title: "Exercise 1.5 - Q1: Check f ∘ g = g ∘ f",
    bite: [
      { id: "q34-b1", type: "mcq", partLabel: { en: "Which Pair Gives f ∘ g = g ∘ f?", ta: "எந்த ஜோடி சமம்?", tg: "Endha Pair Equal?" }, prompt: { en: "Among (i) x-6, x² and (iv) 3+x, x-4, which gives f ∘ g = g ∘ f?", ta: "எதில் f ∘ g = g ∘ f?", tg: "Edhula f ∘ g = g ∘ f?" }, options: ["(iv) f(x)=3+x, g(x)=x-4 (both = x-1)","(i) x-6, x²","(iv) f(x)=3-x, g(x)=x-4 (both = x-1)","0"], correct: 0, hint: { en: "3 + (x - 4) = x - 1 and (3 + x) - 4 = x - 1!", ta: "இரண்டும் x - 1!", tg: "Rendume x - 1!" }, explain: { en: "Yes! Only (iv) is equal.", ta: "சரி! (iv) மட்டுமே சமம்.", tg: "Super! (iv) mattum equal." } },
    ],
    reflect: [
      { id: "r-q34-1", conceptTag: "Order", prompt: { en: "Usually, is f ∘ g equal to g ∘ f?", ta: "பொதுவாக f ∘ g = g ∘ f ஆகுமா?", tg: "Usually f ∘ g = g ∘ f aagumaa?" }, options: ["No, usually f ∘ g ≠ g ∘ f","Yes, always","Always true for all sets/values","False, order or condition fails"], correct: 0, hint: { en: "Order matters in composition!", ta: "வரிசை முக்கியம்!", tg: "Order mukkiyam!" }, explain: { en: "Correct!", ta: "சரி!", tg: "Correct!" } },
    ],
  },
  "exercise-35": {
    topic: "comp",
    title: "Exercise 1.5 - Q2: Find k for f ∘ g = g ∘ f",
    bite: [
      { id: "q35-b1", type: "fill", partLabel: { en: "Part (i) • Find k", ta: "பகுதி (i) • k காண்க", tg: "Part (i) • Find k" }, prompt: { en: "3(6x-k)+2 = 6(3x+2)-k gives -3k+2 = 12-k ⇒ -2k = 10. What is k?", ta: "-2k = 10 எனில் k = ?", tg: "-2k = 10 na k = ?" }, prefix: "k = ", answer: "-5", hint: { en: "10 ÷ (-2) = -5.", ta: "10 ÷ (-2) = -5.", tg: "10 ÷ (-2) = -5." }, explain: { en: "Yes! k = -5 (and in part ii, k = 5/3).", ta: "சரி! k = -5.", tg: "Super! k = -5." } },
    ],
    reflect: [
      { id: "r-q35-1", conceptTag: "Solve k", prompt: { en: "If 2k = 10, what is k?", ta: "2k = 10 எனில் k = ?", tg: "2k = 10 na k = ?" }, options: ["5","20","6","4"], correct: 0, hint: { en: "10 ÷ 2 = 5.", ta: "5.", tg: "5." }, explain: { en: "Correct! 5.", ta: "சரி! 5.", tg: "Correct! 5." } },
    ],
  },
  "exercise-36": {
    topic: "comp",
    title: "Exercise 1.5 - Q3: Show f ∘ g = g ∘ f = x",
    bite: [
      { id: "q36-b1", type: "mcq", partLabel: { en: "Inverse Check", ta: "நேர்மாறு சரிபார்", tg: "Check f(g(x))" }, prompt: { en: "f(x) = 2x - 1, g(x) = (x+1)/2. What is 2((x+1)/2) - 1?", ta: "2((x+1)/2) - 1 =", tg: "2((x+1)/2) - 1 =" }, options: ["x","2x","0","x² + 1"], correct: 0, hint: { en: "2s cancel → (x + 1) - 1 = x!", ta: "(x + 1) - 1 = x!", tg: "(x + 1) - 1 = x!" }, explain: { en: "Spot on! Both equal x.", ta: "சரி! இரண்டும் x.", tg: "Super! Both = x." } },
    ],
    reflect: [
      { id: "r-q36-1", conceptTag: "Identity", prompt: { en: "What is g(f(10)) when f ∘ g = g ∘ f = x?", ta: "g(f(10)) = ?", tg: "g(f(10)) = ?" }, options: ["10","20","11","9"], correct: 0, hint: { en: "It gives back x itself!", ta: "x அப்படியே வரும்!", tg: "Same x thirumba varum!" }, explain: { en: "Yes! 10.", ta: "சரி! 10.", tg: "Super! 10." } },
    ],
  },
  "exercise-37": {
    topic: "comp",
    title: "Exercise 1.5 - Q4: Find a if g ∘ f(a) = 1",
    bite: [
      { id: "q37-b1", type: "mcq", partLabel: { en: "Solve g(f(a)) = 1", ta: "g(f(a)) = 1 தீர்க்க", tg: "Solve g(f(a)) = 1" }, prompt: { en: "f(x)=x²-1, g(x)=x-2 ⇒ (a²-1)-2 = 1 ⇒ a² = 4. What is a?", ta: "a² = 4 எனில் a = ?", tg: "a² = 4 na a = ?" }, options: ["±2 (both 2 and -2)","Only 2","None of the above","All of the above"], correct: 0, hint: { en: "(-2)² = 4 AND 2² = 4!", ta: "(-2)² = 4 மற்றும் 2² = 4!", tg: "(-2)² = 4 & 2² = 4!" }, explain: { en: "Yes! a = ±2.", ta: "சரி! a = ±2.", tg: "Super! a = ±2." } },
    ],
    reflect: [
      { id: "r-q37-1", conceptTag: "Square Root", prompt: { en: "If a² = 9, what are ALL real values of a?", ta: "a² = 9 எனில் a = ?", tg: "a² = 9 na a = ?" }, options: ["±3","Only 3","None of the above","All of the above"], correct: 0, hint: { en: "Include the negative root too!", ta: "குறை எண்ணையும் சேர்க்கவும்!", tg: "-3-aiyum serthukonga!" }, explain: { en: "Correct! ±3.", ta: "சரி! ±3.", tg: "Correct! ±3." } },
    ],
  },
  "exercise-38": {
    topic: "comp",
    title: "Exercise 1.5 - Q5: Range of f∘g and g∘f",
    bite: [
      { id: "q38-b1", type: "match", partLabel: { en: "Match f∘g and g∘f", ta: "f∘g & g∘f பொருத்துக", tg: "Match f∘g & g∘f" }, prompt: { en: "f(x) = 2x + 1, g(x) = x². Match:", ta: "சரியானவற்றைப் பொருத்துக:", tg: "Match pannunga:" }, pairs: [{ left: "(f ∘ g)(x)", right: "2x² + 1" }, { left: "(g ∘ f)(x)", right: "(2x + 1)²" }], explain: { en: "Awesome!", ta: "அருமை!", tg: "Super!" } },
    ],
    reflect: [
      { id: "r-q38-1", conceptTag: "Range", prompt: { en: "For f(g(x)) = 2x² + 1 with x = 1, what is the output?", ta: "x = 1 எனில் 2(1)² + 1 =", tg: "x = 1 na 2(1)² + 1 =" }, options: ["3","9","4","2"], correct: 0, hint: { en: "2(1) + 1 = 3.", ta: "3.", tg: "3." }, explain: { en: "Yes! 3.", ta: "சரி! 3.", tg: "Super! 3." } },
    ],
  },
  "exercise-39": {
    topic: "comp",
    title: "Exercise 1.5 - Q6: f ∘ f and f ∘ f ∘ f",
    bite: [
      { id: "q39-b1", type: "mcq", partLabel: { en: "Find f ∘ f(x)", ta: "f ∘ f(x) காண்க", tg: "Find f ∘ f(x)" }, prompt: { en: "f(x) = x² - 1. Expand (x² - 1)² - 1:", ta: "(x² - 1)² - 1 =", tg: "(x² - 1)² - 1 =" }, options: ["x⁴ - 2x²","x⁴ - 1","x⁴ + 2x²","0"], correct: 0, hint: { en: "(x⁴ - 2x² + 1) - 1 = x⁴ - 2x².", ta: "1 - 1 = 0!", tg: "+1 - 1 cancel aagum!" }, explain: { en: "Yes! x⁴ - 2x².", ta: "சரி! x⁴ - 2x².", tg: "Super! x⁴ - 2x²." } },
    ],
    reflect: [
      { id: "r-q39-1", conceptTag: "Evaluate", prompt: { en: "For f(x) = x² - 1, what is f(f(1))?", ta: "f(f(1)) = ?", tg: "f(f(1)) = ?" }, options: ["-1","0","-2","1"], correct: 0, hint: { en: "f(1) = 0 → f(0) = -1.", ta: "f(1)=0 → f(0)=-1.", tg: "f(1)=0 → f(0)=-1." }, explain: { en: "Spot on! -1.", ta: "சரி! -1.", tg: "Super! -1." } },
    ],
  },
  "exercise-40": {
    topic: "comp",
    title: "Exercise 1.5 - Q7: One-One for x⁵, x⁴ & f ∘ g",
    bite: [
      { id: "q40-b1", type: "match", partLabel: { en: "Odd vs Even Powers", ta: "ஒற்றை vs இரட்டை அடுக்கு", tg: "Odd vs Even Powers" }, prompt: { en: "On ℝ → ℝ, match:", ta: "ஒன்றுக்கொன்றானதா எனப் பொருத்துக:", tg: "Match pannunga:" }, pairs: [{ left: "f(x) = x⁵ (odd power)", right: "One-One ✓" }, { left: "g(x) = x⁴ (even power)", right: "Not One-One ((-1)⁴ = 1⁴)" }, { left: "f∘g(x) = x²⁰ (even)", right: "Not One-One (x²⁰)" }], explain: { en: "Odd powers keep the sign (One-One); even powers make (-1)ⁿ = 1ⁿ!", ta: "ஒற்றை அடுக்கு = One-One!", tg: "Odd power = One-One!" } },
    ],
    reflect: [
      { id: "r-q40-1", conceptTag: "Even Power", prompt: { en: "Is h(x) = x² on ℝ → ℝ one-one?", ta: "h(x) = x² ஒன்றுக்கொன்றானதா?", tg: "h(x) = x² One-One-aa?" }, options: ["Yes","No, (-2)² = 2² = 4","Always true for all sets/values","False, order or condition fails"], correct: 1, hint: { en: "Both -2 and 2 give 4!", ta: "-2 மற்றும் 2 இரண்டும் 4 தரும்!", tg: "-2 & 2 rendume 4 tharum!" }, explain: { en: "Correct! Not One-One.", ta: "சரி!", tg: "Correct!" } },
    ],
  },
  "exercise-41": {
    topic: "comp",
    title: "Exercise 1.5 - Q8: Verify Associative Law",
    bite: [
      { id: "q41-b1", type: "mcq", partLabel: { en: "Part (i) • x-1, 3x+1, x²", ta: "பகுதி (i)", tg: "Part (i)" }, prompt: { en: "For f(x)=x-1, g(x)=3x+1, h(x)=x², what is (f ∘ g) ∘ h(x)?", ta: "(f ∘ g) ∘ h(x) =", tg: "(f ∘ g) ∘ h(x) =" }, options: ["3x²","3x² + 1","0","x"], correct: 0, hint: { en: "f(g(x)) = (3x+1)-1 = 3x; plug h(x)=x² → 3x².", ta: "f(g(x))=3x → 3x².", tg: "f(g(x))=3x → 3x²." }, explain: { en: "Yes! 3x².", ta: "சரி! 3x².", tg: "Super! 3x²." } },
    ],
    reflect: [
      { id: "r-q41-1", conceptTag: "Part (ii)", prompt: { en: "For f(x)=x², g(x)=2x, h(x)=x+4, what is f(g(h(0)))?", ta: "f(g(h(0))) = ?", tg: "f(g(h(0))) = ?" }, options: ["64","16","65","63"], correct: 0, hint: { en: "h(0)=4 → g(4)=8 → f(8)=64.", ta: "h(0)=4 → g(4)=8 → 8²=64.", tg: "h(0)=4 → g(4)=8 → 64." }, explain: { en: "Spot on! 64.", ta: "சரி! 64.", tg: "Super! 64." } },
    ],
  },
  "exercise-42": {
    topic: "comp",
    title: "Exercise 1.5 - Q9: Find Linear f(x)",
    bite: [
      { id: "q42-b1", type: "fill", partLabel: { en: "Find c from (0, -1)", ta: "c காண்க", tg: "Find c" }, prompt: { en: "f(x) = mx + c and f(0) = -1. What is c?", ta: "f(0) = -1 எனில் c = ?", tg: "f(0) = -1 na c = ?" }, prefix: "c = ", answer: "-1", hint: { en: "m(0) + c = -1 → c = -1.", ta: "c = -1.", tg: "c = -1." }, explain: { en: "Yes! And m = -4, so f(x) = -4x - 1.", ta: "சரி! f(x) = -4x - 1.", tg: "Super! f(x) = -4x - 1." } },
    ],
    reflect: [
      { id: "r-q42-1", conceptTag: "Check", prompt: { en: "Check f(x) = -4x - 1 at x = 2: what is f(2)?", ta: "f(2) = ?", tg: "f(2) = ?" }, options: ["-9","7","-8","-10"], correct: 0, hint: { en: "-4(2) - 1 = -8 - 1.", ta: "-8 - 1 = -9.", tg: "-8 - 1 = -9." }, explain: { en: "Yes! -9 matches (2, -9).", ta: "சரி! -9.", tg: "Super! -9." } },
    ],
  },
  "exercise-43": {
    topic: "comp",
    title: "Exercise 1.5 - Q10: Linear Circuit C(t) = 3t",
    bite: [
      { id: "q43-b1", type: "mcq", partLabel: { en: "Linearity Check", ta: "நேரியல் சரிபார்", tg: "Linearity Check" }, prompt: { en: "For C(t) = 3t, what is C(at₁ + bt₂)?", ta: "C(at₁ + bt₂) =", tg: "C(at₁ + bt₂) =" }, options: ["3at₁ + 3bt₂ = aC(t₁) + bC(t₂)","3t₁ + t₂","None of the above","All of the above"], correct: 0, hint: { en: "Distribute 3 inside the bracket!", ta: "3-ஐ உள்ளே பெருக்கவும்!", tg: "3-a ulla multiply pannunga!" }, explain: { en: "Yes! Hence C(t) is linear.", ta: "சரி! நேரியல் சார்பு.", tg: "Super! Linear!" } },
    ],
    reflect: [
      { id: "r-q43-1", conceptTag: "Linearity", prompt: { en: "Is g(t) = 3t + 1 linear in the same circuit sense (g(0) = 0)?", ta: "g(t) = 3t + 1 நேரியல் பண்பை பூர்த்தி செய்யுமா?", tg: "g(t) = 3t + 1 satisfy pannumaa?" }, options: ["No (because g(0) = 1 ≠ 0)","Yes","Always true for all sets/values","False, order or condition fails"], correct: 0, hint: { en: "Linear circuits require C(0) = 0!", ta: "C(0) = 0 இருக்க வேண்டும்!", tg: "C(0) = 0 irukkanum!" }, explain: { en: "Spot on!", ta: "சரி!", tg: "Super!" } },
    ],
  },
};

export const PREREQS_345 = {};
export const BITE_SIZED_345 = {};
export const REFLECTIONS_345 = {};

const TOPIC_META = {
  func: {
    sections: [SEC_FUNCTION_RULE, SEC_DOMAIN_CODOMAIN_RANGE, SEC_VERTICAL_LINE],
    questions: Q_FUNC_POOL,
    intro: {
      en: "Tap 'Show Answer' on each question to understand Functions, Domain & Range!",
      ta: "சார்புகள் (Functions) பற்றிப் புரிந்துகொள்ள 'விடையைக் காட்டு' தொடுங்கள்!",
      tg: "Functions purinjikka 'Show Answer' click pannunga!",
    },
  },
  types: {
    sections: [SEC_ONE_ONE_ONTO, SEC_ONTO_INTO, SEC_PIECEWISE],
    questions: Q_TYPES_POOL,
    intro: {
      en: "Tap 'Show Answer' on each question to master One-One, Onto, Into & Piecewise Functions!",
      ta: "சார்புகளின் வகைகளைப் புரிந்துகொள்ள 'விடையைக் காட்டு' தொடுங்கள்!",
      tg: "One-One, Onto, Into & Piecewise purinjikka 'Show Answer' click pannunga!",
    },
  },
  comp: {
    sections: [SEC_COMPOSITION],
    questions: Q_COMP_POOL,
    intro: {
      en: "Tap 'Show Answer' to see how (f ∘ g)(x) = f(g(x)) works!",
      ta: "(f ∘ g)(x) எவ்வாறு செயல்படுகிறது எனப் பார்க்க 'விடையைக் காட்டு' தொடுங்கள்!",
      tg: "(f ∘ g)(x) epdi work aagudhu nu paakka 'Show Answer' click pannunga!",
    },
  },
};

Object.entries(TOPIC_345_SPECS).forEach(([key, spec]) => {
  const meta = TOPIC_META[spec.topic];
  PREREQS_345[key] = makeTopicPrereq(
    { en: spec.title, ta: spec.title, tg: spec.title },
    { en: `Basics Before ${spec.title.split(":")[0]}`, ta: `${spec.title.split(":")[0]} அடிப்படைகள்`, tg: `${spec.title.split(":")[0]} Basics` },
    meta.intro,
    meta.sections,
    meta.questions
  );
  BITE_SIZED_345[key] = spec.bite;
  REFLECTIONS_345[key] = {
    title: {
      en: `Reflection: ${spec.title.split(":")[0]}`,
      ta: `சுய மதிப்பீடு: ${spec.title.split(":")[0]}`,
      tg: `Reflection: ${spec.title.split(":")[0]}`,
    },
    subtitle: {
      en: "Quick fresh 1-mark check to confirm you mastered this problem!",
      ta: "நீங்கள் கற்றதை உறுதி செய்ய 1-மதிப்பெண் கேள்வி!",
      tg: "Indha problem nalla purinjidhaa nu check pannunga!",
    },
    questions: spec.reflect,
  };
});
