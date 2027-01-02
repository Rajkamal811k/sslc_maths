import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Eye,
  EyeOff,
  HelpCircle,
  Lightbulb,
  Sparkles,
} from "lucide-react";
import { PREREQS_345 } from "../data/chapter1Topics345";

export const CHAPTER1_PREREQUISITES = {
  ...PREREQS_345,
  "example-0": {
    badge: {
      en: "Before Example 1.1",
      ta: "எடுத்துக்காட்டு 1.1-க்கு முன்",
      tg: "Example 1.1-ku Munnaadi",
    },
    page1Title: {
      en: "Basics You Need: What is A × B and n(A × B)?",
      ta: "அடிப்படைகள்: A × B மற்றும் n(A × B) என்றால் என்ன?",
      tg: "Basics Paarunga: A × B & n(A × B) na Enna?",
    },
    intro: {
      en: "Tap 'Show Answer' on each question below to learn the basics in seconds!",
      ta: "கீழே உள்ள ஒவ்வொரு கேள்வியிலும் 'விடையைக் காட்டு' என்பதைத் தொட்டு எளிதாகப் புரிந்துகொள்ளுங்கள்!",
      tg: "Keela irukura ovvoru question-kum 'Answer Kaattu' click panni easy-aa purinjikonga!",
    },
    sections: [
      {
        heading: {
          en: "What is n(A)?",
          ta: "n(A) என்றால் என்ன?",
          tg: "n(A) na Enna?",
        },
        body: {
          en: "A set is just a group of items inside curly brackets { }. n(A) simply means: how many items are inside set A?",
          ta: "கணம் என்பது { } அடைப்புக்குறிக்குள் உள்ள பொருட்களின் தொகுப்பு. n(A) என்றால் கணம் A-க்குள் எத்தனை உறுப்புகள் உள்ளன என்று எண்ணுவதுதான்!",
          tg: "Set-na { } brackets kulla irukura items-oda group. n(A)-na set A kulla motham ethana items irukku nu count panradhu dhaan!",
        },
        example: {
          en: "Example: If A = {1, 3, 5}, count them: 1, 3, 5 → 3 items. So n(A) = 3.",
          ta: "எடுத்துக்காட்டு: A = {1, 3, 5} என்றால், அதில் 3 உறுப்புகள் உள்ளன. எனவே n(A) = 3.",
          tg: "Example: A = {1, 3, 5} na, 1, 3, 5 nu 3 items irukku. Adhanaala n(A) = 3.",
        },
      },
      {
        heading: {
          en: "What is A × B (Cartesian Product)?",
          ta: "A × B (கார்டீசியன் பெருக்கல்) என்றால் என்ன?",
          tg: "A × B na Enna?",
        },
        body: {
          en: "A × B means: pick ONE item from A (first) and pair it with EVERY item from B (second), writing each pair as (from A, from B). Remember: order matters! (1, 2) is NOT the same as (2, 1), so usually A × B ≠ B × A.",
          ta: "A × B என்றால்: A-லிருந்து ஒரு உறுப்பையும் (முதலில்), B-லிருந்து ஒவ்வொரு உறுப்பையும் (இரண்டாவதாக) சேர்த்து (A, B) என ஜோடி சேர்ப்பது. வரிசை முக்கியம்! (1, 2) மற்றும் (2, 1) சமம் அல்ல, எனவே A × B ≠ B × A.",
          tg: "A × B na: A-la irundhu oru item-a FIRST vechi, B-la irukura ella items koodayum (A, B) nu pair pannanum. Order romba mukkiyam! (1, 2) um (2, 1) um onnu illa — adhanaala A × B ≠ B × A.",
        },
        example: {
          en: "Example: A = {1, 2} and B = {x, y}\n• A × B = {(1, x), (1, y), (2, x), (2, y)}  (A comes first!)\n• B × A = {(x, 1), (x, 2), (y, 1), (y, 2)}  (B comes first!)",
          ta: "எடுத்துக்காட்டு: A = {1, 2} மற்றும் B = {x, y}\n• A × B = {(1, x), (1, y), (2, x), (2, y)}  (A முதலில் வரும்!)\n• B × A = {(x, 1), (x, 2), (y, 1), (y, 2)}  (B முதலில் வரும்!)",
          tg: "Example: A = {1, 2} & B = {x, y}\n• A × B = {(1, x), (1, y), (2, x), (2, y)}  (A first varum!)\n• B × A = {(x, 1), (x, 2), (y, 1), (y, 2)}  (B first varum!)",
        },
      },
      {
        heading: {
          en: "What is n(A × B)?",
          ta: "n(A × B) என்றால் என்ன?",
          tg: "n(A × B) na Enna?",
        },
        body: {
          en: "Instead of counting every pair by hand, just multiply the counts! n(A × B) = n(A) × n(B). And since 2 × 3 = 3 × 2, n(A × B) and n(B × A) ALWAYS have the exact same count!",
          ta: "ஒவ்வொரு ஜோடியாக எண்ணாமல், எண்ணிக்கைகளைப் பெருக்கினால் போதும்! n(A × B) = n(A) × n(B). மேலும் 2 × 3 = 3 × 2 என்பதால், n(A × B) = n(B × A) எப்போதும் சமம்!",
          tg: "Ovvoru pair-aa count pannaama, just numbers-a multiply panna podhum! n(A × B) = n(A) × n(B). 2 × 3 = 3 × 2 maadhiri, n(A × B) um n(B × A) um EPPODHUME equal-aa dhaan irukkum!",
        },
        example: {
          en: "Example: If A has 2 items [n(A) = 2] and B has 3 items [n(B) = 3]:\n• n(A × B) = 2 × 3 = 6 pairs\n• n(B × A) = 3 × 2 = 6 pairs",
          ta: "எடுத்துக்காட்டு: n(A) = 2 மற்றும் n(B) = 3 எனில்:\n• n(A × B) = 2 × 3 = 6 ஜோடிகள்\n• n(B × A) = 3 × 2 = 6 ஜோடிகள்",
          tg: "Example: n(A) = 2 & n(B) = 3 na:\n• n(A × B) = 2 × 3 = 6 pairs\n• n(B × A) = 3 × 2 = 6 pairs",
        },
      },
    ],
    questions: [
      {
        id: "p1",
        prompt: {
          en: "1. If A = {10, 20, 30}, what is n(A)?",
          ta: "1. A = {10, 20, 30} எனில், n(A) எவ்வளவு?",
          tg: "1. A = {10, 20, 30} na, n(A) enna?",
        },
        options: ["2", "3", "10", "30"],
        correct: 1,
        hint: {
          en: "Count how many numbers are inside {10, 20, 30}.",
          ta: "{10, 20, 30}-க்குள் எத்தனை எண்கள் உள்ளன என எண்ணுங்கள்.",
          tg: "{10, 20, 30} kulla ethana numbers irukku nu count pannunga.",
        },
        explain: {
          en: "Nice! There are 3 elements (10, 20, 30), so n(A) = 3.",
          ta: "அருமை! 3 உறுப்புகள் உள்ளன (10, 20, 30), எனவே n(A) = 3.",
          tg: "Super! 3 items irukku (10, 20, 30), so n(A) = 3.",
        },
      },
      {
        id: "p2",
        prompt: {
          en: "2. If A = {1, 2} and B = {5}, what is A × B?",
          ta: "2. A = {1, 2} மற்றும் B = {5} எனில், A × B என்ன?",
          tg: "2. A = {1, 2} & B = {5} na, A × B enna?",
        },
        options: [
          "{(5, 1), (5, 2)}",
          "{(1, 5), (2, 5)}",
          "{1, 2, 5}",
          "{(1, 2), (5, 5)}",
        ],
        correct: 1,
        hint: {
          en: "In A × B, the number from A must come FIRST in every pair!",
          ta: "A × B-ல், A-வில் உள்ள எண் முதலில் வர வேண்டும்!",
          tg: "A × B-la, A-la irukura number dhaan FIRST varanum!",
        },
        explain: {
          en: "Spot on! Pair 1 with 5 → (1, 5), and pair 2 with 5 → (2, 5).",
          ta: "சரி! 1-ஐ 5 உடன் சேர்த்தால் (1, 5), 2-ஐ 5 உடன் சேர்த்தால் (2, 5).",
          tg: "Correct! 1 kooda 5 → (1, 5), apparam 2 kooda 5 → (2, 5).",
        },
      },
      {
        id: "p3",
        prompt: {
          en: "3. If n(A) = 3 and n(B) = 2, what is n(A × B)?",
          ta: "3. n(A) = 3 மற்றும் n(B) = 2 எனில், n(A × B) எவ்வளவு?",
          tg: "3. n(A) = 3 & n(B) = 2 na, n(A × B) enna?",
        },
        options: ["5", "6", "1", "32"],
        correct: 1,
        hint: {
          en: "Use n(A × B) = n(A) × n(B) — multiply 3 and 2!",
          ta: "n(A × B) = n(A) × n(B) — 3 மற்றும் 2-ஐ பெருக்கவும்!",
          tg: "n(A × B) = n(A) × n(B) — 3-aiyum 2-aiyum multiply pannunga!",
        },
        explain: {
          en: "Yes! n(A × B) = 3 × 2 = 6 pairs.",
          ta: "சரி! n(A × B) = 3 × 2 = 6 ஜோடிகள்.",
          tg: "Super! n(A × B) = 3 × 2 = 6 pairs.",
        },
      },
      {
        id: "p4",
        prompt: {
          en: "4. Is the pair (1, 2) equal to the pair (2, 1)?",
          ta: "4. (1, 2) என்ற ஜோடியும் (2, 1) என்ற ஜோடியும் சமமா?",
          tg: "4. (1, 2) um (2, 1) um equal-aa?",
        },
        options: ["Yes, both have 1 and 2","No, order matters in ordered pairs","Always true for all sets/values","False, order or condition fails"],
        correct: 1,
        hint: { en: "In (x, y), the first and second positions are different!", ta: "(x, y)-ல் முதல் இடமும் இரண்டாவது இடமும் வெவ்வேறு!", tg: "(x, y)-la first & second position vera vera!" },
        explain: { en: "Exactly! (1, 2) ≠ (2, 1), so A × B ≠ B × A.", ta: "சரி! (1, 2) ≠ (2, 1).", tg: "Correct! (1, 2) ≠ (2, 1)." },
      },
      {
        id: "p5",
        prompt: { en: "5. If B = {2, 3} and A = {1, 3, 5}, what is the FIRST pair in B × A?", ta: "5. B = {2, 3}, A = {1, 3, 5} எனில் B × A-ல் முதல் ஜோடி எது?", tg: "5. B = {2, 3}, A = {1, 3, 5} na B × A-la FIRST pair edhu?" },
        options: ["(1, 2)","(2, 1)","(2, 3)","∅ (Empty set)"],
        correct: 1,
        hint: { en: "In B × A, pick from B first (2), then from A (1).", ta: "B × A-ல் B முதலில் (2), A இரண்டாவது (1).", tg: "B × A-la B first (2), A second (1)." },
        explain: { en: "Yes! (2, 1).", ta: "சரி! (2, 1).", tg: "Super! (2, 1)." },
      },
      {
        id: "p6",
        prompt: { en: "6. If n(A) = 4 and n(B) = 3, what is n(B × A)?", ta: "6. n(A) = 4, n(B) = 3 எனில் n(B × A) எவ்வளவு?", tg: "6. n(A) = 4, n(B) = 3 na n(B × A) enna?" },
        options: ["7","12","1","8"],
        correct: 1,
        hint: { en: "n(B × A) = n(B) × n(A) = 3 × 4.", ta: "3 × 4 = 12.", tg: "3 × 4 = 12." },
        explain: { en: "Spot on! 12 pairs.", ta: "சரி! 12 ஜோடிகள்.", tg: "Super! 12 pairs." },
      },
    ],
  },
  "example-1": {
    badge: { en: "Before Example 1.2", ta: "எடுத்துக்காட்டு 1.2-க்கு முன்", tg: "Example 1.2-ku Munnaadi" },
    page1Title: {
      en: "Basics: Finding A and B from A × B",
      ta: "அடிப்படை: A × B-லிருந்து A, B கண்டறிதல்",
      tg: "Basics: A × B-la irundhu A & B Epdi Kandupidikradhu?",
    },
    intro: {
      en: "Tap 'Show Answer' to see how to find A and B from A × B.",
      ta: "A × B-லிருந்து A மற்றும் B-ஐ எப்படிக் கண்டுபிடிப்பது எனப் பார்க்க 'விடையைக் காட்டு' தொடுங்கள்.",
      tg: "A × B-la irundhu A & B epdi kandupidikradhu nu paakka 'Answer Kaattu' click pannunga.",
    },
    sections: [
      {
        heading: { en: "How do we find A and B from A × B?", ta: "A × B-லிருந்து A, B எப்படிக் காண்பது?", tg: "A × B-la irundhu A & B Epdi Kandupidikradhu?" },
        body: {
          en: "Collect unique first coordinates for A, and unique second coordinates for B.",
          ta: "முதல் எண்களைச் சேர்த்து A எனவும், இரண்டாவது எண்களைச் சேர்த்து B எனவும் எழுதவும்.",
          tg: "First coordinates-a eduthu A-la podunga, second coordinates-a eduthu B-la podunga.",
        },
        example: {
          en: "Example: If A × B = {(1, 7), (1, 8), (2, 7), (2, 8)}\n• First numbers: 1, 1, 2, 2 → A = {1, 2}\n• Second numbers: 7, 8, 7, 8 → B = {7, 8}",
          ta: "எடுத்துக்காட்டு: A × B = {(1, 7), (1, 8), (2, 7), (2, 8)}\n• முதல் எண்கள் → A = {1, 2}\n• இரண்டாவது எண்கள் → B = {7, 8}",
          tg: "Example: A × B = {(1, 7), (1, 8), (2, 7), (2, 8)}\n• First numbers → A = {1, 2}\n• Second numbers → B = {7, 8}",
        },
      },
    ],
    questions: [
      {
        id: "ex1-p1",
        prompt: {
          en: "1. In A × B = {(4, 9), (4, 10)}, which set gets the FIRST number 4?",
          ta: "1. A × B = {(4, 9), (4, 10)} எனில், முதல் எண் 4 எந்தக் கணத்திற்குச் செல்லும்?",
          tg: "1. A × B = {(4, 9), (4, 10)} na, FIRST number 4 endha set-ku pogum?",
        },
        options: ["Set A","Set B","Both A and B","Neither A nor B"],
        correct: 0,
        hint: { en: "In A × B, A is first!", ta: "A × B-ல் A முதலில் உள்ளது!", tg: "A × B-la A dhaan first!" },
        explain: { en: "Yes! First coordinates belong to A.", ta: "சரி! முதல் எண்கள் A-வுக்குச் சொந்தம்.", tg: "Super! First numbers A-ku pogum." },
      },
      {
        id: "ex1-p2",
        prompt: {
          en: "2. If first numbers are 3, 3, 5, 5, what is set A?",
          ta: "2. முதல் எண்கள் 3, 3, 5, 5 எனில், கணம் A என்ன?",
          tg: "2. First numbers 3, 3, 5, 5 na, set A enna?",
        },
        options: ["{3, 3, 5, 5}","{3, 5}","∅ (Empty set)","{0}"],
        correct: 1,
        hint: { en: "Sets never write duplicate numbers twice!", ta: "கணத்தில் ஒரே எண்ணை இரண்டு முறை எழுதக் கூடாது!", tg: "Set-la duplicate numbers thirumba ezhudha koodadhu!" },
        explain: { en: "Correct! Write each unique number once: {3, 5}.", ta: "சரி! ஒவ்வொரு எண்ணையும் ஒரு முறை எழுதவும்: {3, 5}.", tg: "Correct! Oru vaati mattum ezhudhunga: {3, 5}." },
      },
      {
        id: "ex1-p3",
        prompt: { en: "3. In A × B = {(4, 9), (4, 10)}, what is set B?", ta: "3. A × B = {(4, 9), (4, 10)} எனில் B என்ன?", tg: "3. A × B = {(4, 9), (4, 10)} na B enna?" },
        options: ["{4}","{9, 10}","{4, 9}","∅ (Empty set)"],
        correct: 1,
        hint: { en: "Take all SECOND numbers!", ta: "இரண்டாவது எண்களை எடுக்கவும்!", tg: "SECOND numbers edunga!" },
        explain: { en: "Yes! B = {9, 10}.", ta: "சரி! B = {9, 10}.", tg: "Super! B = {9, 10}." },
      },
      {
        id: "ex1-p4",
        prompt: { en: "4. If A × B = {(1, 5), (2, 5), (3, 5)}, what is n(A)?", ta: "4. A × B = {(1, 5), (2, 5), (3, 5)} எனில் n(A) எவ்வளவு?", tg: "4. A × B = {(1, 5), (2, 5), (3, 5)} na n(A) enna?" },
        options: ["1","3","5","2"],
        correct: 1,
        hint: { en: "A = {1, 2, 3} has 3 numbers.", ta: "A = {1, 2, 3}-ல் 3 எண்கள்.", tg: "A = {1, 2, 3}-la 3 items." },
        explain: { en: "Spot on! n(A) = 3.", ta: "சரி! n(A) = 3.", tg: "Super! n(A) = 3." },
      },
    ],
  },
  "example-2": {
    badge: { en: "Before Example 1.3", ta: "எடுத்துக்காட்டு 1.3-க்கு முன்", tg: "Example 1.3-ku Munnaadi" },
    page1Title: {
      en: "Basics: ℕ, 𝕎, Union (∪) & Intersection (∩)",
      ta: "அடிப்படை: ℕ, 𝕎, சேர்ப்பு (∪) & வெட்டு (∩)",
      tg: "Basics: ℕ, 𝕎, Union (∪) & Intersection (∩)",
    },
    intro: {
      en: "Tap 'Show Answer' on each question to understand ℕ, 𝕎, ∪, and ∩.",
      ta: "ℕ, 𝕎, ∪, ∩ ஆகியவற்றைப் புரிந்துகொள்ள ஒவ்வொரு கேள்வியிலும் 'விடையைக் காட்டு' தொடுங்கள்.",
      tg: "ℕ, 𝕎, ∪, ∩ purinjikka ovvoru question-kum 'Answer Kaattu' click pannunga!",
    },
    sections: [
      {
        heading: { en: "What is ℕ (Natural) vs 𝕎 (Whole) Numbers?", ta: "இயல் எண்கள் (ℕ) vs முழு எண்கள் (𝕎) என்றால் என்ன?", tg: "ℕ vs 𝕎 Numbers na Enna?" },
        body: {
          en: "ℕ starts at 1: {1, 2, 3, ...}. 𝕎 starts at 0: {0, 1, 2, 3, ...}. Watch '<' (strictly smaller) vs '≤' (smaller or equal)!",
          ta: "ℕ = {1, 2, 3, ...} (1-ல் தொடங்கும்). 𝕎 = {0, 1, 2, 3, ...} (0-ல் தொடங்கும்).",
          tg: "ℕ na 1-la start aagum {1, 2, 3...}. 𝕎 na 0-la start aagum {0, 1, 2, 3...}.",
        },
        example: {
          en: "• 1 < x < 4 in ℕ → {2, 3}\n• 0 ≤ x < 2 in 𝕎 → {0, 1}",
          ta: "• 1 < x < 4 (ℕ) → {2, 3}\n• 0 ≤ x < 2 (𝕎) → {0, 1}",
          tg: "• 1 < x < 4 (ℕ) → {2, 3}\n• 0 ≤ x < 2 (𝕎) → {0, 1}",
        },
      },
      {
        heading: { en: "What is Union (∪)?", ta: "சேர்ப்பு (∪) என்றால் என்ன?", tg: "Union (∪) na Enna?" },
        body: {
          en: "B ∪ C means combine ALL items from B and C together (write repeats only once).",
          ta: "B ∪ C என்றால் B மற்றும் C இரண்டிலும் உள்ள அனைத்து உறுப்புகளையும் சேர்த்து எழுதுவது.",
          tg: "B ∪ C na B & C renduthulayum irukura ELLA items-aiyum serthu ezhudhuradhu.",
        },
        example: {
          en: "If B = {0, 1} and C = {1, 2} → B ∪ C = {0, 1, 2}",
          ta: "B = {0, 1}, C = {1, 2} → B ∪ C = {0, 1, 2}",
          tg: "B = {0, 1}, C = {1, 2} → B ∪ C = {0, 1, 2}",
        },
      },
      {
        heading: { en: "What is Intersection (∩)?", ta: "வெட்டு (∩) என்றால் என்ன?", tg: "Intersection (∩) na Enna?" },
        body: {
          en: "B ∩ C means pick ONLY the common items present in BOTH B and C.",
          ta: "B ∩ C என்றால் B மற்றும் C இரண்டிலும் பொதுவாக உள்ள உறுப்புகள் மட்டும்.",
          tg: "B ∩ C na B & C renduthulayum COMMON-aa irukura items mattum!",
        },
        example: {
          en: "If B = {0, 1} and C = {1, 2} → B ∩ C = {1}",
          ta: "B = {0, 1}, C = {1, 2} → B ∩ C = {1}",
          tg: "B = {0, 1}, C = {1, 2} → B ∩ C = {1}",
        },
      },
    ],
    questions: [
      {
        id: "ex2-p1",
        prompt: { en: "1. [ℕ vs 𝕎] Which number is in 𝕎 (Whole) but NOT in ℕ (Natural)?", ta: "1. [ℕ vs 𝕎] 𝕎-ல் இருந்து ℕ-ல் இல்லாத எண் எது?", tg: "1. [ℕ vs 𝕎] 𝕎-la irukkum, ℕ-la irukkaadha number edhu?" },
        options: ["0","1","2","-1"],
        correct: 0,
        hint: { en: "𝕎 starts from 0, ℕ starts from 1.", ta: "𝕎 என்பது 0-ல் தொடங்கும்.", tg: "𝕎 0-la start aagum." },
        explain: { en: "Right! 0 is in 𝕎, not in ℕ.", ta: "சரி! 0.", tg: "Super! 0 dhaan." },
      },
      {
        id: "ex2-p2",
        prompt: { en: "2. [< vs ≤] List {x ∈ ℕ | 1 < x < 4}:", ta: "2. [< vs ≤] {x ∈ ℕ | 1 < x < 4} என்பது எது?", tg: "2. [< vs ≤] {x ∈ ℕ | 1 < x < 4} enna?" },
        options: ["{1, 2, 3, 4}","{2, 3}","{1, 2, 3}","∅ (Empty set)"],
        correct: 1,
        hint: { en: "'<' means strictly between 1 and 4 (do NOT include 1 or 4).", ta: "1 மற்றும் 4-க்கு இடையில் உள்ளவை மட்டும்.", tg: "1 & 4 varaadhu, naduvula irukura numbers mattum." },
        explain: { en: "Yes! {2, 3}.", ta: "சரி! {2, 3}.", tg: "Super! {2, 3}." },
      },
      {
        id: "ex2-p3",
        prompt: { en: "3. [Union ∪] If B = {0, 1} and C = {1, 2}, what is B ∪ C?", ta: "3. [சேர்ப்பு ∪] B = {0, 1}, C = {1, 2} எனில் B ∪ C என்ன?", tg: "3. [Union ∪] B = {0, 1}, C = {1, 2} na B ∪ C enna?" },
        options: ["{1}","{0, 1, 2}","{0, 2}","∅ (Empty set)"],
        correct: 1,
        hint: { en: "Union (∪) joins ALL items from both sets (no repeats).", ta: "∪ இரண்டிலும் உள்ள அனைத்தையும் சேர்க்கும்!", tg: "Union (∪) renduthulayum irukura ELLA items-aiyum serkkum!" },
        explain: { en: "Great! B ∪ C = {0, 1, 2}.", ta: "அருமை! {0, 1, 2}.", tg: "Super! {0, 1, 2}." },
      },
      {
        id: "ex2-p4",
        prompt: { en: "4. [Union ∪] If P = {2, 4} and Q = {6, 8}, what is P ∪ Q?", ta: "4. [சேர்ப்பு ∪] P = {2, 4}, Q = {6, 8} எனில் P ∪ Q என்ன?", tg: "4. [Union ∪] P = {2, 4}, Q = {6, 8} na P ∪ Q enna?" },
        options: ["∅","{2, 4, 6, 8}","{2, 8}","∅ (Empty set)"],
        correct: 1,
        hint: { en: "Put all items from P and Q into one set!", ta: "எல்லாவற்றையும் ஒன்றாக எழுதுங்கள்!", tg: "Ellaathaiyum ore set-la podunga!" },
        explain: { en: "Yes! {2, 4, 6, 8}.", ta: "சரி! {2, 4, 6, 8}.", tg: "Correct! {2, 4, 6, 8}." },
      },
      {
        id: "ex2-p5",
        prompt: { en: "5. [Union ∪] If X = {1, 2, 3} and Y = {2, 3}, what is X ∪ Y?", ta: "5. [சேர்ப்பு ∪] X = {1, 2, 3}, Y = {2, 3} எனில் X ∪ Y என்ன?", tg: "5. [Union ∪] X = {1, 2, 3}, Y = {2, 3} na X ∪ Y enna?" },
        options: ["{2, 3}","{1, 2, 3}","{1}","∅ (Empty set)"],
        correct: 1,
        hint: { en: "Combine X and Y without repeating 2 and 3.", ta: "2, 3-ஐத் திரும்ப எழுதாமல் சேர்க்கவும்.", tg: "2, 3 repeat pannaama serthukonga." },
        explain: { en: "Spot on! {1, 2, 3}.", ta: "சரி! {1, 2, 3}.", tg: "Super! {1, 2, 3}." },
      },
      {
        id: "ex2-p6",
        prompt: { en: "6. [Intersection ∩] If B = {0, 1} and C = {1, 2}, what is B ∩ C?", ta: "6. [வெட்டு ∩] B = {0, 1}, C = {1, 2} எனில் B ∩ C என்ன?", tg: "6. [Intersection ∩] B = {0, 1}, C = {1, 2} na B ∩ C enna?" },
        options: ["{0, 1, 2}","{1}","{0, 2}","∅ (Empty set)"],
        correct: 1,
        hint: { en: "∩ means ONLY the common item in BOTH sets.", ta: "∩ என்றால் இரண்டிலும் பொதுவானது மட்டும்.", tg: "∩ na renduthulayum common-aa irukuradhu mattum." },
        explain: { en: "Yes! Only 1 is in both B and C.", ta: "சரி! 1 மட்டுமே பொதுவானது.", tg: "Correct! 1 mattum dhaan." },
      },
      {
        id: "ex2-p7",
        prompt: { en: "7. [Intersection ∩] If P = {2, 4} and Q = {6, 8}, what is P ∩ Q?", ta: "7. [வெட்டு ∩] P = {2, 4}, Q = {6, 8} எனில் P ∩ Q என்ன?", tg: "7. [Intersection ∩] P = {2, 4}, Q = {6, 8} na P ∩ Q enna?" },
        options: ["{2, 4, 6, 8}","∅ (no common items)","∅ (Empty set)","{0}"],
        correct: 1,
        hint: { en: "Are any numbers in BOTH P and Q?", ta: "இரண்டிலும் பொதுவான எண் உள்ளதா?", tg: "Renduthulayum common number edhavadhu irukkaa?" },
        explain: { en: "Right! Nothing is common, so P ∩ Q = ∅.", ta: "சரி! பொதுவான எண் இல்லை, எனவே ∅.", tg: "Super! Common illa, so ∅." },
      },
      {
        id: "ex2-p8",
        prompt: { en: "8. [Union vs Intersection] Which symbol means 'ALL items together'?", ta: "8. 'அனைத்தும் சேர்த்து' என்பதைக் குறிக்கும் குறியீடு எது?", tg: "8. 'Ellaam Serthu' nu arttham tharra symbol edhu?" },
        options: ["∪ (Union)","∩ (Intersection)","None of the above","All of the above"],
        correct: 0,
        hint: { en: "U stands for Union (Unite everything!).", ta: "U என்றால் Union (சேர்ப்பு).", tg: "U na Union (Unite)." },
        explain: { en: "Nailed it! ∪ = Union (all), ∩ = Intersection (common).", ta: "சூப்பர்! ∪ = சேர்ப்பு, ∩ = வெட்டு.", tg: "Kalakkitinga! ∪ = all, ∩ = common." },
      },
    ],
  },
  "exercise-0": {
    badge: { en: "Before Exercise 1.1 - Q1", ta: "பயிற்சி 1.1 - வினா 1-க்கு முன்", tg: "Exercise 1.1 Q1-ku Munnaadi" },
    page1Title: {
      en: "Basics: Self-Product (A × A) & Empty Set (∅)",
      ta: "அடிப்படை: A × A மற்றும் வெற்றுக் கணம் (∅)",
      tg: "Basics: A × A & Empty Set (∅)",
    },
    intro: {
      en: "Q1 has negative numbers, A × A, and an empty set ∅. Here is the quick rule!",
      ta: "வினா 1-ல் குறை எண்கள், A × A மற்றும் ∅ உள்ளன. எளிய விதியைப் பார்ப்போம்!",
      tg: "Q1-la negative numbers, A × A, apparam ∅ varudhu. Simple rule paarunga!",
    },
    sections: [
      {
        heading: { en: "What is A × A and Empty Set ∅?", ta: "A × A மற்றும் வெற்றுக் கணம் (∅) என்றால் என்ன?", tg: "A × A & Empty Set ∅ na Enna?" },
        body: {
          en: "• A × A means pair every item in A with every item in A (including itself!).\n• ∅ means 0 items. Multiplying anything by 0 gives nothing, so A × ∅ = ∅!",
          ta: "• A × A என்றால் A-வை A-வுடனேயே ஜோடி சேர்ப்பது.\n• ∅ என்றால் 0 உறுப்புகள். எனவே A × ∅ = ∅!",
          tg: "• A × A na A-va A koodave pair panradhu.\n• ∅ na 0 items. So A × ∅ = ∅ (oru pair-um varaadhu)!",
        },
        example: {
          en: "If A = {p, q} → A × A = {(p, p), (p, q), (q, p), (q, q)}\nIf B = ∅ → A × B = ∅",
          ta: "A = {p, q} → A × A = {(p, p), (p, q), (q, p), (q, q)}\nB = ∅ → A × B = ∅",
          tg: "A = {p, q} → A × A = {(p, p), (p, q), (q, p), (q, q)}\nB = ∅ → A × B = ∅",
        },
      },
    ],
    questions: [
      {
        id: "q0-p1",
        prompt: { en: "1. If A = {m, n} and B = ∅ (empty), what is A × B?", ta: "1. A = {m, n}, B = ∅ எனில் A × B என்ன?", tg: "1. A = {m, n}, B = ∅ na, A × B enna?" },
        options: ["{(m, n)}","∅ (empty set)","{(n, m)}","∅ (Empty set)"],
        correct: 1,
        hint: { en: "B has 0 items, so no pairs can be formed!", ta: "B-ல் உறுப்புகள் இல்லை!", tg: "B-la onnume illa, so pair panna mudiyadhu!" },
        explain: { en: "Yes! Any set × ∅ is always ∅.", ta: "சரி! எந்தக் கணம் × ∅ = ∅.", tg: "Super! Always ∅." },
      },
      {
        id: "q0-p2",
        prompt: { en: "2. If A has 2 items {p, q}, how many pairs are in A × A?", ta: "2. A = {p, q} எனில் A × A-ல் எத்தனை ஜோடிகள்?", tg: "2. A = {p, q} na A × A-la ethana pairs varum?" },
        options: ["2","4","3","1"],
        correct: 1,
        hint: { en: "n(A × A) = n(A) × n(A) = 2 × 2.", ta: "2 × 2 = ?", tg: "2 × 2 = ?" },
        explain: { en: "Correct! 2 × 2 = 4 pairs.", ta: "சரி! 2 × 2 = 4 ஜோடிகள்.", tg: "Correct! 4 pairs." },
      },
      {
        id: "q0-p3",
        prompt: { en: "3. In A = {2, -2, 3} and B = {1, -4}, which pair is in A × B?", ta: "3. A = {2, -2, 3}, B = {1, -4} எனில் A × B-ல் வரும் ஜோடி எது?", tg: "3. A = {2, -2, 3}, B = {1, -4} na A × B-la varra pair edhu?" },
        options: ["(1, 2)","(-2, -4)","(-4, 3)","(2, 1)"],
        correct: 1,
        hint: { en: "First number from A, second number from B!", ta: "முதல் எண் A-லிருந்து, இரண்டாவது B-லிருந்து!", tg: "First A-la irundhu, second B-la irundhu!" },
        explain: { en: "Yes! -2 is in A and -4 is in B → (-2, -4).", ta: "சரி! (-2, -4).", tg: "Super! (-2, -4)." },
      },
      {
        id: "q0-p4",
        prompt: { en: "4. What is ∅ × A?", ta: "4. ∅ × A என்ன?", tg: "4. ∅ × A enna?" },
        options: ["A","∅","None of the above","All of the above"],
        correct: 1,
        hint: { en: "Empty set × any set is always empty!", ta: "வெற்றுக் கணம் × எதுவும் = ∅.", tg: "Empty × anything = ∅." },
        explain: { en: "Spot on! ∅.", ta: "சரி! ∅.", tg: "Super! ∅." },
      },
    ],
  },
  "exercise-1": {
    badge: { en: "Before Exercise 1.1 - Q2", ta: "பயிற்சி 1.1 - வினா 2-க்கு முன்", tg: "Exercise 1.1 Q2-ku Munnaadi" },
    page1Title: { en: "Basics: Prime Numbers Less Than 10", ta: "அடிப்படை: 10-க்குக் குறைவான பகா எண்கள்", tg: "Basics: 10-ku Kuraivaana Prime Numbers" },
    intro: {
      en: "Q2 gives B as 'prime numbers less than 10'. Let's list them correctly!",
      ta: "வினா 2-ல் '10-க்குக் குறைவான பகா எண்கள்' எனக் கொடுக்கப்பட்டுள்ளது.",
      tg: "Q2-la B = 'prime numbers less than 10' nu kuduthurukanga. Adhu enna nu paarpom!",
    },
    sections: [
      {
        heading: { en: "What are Prime Numbers < 10?", ta: "10-க்குக் குறைவான பகா எண்கள் எவை?", tg: "10-ku kuraivaana Prime Numbers edhu?" },
        body: {
          en: "A prime number has only 2 factors (1 and itself). Note: 1 is NOT prime, and 2 is the smallest prime!",
          ta: "1 பகா எண் அல்ல! 2 மிகச்சிறிய பகா எண்.",
          tg: "1 prime number illa! 2 dhaan smallest prime number.",
        },
        example: { en: "Prime numbers < 10 = {2, 3, 5, 7}", ta: "10-க்குக் குறைவான பகா எண்கள் = {2, 3, 5, 7}", tg: "Prime numbers < 10 = {2, 3, 5, 7}" },
      },
    ],
    questions: [
      {
        id: "q1-p1",
        prompt: { en: "1. Which list has ALL prime numbers less than 10?", ta: "1. 10-க்குக் குறைவான பகா எண்கள் எவை?", tg: "1. 10-ku kuraivaana prime numbers edhu?" },
        options: ["{1, 3, 5, 7}","{2, 3, 5, 7}","∅ (Empty set)","{0}"],
        correct: 1,
        hint: { en: "1 is not prime, and 2 IS prime!", ta: "1 பகா எண் அல்ல, 2 பகா எண்!", tg: "1 prime illa, 2 dhaan prime!" },
        explain: { en: "Yes! {2, 3, 5, 7}.", ta: "சரி! {2, 3, 5, 7}.", tg: "Super! {2, 3, 5, 7}." },
      },
      {
        id: "q1-p2",
        prompt: { en: "2. Is 1 a prime number?", ta: "2. 1 ஒரு பகா எண்ணா?", tg: "2. 1 oru prime number-aa?" },
        options: ["Yes","No, 1 is neither prime nor composite","Always true for all sets/values","False, order or condition fails"],
        correct: 1,
        hint: { en: "Primes must have exactly 2 factors (1 and itself).", ta: "பகா எண்ணுக்கு 2 காரணிகள் இருக்க வேண்டும்.", tg: "Prime-ku 2 factors irukkanum." },
        explain: { en: "Correct! 1 is NOT prime.", ta: "சரி! 1 பகா எண் அல்ல.", tg: "Correct! 1 prime illa." },
      },
      {
        id: "q1-p3",
        prompt: { en: "3. Is 9 a prime number?", ta: "3. 9 ஒரு பகா எண்ணா?", tg: "3. 9 oru prime number-aa?" },
        options: ["Yes","No, because 9 = 3 × 3","Always true for all sets/values","False, order or condition fails"],
        correct: 1,
        hint: { en: "Can 9 be divided by 3?", ta: "9 என்பது 3-ஆல் வகுபடுமா?", tg: "9 three-aala divide aagumaa?" },
        explain: { en: "Right! 9 = 3 × 3, so 9 is NOT prime.", ta: "சரி! 9 பகா எண் அல்ல.", tg: "Super! 9 prime illa." },
      },
    ],
  },
  "exercise-2": {
    badge: { en: "Before Exercise 1.1 - Q3", ta: "பயிற்சி 1.1 - வினா 3-க்கு முன்", tg: "Exercise 1.1 Q3-ku Munnaadi" },
    page1Title: { en: "Basics: Careful! This is B × A (Not A × B)", ta: "அடிப்படை: கவனம்! இது B × A", tg: "Basics: Careful! Idhu B × A" },
    intro: {
      en: "In Q3, they give B × A instead of A × B! So the order is flipped.",
      ta: "வினா 3-ல் A × B-க்குப் பதிலாக B × A கொடுக்கப்பட்டுள்ளது!",
      tg: "Q3-la A × B illa, B × A kuduthurukanga! So order maari irukkum.",
    },
    sections: [
      {
        heading: { en: "In B × A, which set comes first?", ta: "B × A-ல் எந்தக் கணம் முதலில் வரும்?", tg: "B × A-la endha set FIRST varum?" },
        body: {
          en: "First coordinates form set B, and second coordinates form set A!",
          ta: "முதல் எண்கள் கணம் B, இரண்டாவது எண்கள் கணம் A!",
          tg: "First numbers ellam B, second numbers ellam A!",
        },
        example: { en: "If B × A = {(0, 3), (0, 4)} → B = {0}, A = {3, 4}", ta: "B × A = {(0, 3), (0, 4)} → B = {0}, A = {3, 4}", tg: "B × A = {(0, 3), (0, 4)} → B = {0}, A = {3, 4}" },
      },
    ],
    questions: [
      {
        id: "q2-p1",
        prompt: { en: "1. In B × A = {(-2, 3), (0, 4)}, which set gets the SECOND numbers (3, 4)?", ta: "1. B × A-ல் இரண்டாவது எண்கள் (3, 4) எந்தக் கணம்?", tg: "1. B × A-la SECOND numbers (3, 4) endha set?" },
        options: ["Set B","Set A","Both A and B","Neither A nor B"],
        correct: 1,
        hint: { en: "In B × A, A is in the second spot.", ta: "B × A-ல் A இரண்டாவது இடத்தில் உள்ளது.", tg: "B × A-la A second spot-la irukku." },
        explain: { en: "Right! Second coordinates form A.", ta: "சரி! இரண்டாவது எண்கள் A.", tg: "Super! Second numbers A." },
      },
      {
        id: "q2-p2",
        prompt: { en: "2. In B × A = {(7, 1), (8, 1)}, what is set B?", ta: "2. B × A = {(7, 1), (8, 1)} எனில் B என்ன?", tg: "2. B × A = {(7, 1), (8, 1)} na B enna?" },
        options: ["{1}","{7, 8}","∅ (Empty set)","{0}"],
        correct: 1,
        hint: { en: "B is the FIRST set in B × A.", ta: "B × A-ல் B முதல் கணம்.", tg: "B × A-la B first set." },
        explain: { en: "Yes! B = {7, 8}.", ta: "சரி! B = {7, 8}.", tg: "Super! B = {7, 8}." },
      },
      {
        id: "q2-p3",
        prompt: { en: "3. If B has 3 items and A has 2 items, how many pairs in B × A?", ta: "3. B-ல் 3, A-ல் 2 உறுப்புகள் எனில் B × A-ல் எத்தனை ஜோடிகள்?", tg: "3. B-la 3, A-la 2 items na B × A-la ethana pairs?" },
        options: ["5","6","4","7"],
        correct: 1,
        hint: { en: "3 × 2 = 6.", ta: "3 × 2 = 6.", tg: "3 × 2 = 6." },
        explain: { en: "Spot on! 6 pairs.", ta: "சரி! 6 ஜோடிகள்.", tg: "Super! 6 pairs." },
      },
    ],
  },
  "exercise-3": {
    badge: { en: "Before Exercise 1.1 - Q4", ta: "பயிற்சி 1.1 - வினா 4-க்கு முன்", tg: "Exercise 1.1 Q4-ku Munnaadi" },
    page1Title: { en: "Basics: Intersection of Pair Sets", ta: "அடிப்படை: ஜோடிகளின் வெட்டு (∩)", tg: "Basics: Pair Sets Intersection (∩)" },
    intro: {
      en: "Q4 compares A × A with (B × B) ∩ (C × C). Remember: ∩ means pairs present in BOTH!",
      ta: "வினா 4-ல் (B × B) ∩ (C × C) என்பது இரண்டிலும் பொதுவான ஜோடிகள்.",
      tg: "Q4-la (B × B) ∩ (C × C) na renduthulayum common-aa irukura pairs!",
    },
    sections: [
      {
        heading: { en: "What is (B × B) ∩ (C × C)?", ta: "(B × B) ∩ (C × C) என்றால் என்ன?", tg: "(B × B) ∩ (C × C) na Enna?" },
        body: {
          en: "First list B × B and C × C, then pick only the exact pairs that appear in BOTH sets.",
          ta: "B × B மற்றும் C × C இரண்டிலும் உள்ள பொதுவான ஜோடிகளைத் தேர்ந்தெடுக்கவும்.",
          tg: "B × B & C × C rendulayum same-aa irukura pairs-a mattum eduthukonga.",
        },
        example: { en: "If B = {4, 5, 6} and C = {5, 6, 7}, common numbers are {5, 6} = A!", ta: "B = {4, 5, 6}, C = {5, 6, 7} → பொதுவானவை {5, 6} = A!", tg: "B = {4, 5, 6}, C = {5, 6, 7} → common {5, 6} = A!" },
      },
    ],
    questions: [
      {
        id: "q3-p1",
        prompt: { en: "1. If B = {4, 5, 6} and C = {5, 6, 7}, what is B ∩ C?", ta: "1. B = {4, 5, 6}, C = {5, 6, 7} எனில் B ∩ C என்ன?", tg: "1. B = {4, 5, 6}, C = {5, 6, 7} na B ∩ C enna?" },
        options: ["{4, 7}","{5, 6}","∅ (Empty set)","{0}"],
        correct: 1,
        hint: { en: "Pick numbers present in BOTH B and C.", ta: "இரண்டிலும் உள்ள எண்கள்.", tg: "Renduthulayum irukura numbers." },
        explain: { en: "Yes! {5, 6}.", ta: "சரி! {5, 6}.", tg: "Super! {5, 6}." },
      },
      {
        id: "q3-p2",
        prompt: { en: "2. If B = {4, 5, 6}, how many pairs are in B × B?", ta: "2. B = {4, 5, 6} எனில் B × B-ல் எத்தனை ஜோடிகள்?", tg: "2. B = {4, 5, 6} na B × B-la ethana pairs?" },
        options: ["6","9","7","5"],
        correct: 1,
        hint: { en: "3 × 3 = 9.", ta: "3 × 3 = 9.", tg: "3 × 3 = 9." },
        explain: { en: "Right! 9 pairs.", ta: "சரி! 9 ஜோடிகள்.", tg: "Super! 9 pairs." },
      },
      {
        id: "q3-p3",
        prompt: { en: "3. Is (4, 5) in C × C when C = {5, 6, 7}?", ta: "3. C = {5, 6, 7} எனில் (4, 5) என்பது C × C-ல் இருக்குமா?", tg: "3. C = {5, 6, 7} na (4, 5) C × C-la irukkumaa?" },
        options: ["Yes","No, because 4 is not in C","Always true for all sets/values","False, order or condition fails"],
        correct: 1,
        hint: { en: "Check if 4 is in C = {5, 6, 7}.", ta: "4 என்பது C-ல் உள்ளதா?", tg: "4 C-la irukkaa?" },
        explain: { en: "Correct! 4 is not in C, so (4, 5) is NOT in (B × B) ∩ (C × C).", ta: "சரி! 4 C-ல் இல்லை.", tg: "Correct! 4 C-la illa." },
      },
    ],
  },
  "exercise-4": {
    badge: { en: "Before Exercise 1.1 - Q5", ta: "பயிற்சி 1.1 - வினா 5-க்கு முன்", tg: "Exercise 1.1 Q5-ku Munnaadi" },
    page1Title: { en: "Basics: Find Intersections First, Then Multiply", ta: "அடிப்படை: முதலில் வெட்டு (∩), பிறகு பெருக்கல் (×)", tg: "Basics: Modhalla ∩, Apparam ×" },
    intro: {
      en: "Q5 checks (A ∩ C) × (B ∩ D) = (A × B) ∩ (C × D). Work inside brackets first!",
      ta: "வினா 5-ல் முதலில் அடைப்புக்குறிக்குள் உள்ள A ∩ C, B ∩ D காண்க.",
      tg: "Q5-la modhalla bracket kulla irukura A ∩ C & B ∩ D kandupidinga!",
    },
    sections: [
      {
        heading: { en: "How to solve (A ∩ C) × (B ∩ D)?", ta: "(A ∩ C) × (B ∩ D) எப்படிக் காண்பது?", tg: "(A ∩ C) × (B ∩ D) epdi poduradhu?" },
        body: {
          en: "For LHS: find A ∩ C and B ∩ D first, then take their Cartesian product.",
          ta: "இடப்பக்கம்: முதலில் A ∩ C மற்றும் B ∩ D கண்டுபிடித்து பிறகு × செய்க.",
          tg: "LHS-ku: modhalla A ∩ C, B ∩ D kandupidichitu apparam × pannunga.",
        },
        example: { en: "A = {1, 2, 3}, C = {3, 4} → A ∩ C = {3}", ta: "A = {1, 2, 3}, C = {3, 4} → A ∩ C = {3}", tg: "A = {1, 2, 3}, C = {3, 4} → A ∩ C = {3}" },
      },
    ],
    questions: [
      {
        id: "q4-p1",
        prompt: { en: "1. If B = {2, 3, 5} and D = {1, 3, 5}, what is B ∩ D?", ta: "1. B = {2, 3, 5}, D = {1, 3, 5} எனில் B ∩ D என்ன?", tg: "1. B = {2, 3, 5}, D = {1, 3, 5} na B ∩ D enna?" },
        options: ["{3, 5}","{1, 2}","∅ (Empty set)","{0}"],
        correct: 0,
        hint: { en: "Which numbers are in both B and D?", ta: "இரண்டிலும் உள்ள பொது எண்கள்?", tg: "Renduthulayum common-aa irukura numbers?" },
        explain: { en: "Yes! {3, 5}.", ta: "சரி! {3, 5}.", tg: "Super! {3, 5}." },
      },
      {
        id: "q4-p2",
        prompt: { en: "2. If A = {1, 2, 3} and C = {3, 4}, what is A ∩ C?", ta: "2. A = {1, 2, 3}, C = {3, 4} எனில் A ∩ C என்ன?", tg: "2. A = {1, 2, 3}, C = {3, 4} na A ∩ C enna?" },
        options: ["{3}","{1, 2, 3, 4}","∅ (Empty set)","{0}"],
        correct: 0,
        hint: { en: "∩ means common in BOTH!", ta: "∩ என்றால் பொதுவானது!", tg: "∩ na common!" },
        explain: { en: "Correct! Only 3 is common.", ta: "சரி! {3}.", tg: "Correct! {3}." },
      },
      {
        id: "q4-p3",
        prompt: { en: "3. What is {3} × {3, 5}?", ta: "3. {3} × {3, 5} என்ன?", tg: "3. {3} × {3, 5} enna?" },
        options: ["{(3, 3), (3, 5)}","{(3, 5)}","{(3, 3), (5, 3)}","∅ (Empty set)"],
        correct: 0,
        hint: { en: "1 × 2 = 2 pairs.", ta: "1 × 2 = 2 ஜோடிகள்.", tg: "1 × 2 = 2 pairs." },
        explain: { en: "Spot on! {(3, 3), (3, 5)}.", ta: "சரி! {(3, 3), (3, 5)}.", tg: "Super! {(3, 3), (3, 5)}." },
      },
    ],
  },
  "exercise-5": {
    badge: { en: "Before Exercise 1.1 - Q6", ta: "பயிற்சி 1.1 - வினா 6-க்கு முன்", tg: "Exercise 1.1 Q6-ku Munnaadi" },
    page1Title: { en: "Basics: Reading < vs ≤ in 𝕎 and ℕ", ta: "அடிப்படை: < மற்றும் ≤ வாசிப்பது எப்படி?", tg: "Basics: < vs ≤ Epdi Read Panradhu?" },
    intro: {
      en: "Q6 uses A = {x ∈ 𝕎 | x < 2} and B = {x ∈ ℕ | 1 < x ≤ 4}. Let's convert them into simple number lists first!",
      ta: "வினா 6-ல் A, B கணங்களை முதலில் எண் பட்டியலாக மாற்றுவோம்!",
      tg: "Q6-la A, B sets-a modhalla simple numbers list-aa maathuvom!",
    },
    sections: [
      {
        heading: { en: "What is the difference between '<' and '≤'?", ta: "'<' மற்றும் '≤' இடையே உள்ள வேறுபாடு என்ன?", tg: "'<' kum '≤' kum enna difference?" },
        body: {
          en: "• x < 2 in 𝕎 → {0, 1} (stop before 2)\n• 1 < x ≤ 4 in ℕ → {2, 3, 4} (skip 1, include 4!)",
          ta: "• x < 2 (𝕎) → {0, 1}\n• 1 < x ≤ 4 (ℕ) → {2, 3, 4} (4-ஐச் சேர்க்கவும்!)",
          tg: "• x < 2 (𝕎) → {0, 1}\n• 1 < x ≤ 4 (ℕ) → {2, 3, 4} (1 illa, 4 undu!)",
        },
        example: { en: "A = {0, 1}, B = {2, 3, 4}, C = {3, 5}", ta: "A = {0, 1}, B = {2, 3, 4}, C = {3, 5}", tg: "A = {0, 1}, B = {2, 3, 4}, C = {3, 5}" },
      },
    ],
    questions: [
      {
        id: "q5-p1",
        prompt: { en: "1. Which set is {x ∈ ℕ | 1 < x ≤ 4}?", ta: "1. {x ∈ ℕ | 1 < x ≤ 4} என்பது எது?", tg: "1. {x ∈ ℕ | 1 < x ≤ 4} na endha set?" },
        options: ["{1, 2, 3}","{2, 3, 4}","∅ (Empty set)","{0}"],
        correct: 1,
        hint: { en: "1 < x means bigger than 1; x ≤ 4 includes 4.", ta: "1-ஐ விடப் பெரியது, 4 வரை.", tg: "1-a vida perisu, 4 varaikkum." },
        explain: { en: "Correct! {2, 3, 4}.", ta: "சரி! {2, 3, 4}.", tg: "Super! {2, 3, 4}." },
      },
      {
        id: "q5-p2",
        prompt: { en: "2. Which set is {x ∈ 𝕎 | x < 2}?", ta: "2. {x ∈ 𝕎 | x < 2} என்பது எது?", tg: "2. {x ∈ 𝕎 | x < 2} na endha set?" },
        options: ["{1}","{0, 1}","{0, 1, 2}","∅ (Empty set)"],
        correct: 1,
        hint: { en: "𝕎 starts at 0, and < 2 stops before 2.", ta: "𝕎 0-ல் தொடங்கும், 2-க்கு முன் நிற்கும்.", tg: "𝕎 0-la start, 2 varaadhu." },
        explain: { en: "Yes! {0, 1}.", ta: "சரி! {0, 1}.", tg: "Super! {0, 1}." },
      },
      {
        id: "q5-p3",
        prompt: { en: "3. With B = {2, 3, 4} and C = {3, 5}, what is B ∪ C?", ta: "3. B = {2, 3, 4}, C = {3, 5} எனில் B ∪ C என்ன?", tg: "3. B = {2, 3, 4}, C = {3, 5} na B ∪ C enna?" },
        options: ["{3}","{2, 3, 4, 5}","∅ (Empty set)","{0}"],
        correct: 1,
        hint: { en: "Union (∪) puts ALL items together!", ta: "∪ அனைத்தையும் சேர்க்கும்!", tg: "∪ ellathaiyum serkkum!" },
        explain: { en: "Great! {2, 3, 4, 5}.", ta: "அருமை! {2, 3, 4, 5}.", tg: "Super! {2, 3, 4, 5}." },
      },
      {
        id: "q5-p4",
        prompt: { en: "4. With B = {2, 3, 4} and C = {3, 5}, what is B ∩ C?", ta: "4. B = {2, 3, 4}, C = {3, 5} எனில் B ∩ C என்ன?", tg: "4. B = {2, 3, 4}, C = {3, 5} na B ∩ C enna?" },
        options: ["{3}","{2, 3, 4, 5}","∅ (Empty set)","{0}"],
        correct: 0,
        hint: { en: "Intersection (∩) picks ONLY the common item.", ta: "∩ பொதுவானதை மட்டும் எடுக்கும்.", tg: "∩ common-aa irukuradhu mattum." },
        explain: { en: "Spot on! {3}.", ta: "சரி! {3}.", tg: "Super! {3}." },
      },
    ],
  },
  "exercise-6": {
    badge: { en: "Before Exercise 1.1 - Q7", ta: "பயிற்சி 1.1 - வினா 7-க்கு முன்", tg: "Exercise 1.1 Q7-ku Munnaadi" },
    page1Title: { en: "Basics: Even Prime & Set Difference (B - C)", ta: "அடிப்படை: இரட்டைப் பகா எண் & கணம் கழித்தல் (B - C)", tg: "Basics: Even Prime & Set Difference (B - C)" },
    intro: {
      en: "Q7 uses natural numbers < 8, prime numbers < 8, even prime number, and B - C!",
      ta: "வினா 7-ல் இரட்டைப் பகா எண் மற்றும் B - C உள்ளன.",
      tg: "Q7-la even prime number & B - C varudhu. Romba easy!",
    },
    sections: [
      {
        heading: { en: "What is the Even Prime & Set Difference (B - C)?", ta: "இரட்டைப் பகா எண் & B - C என்றால் என்ன?", tg: "Even Prime & B - C na Enna?" },
        body: {
          en: "• The ONLY even prime number is 2, so C = {2}.\n• B - C means: take B, and remove anything that is in C!",
          ta: "• ஒரே இரட்டைப் பகா எண் 2, எனவே C = {2}.\n• B - C என்றால் B-லிருந்து C-யை நீக்கவும்!",
          tg: "• OREY oru even prime number 2 dhaan, so C = {2}.\n• B - C na B-la irundhu C items-a remove pannidunga!",
        },
        example: { en: "B = {2, 3, 5, 7}, C = {2} → B - C = {3, 5, 7}", ta: "B = {2, 3, 5, 7}, C = {2} → B - C = {3, 5, 7}", tg: "B = {2, 3, 5, 7}, C = {2} → B - C = {3, 5, 7}" },
      },
    ],
    questions: [
      {
        id: "q6-p1",
        prompt: { en: "1. If B = {2, 3, 5, 7} and C = {2}, what is B - C?", ta: "1. B = {2, 3, 5, 7}, C = {2} எனில் B - C என்ன?", tg: "1. B = {2, 3, 5, 7}, C = {2} na B - C enna?" },
        options: ["{2}","{3, 5, 7}","∅ (Empty set)","{0}"],
        correct: 1,
        hint: { en: "Remove 2 from B!", ta: "B-லிருந்து 2-ஐ நீக்கவும்!", tg: "B-la irundhu 2-a remove pannunga!" },
        explain: { en: "Yes! Removing 2 leaves {3, 5, 7}.", ta: "சரி! 2-ஐ நீக்கினால் {3, 5, 7}.", tg: "Super! {3, 5, 7}." },
      },
      {
        id: "q6-p2",
        prompt: { en: "2. What is the ONLY even prime number?", ta: "2. ஒரே இரட்டைப் பகா எண் எது?", tg: "2. OREY even prime number edhu?" },
        options: ["2","4","3","1"],
        correct: 0,
        hint: { en: "Every even number after 2 can be divided by 2.", ta: "2 மட்டுமே இரட்டைப் பகா எண்.", tg: "2 mattum dhaan!" },
        explain: { en: "Correct! C = {2}.", ta: "சரி! C = {2}.", tg: "Correct! C = {2}." },
      },
      {
        id: "q6-p3",
        prompt: { en: "3. If A = {1, 2, 3, 4, 5, 6, 7} and B = {2, 3, 5, 7}, what is A ∩ B?", ta: "3. A = {1..7}, B = {2, 3, 5, 7} எனில் A ∩ B என்ன?", tg: "3. A = {1..7}, B = {2, 3, 5, 7} na A ∩ B enna?" },
        options: ["{2, 3, 5, 7}","{1, 4, 6}","∅ (Empty set)","{0}"],
        correct: 0,
        hint: { en: "All of B is inside A, so common items = B!", ta: "B-ன் அனைத்து எண்களும் A-வில் உள்ளன!", tg: "B ellame A kulla irukku, so common = B!" },
        explain: { en: "Spot on! A ∩ B = {2, 3, 5, 7}.", ta: "சரி! {2, 3, 5, 7}.", tg: "Super! {2, 3, 5, 7}." },
      },
    ],
  },
  "example-3": {
    badge: { en: "Before Example 1.4", ta: "எடுத்துக்காட்டு 1.4-க்கு முன்", tg: "Example 1.4-ku Munnaadi" },
    page1Title: { en: "Basics: When is R a Relation from A to B?", ta: "அடிப்படை: A-லிருந்து B-க்கு உறவு (Relation) என்றால் என்ன?", tg: "Basics: Relation from A to B na Enna?" },
    intro: {
      en: "Tap 'Show Answer' on each question to understand Relations (R ⊆ A × B)!",
      ta: "உறவு (Relation) பற்றிப் புரிந்துகொள்ள 'விடையைக் காட்டு' தொடுங்கள்!",
      tg: "Relation purinjikka 'Show Answer' click pannunga!",
    },
    sections: [
      {
        heading: { en: "What is a Relation R from A to B?", ta: "A-லிருந்து B-க்கு உறவு (R) என்றால் என்ன?", tg: "Relation R from A to B na Enna?" },
        body: {
          en: "R is a relation from A to B ONLY if EVERY pair (x, y) in R has x ∈ A AND y ∈ B (meaning R ⊆ A × B). Even ONE outsider makes it NOT a relation!",
          ta: "R-ல் உள்ள ஒவ்வொரு (x, y) ஜோடியிலும் x என்பது A-விலும், y என்பது B-விலும் இருந்தால் மட்டுமே R ஒரு உறவு (R ⊆ A × B).",
          tg: "R-la irukura ELLA (x, y) pairs-layum x ∈ A AND y ∈ B irukkanum! Oru number veliya irundhaalum adhu Relation illa!",
        },
        example: { en: "If A = {1, 2}, B = {5, 6} → {(1, 5)} IS a relation, {(1, 9)} is NOT (9 ∉ B).", ta: "A = {1, 2}, B = {5, 6} → {(1, 5)} உறவு, {(1, 9)} உறவு அல்ல.", tg: "A = {1, 2}, B = {5, 6} → {(1, 5)} Relation, {(1, 9)} Relation illa (9 ∉ B)." },
      },
      {
        heading: { en: "What does ∉ mean?", ta: "∉ என்றால் என்ன?", tg: "∉ na Enna?" },
        body: {
          en: "∈ means 'belongs to', and ∉ means 'does NOT belong to'.",
          ta: "∈ என்றால் 'உறுப்பு', ∉ என்றால் 'உறுப்பு அல்ல'.",
          tg: "∈ na 'ulla irukku', ∉ na 'ulla illa'!",
        },
        example: { en: "12 ∉ {1, 7, 10} because 12 is not in that set.", ta: "12 ∉ {1, 7, 10}.", tg: "12 ∉ {1, 7, 10}." },
      },
    ],
    questions: [
      {
        id: "ex3-p1",
        prompt: { en: "1. For R to be a relation from A to B, every pair (x, y) must have:", ta: "1. R ஒரு உறவாக இருக்க, (x, y)-ல்:", tg: "1. R oru relation-aa irukka (x, y)-la:" },
        options: ["x ∈ A and y ∈ B","x ∈ B and y ∈ A","0","x"],
        correct: 0,
        hint: { en: "From A to B → first from A, second from B!", ta: "A-லிருந்து B-க்கு → முதல் A, இரண்டாவது B!", tg: "From A to B → first A, second B!" },
        explain: { en: "Yes! x ∈ A and y ∈ B.", ta: "சரி! x ∈ A, y ∈ B.", tg: "Super! x ∈ A, y ∈ B." },
      },
      {
        id: "ex3-p2",
        prompt: { en: "2. If A = {3, 4} and B = {1, 7}, is {(3, 1), (4, 12)} a relation from A to B?", ta: "2. A = {3, 4}, B = {1, 7} எனில் {(3, 1), (4, 12)} உறவா?", tg: "2. A = {3, 4}, B = {1, 7} na {(3, 1), (4, 12)} relation-aa?" },
        options: ["Yes","No, because 12 ∉ B","Always true for all sets/values","False, order or condition fails"],
        correct: 1,
        hint: { en: "Check if 12 is inside B = {1, 7}.", ta: "12 என்பது B-ல் உள்ளதா?", tg: "12 B-la irukkaa?" },
        explain: { en: "Correct! 12 ∉ B, so it is NOT a relation.", ta: "சரி! 12 ∉ B.", tg: "Correct! 12 ∉ B." },
      },
      {
        id: "ex3-p3",
        prompt: { en: "3. If A = {3, 4} and B = {1, 7}, is {(3, 7), (4, 1)} a relation from A to B?", ta: "3. A = {3, 4}, B = {1, 7} எனில் {(3, 7), (4, 1)} உறவா?", tg: "3. A = {3, 4}, B = {1, 7} na {(3, 7), (4, 1)} relation-aa?" },
        options: ["Yes, every pair is in A × B","No","Always true for all sets/values","False, order or condition fails"],
        correct: 0,
        hint: { en: "3, 4 ∈ A and 7, 1 ∈ B!", ta: "3, 4 ∈ A மற்றும் 7, 1 ∈ B!", tg: "3, 4 ∈ A and 7, 1 ∈ B!" },
        explain: { en: "Yes! Both pairs belong to A × B.", ta: "சரி! உறவு ஆகும்.", tg: "Super! Yes." },
      },
      {
        id: "ex3-p4",
        prompt: { en: "4. If even ONE pair in R has a number outside A or B, is R still a relation?", ta: "4. ஒரே ஒரு ஜோடியில் மட்டும் தவறான எண் இருந்தால், அது உறவாகுமா?", tg: "4. Ore oru pair-la mattum veliya irukura number irundha, R relation-aa?" },
        options: ["Yes","No, ALL pairs must belong to A × B","Always true for all sets/values","False, order or condition fails"],
        correct: 1,
        hint: { en: "Even one outsider breaks the subset rule!", ta: "அனைத்து ஜோடிகளும் A × B-ல் இருக்க வேண்டும்!", tg: "Ella pairs-um A × B kulla irukkanum!" },
        explain: { en: "Spot on! Every single pair must be in A × B.", ta: "சரி! அனைத்து ஜோடிகளும் இருக்க வேண்டும்.", tg: "Correct!" },
      },
    ],
  },
  "example-4": {
    badge: { en: "Before Example 1.5", ta: "எடுத்துக்காட்டு 1.5-க்கு முன்", tg: "Example 1.5-ku Munnaadi" },
    page1Title: { en: "Basics: Domain, Range, Roster & Set-Builder Form", ta: "அடிப்படை: மதிப்பகம், வீச்சகம், பட்டியல் & கணக்கட்டமைப்பு முறை", tg: "Basics: Domain, Range, Roster & Set-Builder" },
    intro: {
      en: "Tap 'Show Answer' to master Domain, Range, Roster, and Set-Builder forms!",
      ta: "மதிப்பகம், வீச்சகம் பற்றிப் புரிந்துகொள்ள 'விடையைக் காட்டு' தொடுங்கள்!",
      tg: "Domain, Range, Roster, Set-Builder purinjikka 'Show Answer' click pannunga!",
    },
    sections: [
      {
        heading: { en: "What is Domain vs Range?", ta: "மதிப்பகம் (Domain) vs வீச்சகம் (Range) என்றால் என்ன?", tg: "Domain vs Range na Enna?" },
        body: {
          en: "• Domain = all FIRST numbers in R (where arrows START).\n• Range = all SECOND numbers in R (where arrows LAND).",
          ta: "• மதிப்பகம் (Domain) = அம்பு தொடங்கும் முதல் எண்கள்.\n• வீச்சகம் (Range) = அம்பு சேரும் இரண்டாவது எண்கள்.",
          tg: "• Domain = FIRST numbers (arrow start aagura items).\n• Range = SECOND numbers (arrow poi serra items).",
        },
        example: { en: "If R = {(5, 3), (6, 4), (7, 5)} → Domain = {5, 6, 7}, Range = {3, 4, 5}.", ta: "R = {(5, 3), (6, 4), (7, 5)} → Domain = {5, 6, 7}, Range = {3, 4, 5}.", tg: "R = {(5, 3), (6, 4), (7, 5)} → Domain = {5, 6, 7}, Range = {3, 4, 5}." },
      },
      {
        heading: { en: "What is Roster Form vs Set-Builder Form?", ta: "பட்டியல் முறை vs கணக்கட்டமைப்பு முறை என்றால் என்ன?", tg: "Roster vs Set-Builder Form na Enna?" },
        body: {
          en: "• Roster Form lists all pairs: {(5, 3), (6, 4), (7, 5)}.\n• Set-Builder Form writes the rule: {(x, y) | y = x - 2, x ∈ P, y ∈ Q}.",
          ta: "• பட்டியல் முறை: {(5, 3), (6, 4), (7, 5)}.\n• கணக்கட்டமைப்பு முறை: விதியை எழுதுவது.",
          tg: "• Roster Form = ella pairs-aiyum list panradhu.\n• Set-Builder Form = rule-a formula maadhiri ezhudhuradhu.",
        },
        example: { en: "5 → 3 (5 - 2 = 3), 6 → 4 (6 - 2 = 4) ⇒ rule is y = x - 2!", ta: "5 - 2 = 3, 6 - 2 = 4 ⇒ y = x - 2!", tg: "5 - 2 = 3, 6 - 2 = 4 ⇒ rule: y = x - 2!" },
      },
    ],
    questions: [
      {
        id: "ex4-p1",
        prompt: { en: "1. In R = {(1, 10), (2, 20), (3, 30)}, what is the Domain?", ta: "1. R = {(1, 10), (2, 20), (3, 30)}-ன் மதிப்பகம் (Domain) என்ன?", tg: "1. R = {(1, 10), (2, 20), (3, 30)}-oda Domain enna?" },
        options: ["{10, 20, 30}","{1, 2, 3}","∅ (Empty set)","{0}"],
        correct: 1,
        hint: { en: "Domain = all FIRST coordinates!", ta: "Domain = முதல் எண்கள்!", tg: "Domain = FIRST numbers!" },
        explain: { en: "Yes! Domain = {1, 2, 3}.", ta: "சரி! {1, 2, 3}.", tg: "Super! {1, 2, 3}." },
      },
      {
        id: "ex4-p2",
        prompt: { en: "2. In R = {(1, 10), (2, 20), (3, 30)}, what is the Range?", ta: "2. R = {(1, 10), (2, 20), (3, 30)}-ன் வீச்சகம் (Range) என்ன?", tg: "2. R = {(1, 10), (2, 20), (3, 30)}-oda Range enna?" },
        options: ["{10, 20, 30}","{1, 2, 3}","∅ (Empty set)","{0}"],
        correct: 0,
        hint: { en: "Range = all SECOND coordinates!", ta: "Range = இரண்டாவது எண்கள்!", tg: "Range = SECOND numbers!" },
        explain: { en: "Correct! Range = {10, 20, 30}.", ta: "சரி! {10, 20, 30}.", tg: "Correct! {10, 20, 30}." },
      },
      {
        id: "ex4-p3",
        prompt: { en: "3. If P = {5, 6, 7, 8} and 8 has NO arrow going out, is 8 in the Domain of R?", ta: "3. P = {5, 6, 7, 8}-ல் 8-க்கு அம்பு இல்லையென்றால், 8 Domain-ல் வருமா?", tg: "3. P = {5, 6, 7, 8}-la 8-ku arrow illana, 8 Domain-la varumaa?" },
        options: ["Yes","No, Domain only includes items with arrows","Always true for all sets/values","False, order or condition fails"],
        correct: 1,
        hint: { en: "Domain only includes elements that are actually paired in R!", ta: "R-ல் உள்ள ஜோடிகளின் முதல் எண்கள் மட்டுமே Domain!", tg: "R-la pair aana items mattum dhaan Domain!" },
        explain: { en: "Spot on! 8 has no pair in R, so Domain = {5, 6, 7}.", ta: "சரி! Domain = {5, 6, 7}.", tg: "Super! Domain = {5, 6, 7}." },
      },
      {
        id: "ex4-p4",
        prompt: { en: "4. Look at 5 → 3, 6 → 4, 7 → 5. Which rule matches?", ta: "4. 5 → 3, 6 → 4, 7 → 5 என்பதன் விதி எது?", tg: "4. 5 → 3, 6 → 4, 7 → 5 ku enna rule?" },
        options: ["y = x + 2","y = x - 2","0","x"],
        correct: 1,
        hint: { en: "5 - 2 = 3, 6 - 2 = 4.", ta: "5 - 2 = 3.", tg: "5 - 2 = 3." },
        explain: { en: "Yes! y = x - 2.", ta: "சரி! y = x - 2.", tg: "Super! y = x - 2." },
      },
    ],
  },
  "exercise-7": {
    badge: { en: "Before Exercise 1.2 - Q1", ta: "பயிற்சி 1.2 - வினா 1-க்கு முன்", tg: "Exercise 1.2 Q1-ku Munnaadi" },
    page1Title: { en: "Basics: Checking Relations with Negative Numbers", ta: "அடிப்படை: குறை எண்களுடன் உறவு சரிபார்த்தல்", tg: "Basics: Negative Numbers Relation Check" },
    intro: {
      en: "Tap 'Show Answer' to learn how to spot valid vs invalid pairs in R!",
      ta: "சரியான மற்றும் தவறான ஜோடிகளைக் கண்டறிய 'விடையைக் காட்டு' தொடுங்கள்!",
      tg: "Valid & invalid pairs kandupidikka 'Show Answer' click pannunga!",
    },
    sections: [
      {
        heading: { en: "How do we check if R is a relation from A to B?", ta: "R ஒரு உறவா என எப்படிக் கண்டுபிடிப்பது?", tg: "R relation-aa nu epdi check panradhu?" },
        body: {
          en: "Check EVERY pair (x, y): is x inside A? AND is y inside B? If even one fails, it's NOT a relation!",
          ta: "ஒவ்வொரு (x, y)-லும் x ∈ A மற்றும் y ∈ B உள்ளதா எனப் பார்க்கவும்.",
          tg: "Ovvoru (x, y)-layum x ∈ A AND y ∈ B irukkaa nu paarunga!",
        },
        example: { en: "If A = {1, 2, 3, 7}, B = {3, 0, -1, 7}: (-1, 1) fails because -1 ∉ A!", ta: "(-1, 1) உறவு அல்ல, ஏனெனில் -1 ∉ A!", tg: "(-1, 1) relation illa, yenna -1 ∉ A!" },
      },
    ],
    questions: [
      {
        id: "q7-p1",
        prompt: { en: "1. If A = {1, 2, 3, 7}, does -1 belong to A?", ta: "1. A = {1, 2, 3, 7} எனில் -1 என்பது A-ல் உள்ளதா?", tg: "1. A = {1, 2, 3, 7} na, -1 A-la irukkaa?" },
        options: ["Yes (-1 ∈ A)","No (-1 ∉ A)","Always true for all sets/values","False, order or condition fails"],
        correct: 1,
        hint: { en: "Look at {1, 2, 3, 7} — no negative numbers!", ta: "A-ல் குறை எண் இல்லை!", tg: "A-la minus number illa!" },
        explain: { en: "Right! -1 ∉ A.", ta: "சரி! -1 ∉ A.", tg: "Super! -1 ∉ A." },
      },
      {
        id: "q7-p2",
        prompt: { en: "2. If B = {3, 0, -1, 7}, does 1 belong to B?", ta: "2. B = {3, 0, -1, 7} எனில் 1 என்பது B-ல் உள்ளதா?", tg: "2. B = {3, 0, -1, 7} na, 1 B-la irukkaa?" },
        options: ["Yes (1 ∈ B)","No (1 ∉ B, only -1 is in B)","Always true for all sets/values","False, order or condition fails"],
        correct: 1,
        hint: { en: "Careful: -1 is in B, NOT +1!", ta: "B-ல் -1 உள்ளது, +1 இல்லை!", tg: "B-la -1 dhaan irukku, +1 illa!" },
        explain: { en: "Correct! 1 ∉ B.", ta: "சரி! 1 ∉ B.", tg: "Correct! 1 ∉ B." },
      },
      {
        id: "q7-p3",
        prompt: { en: "3. Is (0, 3) a valid pair from A = {1, 2, 3, 7} to B = {3, 0, -1, 7}?", ta: "3. (0, 3) என்பது A-லிருந்து B-க்கு சரியான ஜோடியா?", tg: "3. (0, 3) A to B relation-la varumaa?" },
        options: ["Yes","No, because 0 ∉ A","Always true for all sets/values","False, order or condition fails"],
        correct: 1,
        hint: { en: "0 is in B, NOT in A! First number must be in A.", ta: "0 என்பது A-ல் இல்லை!", tg: "0 A-la illa!" },
        explain: { en: "Spot on! 0 ∉ A.", ta: "சரி! 0 ∉ A.", tg: "Super! 0 ∉ A." },
      },
    ],
  },
  "exercise-8": {
    badge: { en: "Before Exercise 1.2 - Q2", ta: "பயிற்சி 1.2 - வினா 2-க்கு முன்", tg: "Exercise 1.2 Q2-ku Munnaadi" },
    page1Title: { en: "Basics: 'is square of a number' on A = {1..45}", ta: "அடிப்படை: 'ஒரு எண்ணின் வர்க்கம்' உறவு", tg: "Basics: 'Square of a Number' Relation" },
    intro: {
      en: "Tap 'Show Answer' to understand squares inside {1, 2, ..., 45}!",
      ta: "வர்க்க எண்களைப் புரிந்துகொள்ள 'விடையைக் காட்டு' தொடுங்கள்!",
      tg: "Square numbers purinjikka 'Show Answer' click pannunga!",
    },
    sections: [
      {
        heading: { en: "What does 'x is related to x²' mean on A = {1..45}?", ta: "A = {1..45}-ல் 'வர்க்கம்' உறவு என்றால் என்ன?", tg: "Square Relation on {1..45} na Enna?" },
        body: {
          en: "Pair each number x with x², as long as x² ≤ 45! Stop when x² goes above 45.",
          ta: "x² ≤ 45 வரை உள்ள (x, x²) ஜோடிகளை எடுக்கவும்.",
          tg: "x² ≤ 45 varaikkum (x, x²) pairs edunga! 45-a thaandina stop pannunga.",
        },
        example: { en: "6² = 36 ≤ 45 (OK!), 7² = 49 > 45 (STOP!).", ta: "6² = 36 ≤ 45 (சரி!), 7² = 49 > 45 (நிறுத்து!).", tg: "6² = 36 (OK), 7² = 49 > 45 (STOP!)." },
      },
    ],
    questions: [
      {
        id: "q8-p1",
        prompt: { en: "1. What is 5²?", ta: "1. 5² எவ்வளவு?", tg: "1. 5² enna?" },
        options: ["10","25","11","9"],
        correct: 1,
        hint: { en: "5 × 5 = 25.", ta: "5 × 5 = 25.", tg: "5 × 5 = 25." },
        explain: { en: "Yes! 25 ≤ 45, so (5, 25) is in R.", ta: "சரி! (5, 25) உண்டு.", tg: "Super! (5, 25) undu." },
      },
      {
        id: "q8-p2",
        prompt: { en: "2. Is 7² inside A = {1, 2, ..., 45}?", ta: "2. 7² என்பது {1..45}-க்குள் வருமா?", tg: "2. 7² {1..45} kulla varumaa?" },
        options: ["Yes (49 ≤ 45)","No (7² = 49 > 45)","Always true for all sets/values","False, order or condition fails"],
        correct: 1,
        hint: { en: "7 × 7 = 49, which is bigger than 45.", ta: "7 × 7 = 49 > 45.", tg: "7 × 7 = 49 > 45." },
        explain: { en: "Right! So we stop at 6.", ta: "சரி! 6 உடன் நிறுத்த வேண்டும்.", tg: "Correct! 6 varaikkum dhaan." },
      },
      {
        id: "q8-p3",
        prompt: { en: "3. In (x, x²), which values form the Range?", ta: "3. (x, x²)-ல் வீச்சகம் (Range) எது?", tg: "3. (x, x²)-la Range edhu?" },
        options: ["{1, 2, 3, 4, 5, 6}","{1, 4, 9, 16, 25, 36}","∅ (Empty set)","{0}"],
        correct: 1,
        hint: { en: "Range = the SECOND numbers (the squares!).", ta: "Range = இரண்டாவது எண்கள் (வர்க்கங்கள்!).", tg: "Range = SECOND numbers (squares!)." },
        explain: { en: "Spot on! Range = {1, 4, 9, 16, 25, 36}.", ta: "சரி! {1, 4, 9, 16, 25, 36}.", tg: "Super! {1, 4, 9, 16, 25, 36}." },
      },
    ],
  },
  "exercise-9": {
    badge: { en: "Before Exercise 1.2 - Q3", ta: "பயிற்சி 1.2 - வினா 3-க்கு முன்", tg: "Exercise 1.2 Q3-ku Munnaadi" },
    page1Title: { en: "Basics: Plugging x into y = x + 3", ta: "அடிப்படை: y = x + 3-ல் x மதிப்பு இடுதல்", tg: "Basics: y = x + 3-la x Poduradhu" },
    intro: {
      en: "Tap 'Show Answer' to see how y = x + 3 works!",
      ta: "y = x + 3 எவ்வாறு செயல்படுகிறது எனப் பார்க்க 'விடையைக் காட்டு' தொடுங்கள்!",
      tg: "y = x + 3 epdi work aagudhu nu paakka 'Show Answer' click pannunga!",
    },
    sections: [
      {
        heading: { en: "How do we find y from y = x + 3?", ta: "y = x + 3-லிருந்து y எப்படிக் காண்பது?", tg: "y = x + 3-la y epdi kandupidikradhu?" },
        body: {
          en: "Just add 3 to each x! All x values = Domain. All y values = Range.",
          ta: "ஒவ்வொரு x உடன் 3-ஐக் கூட்டவும்! x = மதிப்பகம், y = வீச்சகம்.",
          tg: "Ovvoru x koodayum 3 add pannunga! x = Domain, y = Range.",
        },
        example: { en: "x = 0 → y = 0 + 3 = 3; x = 5 → y = 5 + 3 = 8.", ta: "x = 0 → y = 3; x = 5 → y = 8.", tg: "x = 0 → y = 3; x = 5 → y = 8." },
      },
    ],
    questions: [
      {
        id: "q9-p1",
        prompt: { en: "1. If y = x + 3 and x = 0, what is y?", ta: "1. y = x + 3 மற்றும் x = 0 எனில் y என்ன?", tg: "1. y = x + 3 & x = 0 na y enna?" },
        options: ["0","3","1","-1"],
        correct: 1,
        hint: { en: "0 + 3 = 3.", ta: "0 + 3 = 3.", tg: "0 + 3 = 3." },
        explain: { en: "Yes! y = 3.", ta: "சரி! y = 3.", tg: "Super! y = 3." },
      },
      {
        id: "q9-p2",
        prompt: { en: "2. If y = x + 3 and x = 4, what is y?", ta: "2. y = x + 3 மற்றும் x = 4 எனில் y என்ன?", tg: "2. y = x + 3 & x = 4 na y enna?" },
        options: ["7","12","8","6"],
        correct: 0,
        hint: { en: "4 + 3 = 7.", ta: "4 + 3 = 7.", tg: "4 + 3 = 7." },
        explain: { en: "Right! y = 7.", ta: "சரி! y = 7.", tg: "Correct! y = 7." },
      },
      {
        id: "q9-p3",
        prompt: { en: "3. Which set is the Domain in {(x, y) | y = x + 3, x ∈ {0, 1, 2, 3, 4, 5}}?", ta: "3. இதில் மதிப்பகம் (Domain) எது?", tg: "3. Idhula Domain edhu?" },
        options: ["{0, 1, 2, 3, 4, 5}","{3, 4, 5, 6, 7, 8}","∅ (Empty set)","{0}"],
        correct: 0,
        hint: { en: "Domain is the set of all x values!", ta: "Domain = x மதிப்புகள்!", tg: "Domain = x values!" },
        explain: { en: "Spot on! Domain = {0, 1, 2, 3, 4, 5}.", ta: "சரி! {0, 1, 2, 3, 4, 5}.", tg: "Super! {0, 1, 2, 3, 4, 5}." },
      },
    ],
  },
  "exercise-10": {
    badge: { en: "Before Exercise 1.2 - Q4", ta: "பயிற்சி 1.2 - வினா 4-க்கு முன்", tg: "Exercise 1.2 Q4-ku Munnaadi" },
    page1Title: { en: "Basics: Testing x = 2y and y = x + 3 (< 10)", ta: "அடிப்படை: x = 2y மற்றும் y = x + 3 (< 10)", tg: "Basics: x = 2y & y = x + 3 (< 10)" },
    intro: {
      en: "Tap 'Show Answer' to learn how to filter valid pairs!",
      ta: "சரியான ஜோடிகளைத் தேர்ந்தெடுக்க 'விடையைக் காட்டு' தொடுங்கள்!",
      tg: "Valid pairs filter panna 'Show Answer' click pannunga!",
    },
    sections: [
      {
        heading: { en: "What does x = 2y mean?", ta: "x = 2y என்றால் என்ன?", tg: "x = 2y na Enna?" },
        body: {
          en: "Plug in each y, double it (2 × y), and check if that x is allowed in the given set!",
          ta: "y மதிப்பை 2-ஆல் பெருக்கி, கிடைக்கும் x கொடுக்கப்பட்ட கணத்தில் உள்ளதா எனப் பார்க்கவும்.",
          tg: "y-a 2-aala multiply panni varra x, kudutha set-la irukkaa nu paarunga!",
        },
        example: { en: "y = 1 → x = 2 (in set ✓), y = 3 → x = 6 (NOT in {2,3,4,5} ✗).", ta: "y = 1 → x = 2 (✓), y = 3 → x = 6 (✗).", tg: "y = 1 → x = 2 (✓), y = 3 → x = 6 (✗)." },
      },
      {
        heading: { en: "What does 'x, y ∈ ℕ < 10' mean for y = x + 3?", ta: "'x, y ∈ ℕ < 10' என்றால் என்ன?", tg: "'x, y ∈ ℕ < 10' na Enna?" },
        body: {
          en: "Both x and y must be from {1, 2, ..., 9}. Stop as soon as y reaches 10!",
          ta: "x, y இரண்டும் 1 முதல் 9 வரை மட்டுமே இருக்க வேண்டும்.",
          tg: "x, y rendume 1 to 9 kulla dhaan irukkanum! y = 10 aana stop pannunga.",
        },
        example: { en: "x = 6 → y = 9 (< 10 ✓), x = 7 → y = 10 (STOP ✗).", ta: "x = 6 → y = 9 (✓), x = 7 → y = 10 (✗).", tg: "x = 6 → y = 9 (✓), x = 7 → y = 10 (✗)." },
      },
    ],
    questions: [
      {
        id: "q10-p1",
        prompt: { en: "1. In x = 2y, if y = 2, what is x?", ta: "1. x = 2y-ல் y = 2 எனில் x என்ன?", tg: "1. x = 2y-la y = 2 na x enna?" },
        options: ["2","4","3","1"],
        correct: 1,
        hint: { en: "2 × 2 = 4.", ta: "2 × 2 = 4.", tg: "2 × 2 = 4." },
        explain: { en: "Yes! (4, 2) is a valid pair.", ta: "சரி! (4, 2).", tg: "Super! (4, 2)." },
      },
      {
        id: "q10-p2",
        prompt: { en: "2. In x = 2y with x ∈ {2, 3, 4, 5}, if y = 3, is x = 6 allowed?", ta: "2. x ∈ {2, 3, 4, 5} எனில் x = 6 சேர்க்கலாமா?", tg: "2. x ∈ {2, 3, 4, 5} na x = 6 varumaa?" },
        options: ["Yes","No, 6 is not in {2, 3, 4, 5}","Always true for all sets/values","False, order or condition fails"],
        correct: 1,
        hint: { en: "Check if 6 is in {2, 3, 4, 5}.", ta: "6 என்பது {2, 3, 4, 5}-ல் உள்ளதா?", tg: "6 {2, 3, 4, 5}-la irukkaa?" },
        explain: { en: "Right! Only (2, 1) and (4, 2) work.", ta: "சரி! (2, 1), (4, 2) மட்டுமே.", tg: "Correct! (2, 1) & (4, 2) mattum." },
      },
      {
        id: "q10-p3",
        prompt: { en: "3. For y = x + 3 with y < 10, if x = 7, is y = 10 allowed?", ta: "3. y < 10 எனில் y = 10 சேர்க்கலாமா?", tg: "3. y < 10 na y = 10 varumaa?" },
        options: ["Yes","No, 10 is not less than 10","Always true for all sets/values","False, order or condition fails"],
        correct: 1,
        hint: { en: "< 10 means 1 to 9 only.", ta: "< 10 என்றால் 9 வரை மட்டுமே.", tg: "< 10 na 9 varaikkum mattum." },
        explain: { en: "Spot on! Stop at x = 6 (y = 9).", ta: "சரி! x = 6 (y = 9) உடன் நிறுத்தவும்.", tg: "Super! Stop at x = 6." },
      },
    ],
  },
  "exercise-11": {
    badge: { en: "Before Exercise 1.2 - Q5", ta: "பயிற்சி 1.2 - வினா 5-க்கு முன்", tg: "Exercise 1.2 Q5-ku Munnaadi" },
    page1Title: { en: "Basics: Turning a Story into Ordered Pairs (x, y)", ta: "அடிப்படை: கதையை (x, y) ஜோடிகளாக மாற்றுதல்", tg: "Basics: Story-a (x, y) Pairs-aa Maathuradhu" },
    intro: {
      en: "Tap 'Show Answer' to see how xRy = (salary, person) works!",
      ta: "xRy = (சம்பளம், நபர்) எவ்வாறு எழுதுவது எனப் பார்க்க 'விடையைக் காட்டு' தொடுங்கள்!",
      tg: "xRy = (salary, person) epdi ezhudhuradhu nu paakka 'Show Answer' click pannunga!",
    },
    sections: [
      {
        heading: { en: "What does xRy mean?", ta: "xRy என்றால் என்ன?", tg: "xRy na Enna?" },
        body: {
          en: "xRy simply means (x, y) ∈ R! Here x = salary, y = employee.",
          ta: "xRy என்றால் (x, y) ∈ R! இங்கு x = சம்பளம், y = பணியாளர்.",
          tg: "xRy na (x, y) ∈ R! Inga x = salary, y = employee.",
        },
        example: { en: "₹10,000 for A₁ → (10000, A₁).", ta: "₹10,000 (A₁) → (10000, A₁).", tg: "₹10,000 for A₁ → (10000, A₁)." },
      },
    ],
    questions: [
      {
        id: "q11-p1",
        prompt: { en: "1. If xRy means 'x is the salary of y', which comes FIRST in (x, y)?", ta: "1. xRy என்றால் 'x என்பது y-ன் சம்பளம்'. (x, y)-ல் முதலில் வருவது எது?", tg: "1. xRy na 'x is salary of y'. (x, y)-la FIRST varradhu edhu?" },
        options: ["Employee (A₁)","Salary (10000)","None of the above","All of the above"],
        correct: 1,
        hint: { en: "x comes first, and x is the salary!", ta: "x = சம்பளம் முதலில் வரும்!", tg: "x = salary FIRST varum!" },
        explain: { en: "Yes! (10000, A₁).", ta: "சரி! (10000, A₁).", tg: "Super! (10000, A₁)." },
      },
      {
        id: "q11-p2",
        prompt: { en: "2. If there are 5 Assistants (A₁–A₅), 4 Clerks (C₁–C₄), 3 Managers (M₁–M₃), and 2 Executives (E₁–E₂), total pairs =", ta: "2. 5 + 4 + 3 + 2 = மொத்தம் எத்தனை ஜோடிகள்?", tg: "2. 5 + 4 + 3 + 2 = motham ethana pairs?" },
        options: ["12","14","13","11"],
        correct: 1,
        hint: { en: "5 + 4 + 3 + 2 = 14.", ta: "5 + 4 + 3 + 2 = 14.", tg: "5 + 4 + 3 + 2 = 14." },
        explain: { en: "Right! 14 ordered pairs in R.", ta: "சரி! 14 ஜோடிகள்.", tg: "Super! 14 pairs." },
      },
    ],
  },
};

export function Chapter1Prerequisites({
  prereqKey,
  lang = "en",
  isTa = false,
  onCompletePrerequisites,
}) {
  const isTg = lang === "tg";
  const pick = (obj) => {
    if (!obj) return "";
    if (isTa) return obj.ta || obj.en;
    if (isTg) return obj.tg || obj.en;
    return obj.en;
  };

  const data = CHAPTER1_PREREQUISITES[prereqKey];
  const [page, setPage] = useState(1); // 1 = Tap & Learn Q&A, 2 = Easy Questions
  const [revealedCards, setRevealedCards] = useState({});
  const [solvedIds, setSolvedIds] = useState([]);
  const [wrongMap, setWrongMap] = useState({});
  const [shakeKey, setShakeKey] = useState(null);

  if (!data) return null;

  const totalQ = data.questions.length;
  const allSolved = solvedIds.length === totalQ;

  const handleOptionClick = (q, oIdx) => {
    if (solvedIds.includes(q.id)) return;
    if (oIdx === q.correct) {
      setSolvedIds((prev) => (prev.includes(q.id) ? prev : [...prev, q.id]));
    } else {
      setWrongMap((prev) => {
        const cur = prev[q.id] || [];
        return cur.includes(oIdx) ? prev : { ...prev, [q.id]: [...cur, oIdx] };
      });
      setShakeKey(`${q.id}-${oIdx}`);
      setTimeout(() => setShakeKey(null), 450);
    }
  };

  return (
    <div className="rounded-3xl border-2 border-[#E5DEC9] bg-white p-6 sm:p-8 shadow-sm space-y-6">
      {/* Sub-page indicator */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-[#C85A27]">
          <BookOpen className="h-5 w-5" />
          <span className="text-xs font-extrabold uppercase tracking-wider">
            {pick(data.badge)} •{" "}
            {page === 1
              ? isTa
                ? "பக்கம் 1 / 2: கேள்வி & விடை"
                : isTg
                ? "Page 1 / 2: Tap & Learn"
                : "Page 1 / 2: Tap & Learn"
              : isTa
              ? "பக்கம் 2 / 2: எளிய கேள்விகள்"
              : isTg
              ? "Page 2 / 2: Easy Questions Solve Pannunga"
              : "Page 2 / 2: Easy Warm-up Questions"}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPage(1)}
            className={`rounded-lg px-3 py-1.5 text-xs font-extrabold transition ${
              page === 1
                ? "bg-[#141D3D] text-white"
                : "bg-[#FFFDF5] border border-[#E5DEC9] text-[#141D3D] hover:bg-[#FFE596]/40"
            }`}
          >
            {isTa ? "1. கேள்வி-பதில்" : isTg ? "1. Tap & Learn" : "1. Q&A Basics"}
          </button>
          <button
            type="button"
            onClick={() => setPage(2)}
            className={`rounded-lg px-3 py-1.5 text-xs font-extrabold transition ${
              page === 2
                ? "bg-[#141D3D] text-white"
                : "bg-[#FFFDF5] border border-[#E5DEC9] text-[#141D3D] hover:bg-[#FFE596]/40"
            }`}
          >
            {isTa
              ? `2. எளிய கேள்விகள் (${solvedIds.length}/${totalQ})`
              : isTg
              ? `2. Easy Questions (${solvedIds.length}/${totalQ})`
              : `2. Easy Questions (${solvedIds.length}/${totalQ})`}
          </button>
        </div>
      </div>

      {/* PAGE 1: READ CONTENT & EXAMPLES */}
      {page === 1 && (
        <div className="space-y-5">
          <div>
            <h3 className="font-display text-xl font-bold text-[#141D3D]">
              {pick(data.page1Title)}
            </h3>
            <p className="mt-1.5 text-sm font-semibold text-slate-700">
              {pick(data.intro)}
            </p>
          </div>

          <div className="space-y-3">
            {data.sections.map((sec, idx) => {
              const isOpen = Boolean(revealedCards[idx]);
              return (
                <div
                  key={idx}
                  className="rounded-2xl border-2 border-[#E5DEC9] bg-[#FFFDF5] p-5 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h4 className="text-base font-black text-[#141D3D]">
                      {pick(sec.heading)}
                    </h4>
                    <button
                      type="button"
                      onClick={() =>
                        setRevealedCards((prev) => ({
                          ...prev,
                          [idx]: !prev[idx],
                        }))
                      }
                      className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-extrabold transition ${
                        isOpen
                          ? "bg-[#141D3D] text-white"
                          : "bg-[#FFD66B] hover:bg-[#F5C64F] text-[#141D3D]"
                      }`}
                    >
                      {isOpen ? (
                        <>
                          <EyeOff className="h-3.5 w-3.5" />
                          <span>
                            {isTa
                              ? "விடையை மறை"
                              : isTg
                              ? "Answer Hide Pannu"
                              : "Hide Answer"}
                          </span>
                        </>
                      ) : (
                        <>
                          <Eye className="h-3.5 w-3.5" />
                          <span>
                            {isTa
                              ? "விடையைக் காட்டு"
                              : isTg
                              ? "Show Answer"
                              : "Show Answer"}
                          </span>
                        </>
                      )}
                    </button>
                  </div>

                  {isOpen && (
                    <div className="space-y-3 pt-1">
                      <p className="text-sm font-semibold text-slate-700 leading-relaxed">
                        {pick(sec.body)}
                      </p>
                      <div className="rounded-xl bg-[#FFE596]/50 border border-[#F5C64F] p-3.5 flex items-start gap-2.5">
                        <Lightbulb className="h-4 w-4 text-[#C85A27] shrink-0 mt-0.5" />
                        <p className="text-xs sm:text-sm font-bold text-[#141D3D] whitespace-pre-line leading-relaxed">
                          {pick(sec.example)}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={onCompletePrerequisites}
              className="text-xs font-extrabold text-slate-500 hover:text-[#141D3D] underline"
            >
              {isTa
                ? "எனக்கு இது ஏற்கனவே தெரியும் — படி 1-க்குச் செல்"
                : isTg
                ? "Idhu enakku munnadiye theriyum — Step 1-ku poganum"
                : "I already know this — Skip to Step 1"}
            </button>

            <button
              type="button"
              onClick={() => setPage(2)}
              className="inline-flex items-center gap-2 rounded-xl bg-[#C85A27] hover:bg-[#b24d1f] px-6 py-3 text-sm font-extrabold text-white shadow transition"
            >
              <span>
                {isTa
                  ? "அடுத்த பக்கம்: எளிய கேள்விகளைத் தீர்க்கவும்"
                  : isTg
                  ? "Next Page: Easy Questions Solve Pannunga"
                  : "Next Page: Solve Easy Questions"}
              </span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* PAGE 2: EASY PREREQUISITE QUESTIONS */}
      {page === 2 && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#141D3D] text-white p-4">
            <div className="flex items-center gap-2.5">
              <HelpCircle className="h-5 w-5 text-[#FFD66B]" />
              <div>
                <p className="text-sm font-black">
                  {isTa
                    ? "இந்த 4 எளிய கேள்விகளைத் தீர்த்தால் எடுத்துக்காட்டு 1.1 மிக எளிதாகும்!"
                    : isTg
                    ? "Indha 4 easy questions-a solve panna Example 1.1 romba easy aayidum!"
                    : "Solve these 4 easy questions to make Example 1.1 super easy!"}
                </p>
              </div>
            </div>
            <span className="rounded-full bg-[#FFD66B] px-3 py-1 text-xs font-black text-[#141D3D]">
              {solvedIds.length} / {totalQ}{" "}
              {isTa ? "சரி" : isTg ? "Solved" : "Solved"}
            </span>
          </div>

          <div className="space-y-4">
            {data.questions.map((q) => {
              const isSolved = solvedIds.includes(q.id);
              const wrongForQ = wrongMap[q.id] || [];
              return (
                <div
                  key={q.id}
                  className={`rounded-2xl border-2 p-5 space-y-3 transition ${
                    isSolved
                      ? "border-emerald-300 bg-emerald-50/40"
                      : "border-[#E5DEC9] bg-[#FFFDF5]"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm sm:text-base font-black text-[#141D3D]">
                      {pick(q.prompt)}
                    </p>
                    {isSolved && (
                      <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {q.options.map((opt, oIdx) => {
                      const isWrong = wrongForQ.includes(oIdx);
                      const isRight = isSolved && oIdx === q.correct;
                      return (
                        <button
                          key={oIdx}
                          type="button"
                          disabled={isSolved || isWrong}
                          onClick={() => handleOptionClick(q, oIdx)}
                          className={`rounded-xl border-2 px-4 py-3 text-left text-xs sm:text-sm font-bold transition ${
                            isRight
                              ? "bg-emerald-100 border-emerald-500 text-emerald-900"
                              : isWrong
                              ? "bg-rose-50 border-rose-400 text-rose-800 opacity-80"
                              : "bg-white border-[#E5DEC9] hover:bg-[#FFE596]/30 text-[#141D3D]"
                          } ${shakeKey === `${q.id}-${oIdx}` ? "animate-shake" : ""}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  {!isSolved && wrongForQ.length > 0 && (
                    <div className="rounded-xl bg-rose-50 border border-rose-200 p-3 space-y-1">
                      <p className="text-xs font-black text-rose-800">
                        {isTa
                          ? `ஏன் "${q.options[wrongForQ[wrongForQ.length - 1]]}" சரியல்ல?`
                          : isTg
                          ? `Yen "${q.options[wrongForQ[wrongForQ.length - 1]]}" correct illa?`
                          : `Why "${q.options[wrongForQ[wrongForQ.length - 1]]}" isn't right:`}
                      </p>
                      <p className="text-xs font-semibold text-rose-700">
                        {pick(q.hint)}
                      </p>
                    </div>
                  )}

                  {isSolved && (
                    <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3 space-y-1">
                      <p className="text-xs font-black text-emerald-900">
                        {isTa
                          ? "விரிவான விளக்கம்:"
                          : isTg
                          ? "Detailed Explanation:"
                          : "Detailed Explanation:"}
                      </p>
                      <p className="text-xs font-semibold text-emerald-800">
                        {pick(q.explain)}{" "}
                        {q.hint ? `(${pick(q.hint)})` : ""}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {allSolved && (
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-400 p-4 flex items-center gap-3">
              <Sparkles className="h-6 w-6 text-emerald-600 shrink-0" />
              <p className="text-sm font-black text-emerald-900">
                {isTa
                  ? "சூப்பர்! எல்லா அடிப்படைகளையும் முடித்துவிட்டீர்கள். இப்போது எடுத்துக்காட்டு 1.1 உங்களுக்கு மிக எளிதாக இருக்கும்!"
                  : isTg
                  ? "Super! Ella basics-um mudichitinga! Ippo Example 1.1 ungalukku romba easy-aa irukkum!"
                  : "Awesome! You nailed all the basics — now Example 1.1 will be super easy!"}
              </p>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={() => setPage(1)}
              className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#E5DEC9] bg-white hover:bg-[#FFFDF5] px-4 py-2.5 text-xs font-extrabold text-[#141D3D]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>
                {isTa
                  ? "முந்தைய பக்கம்: கேள்வி-பதில்"
                  : isTg
                  ? "Back: Basics Questions"
                  : "Back to Q&A"}
              </span>
            </button>

            <button
              type="button"
              onClick={onCompletePrerequisites}
              className={`inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-extrabold text-white shadow transition ${
                allSolved
                  ? "bg-emerald-600 hover:bg-emerald-700"
                  : "bg-[#C85A27] hover:bg-[#b24d1f]"
              }`}
            >
              <span>
                {isTa
                  ? "தொடரவும்: படி 1-க்குச் செல்"
                  : isTg
                  ? "Step 1-ku Pogalam →"
                  : "Go to Step 1"}
              </span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
