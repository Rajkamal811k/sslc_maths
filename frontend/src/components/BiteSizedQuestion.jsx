import { useState } from "react";
import { CheckCircle2, Sparkles } from "lucide-react";
import { BITE_SIZED_345 } from "../data/chapter1Topics345";

/**
 * Splits a multi-part math problem like "If A = ... then (i) ... (ii) ... (iii) ..."
 * into clean, readable chunks so kids don't see a wall of text.
 */
export function splitProblemParts(text) {
  if (!text) return [];
  const markerRegex = /(?=\((?:i|ii|iii|iv|v|1|2|3|4|5)\))/gi;
  const rawParts = text
    .split(markerRegex)
    .map((s) => s.trim())
    .filter(Boolean);
  return rawParts.length > 1 ? rawParts : [text];
}

export const BITE_SIZED_TASKS = {
  ...BITE_SIZED_345,
  "example-0": [
    {
      id: "ex0-fill1",
      type: "fill",
      partLabel: {
        en: "Start Easy • Count Elements",
        ta: "எளிதாகத் தொடங்கு • எண்ணிக்கை",
        tg: "Easy Start • Count Pannunga",
      },
      prompt: {
        en: "Given A = {1, 3, 5} and B = {2, 3}. How many items are in B?",
        ta: "A = {1, 3, 5} மற்றும் B = {2, 3}. B-ல் எத்தனை உறுப்புகள் உள்ளன?",
        tg: "A = {1, 3, 5} & B = {2, 3}. B-la ethana items irukku?",
      },
      prefix: "n(B) = ",
      answer: "2",
      hint: {
        en: "Count the items in B = {2, 3}.",
        ta: "B = {2, 3}-ல் உள்ள எண்களை எண்ணுங்கள்.",
        tg: "B = {2, 3} kulla irukura numbers-a count pannunga.",
      },
      explain: {
        en: "Great! B has 2 items (2 and 3), so n(B) = 2 (and n(A) = 3).",
        ta: "அருமை! B-ல் 2 உறுப்புகள் உள்ளன, எனவே n(B) = 2 (மற்றும் n(A) = 3).",
        tg: "Super! B-la 2 items irukku, so n(B) = 2 (and n(A) = 3).",
      },
    },
    {
      id: "ex0-match1",
      type: "match",
      partLabel: {
        en: "Part (i) • Match A × B and B × A",
        ta: "பகுதி (i) • A × B மற்றும் B × A பொருத்துக",
        tg: "Part (i) • A × B & B × A Match Pannunga",
      },
      prompt: {
        en: "Tap one on the left, then tap its matching set on the right:",
        ta: "இடது பக்கத்தில் ஒன்றைத் தொட்டு, வலது பக்கத்தில் சரியான விடையைத் தொடவும்:",
        tg: "Left-la onna click panni, right-la correct-aana set-a click pannunga:",
      },
      pairs: [
        {
          left: "A × B",
          right: "{(1,2), (1,3), (3,2), (3,3), (5,2), (5,3)}",
        },
        {
          left: "B × A",
          right: "{(2,1), (2,3), (2,5), (3,1), (3,3), (3,5)}",
        },
      ],
      explain: {
        en: "Awesome! In A × B, A's numbers (1, 3, 5) come FIRST. In B × A, B's numbers (2, 3) come FIRST.",
        ta: "அருமை! A × B-ல் A-வின் எண்கள் முதலில் வரும். B × A-ல் B-வின் எண்கள் முதலில் வரும்.",
        tg: "Super! A × B-la A numbers FIRST varum. B × A-la B numbers FIRST varum.",
      },
    },
    {
      id: "ex0-mcq1",
      type: "mcq",
      partLabel: {
        en: "Part (ii) • Compare A × B and B × A",
        ta: "பகுதி (ii) • A × B மற்றும் B × A ஒப்பிடுக",
        tg: "Part (ii) • A × B um B × A um Equal-aa?",
      },
      prompt: {
        en: "Is A × B = B × A?",
        ta: "A × B = B × A ஆகுமா?",
        tg: "A × B = B × A varumaa?",
      },
      options: ["Yes, both have 6 pairs","No, because (1, 2) ≠ (2, 1)","Always true for all sets/values","False, order or condition fails"],
      correct: 1,
      hint: {
        en: "Check if the pair (1, 2) is the same as (2, 1).",
        ta: "(1, 2) மற்றும் (2, 1) சமமா எனப் பாருங்கள்.",
        tg: "(1, 2) um (2, 1) um onnaa nu paarunga.",
      },
      explain: {
        en: "Correct! Order matters, so (1, 2) ≠ (2, 1), which means A × B ≠ B × A.",
        ta: "சரி! வரிசை முக்கியம், (1, 2) ≠ (2, 1), எனவே A × B ≠ B × A.",
        tg: "Correct! Order mukkiyam, so (1, 2) ≠ (2, 1) — adhanaala A × B ≠ B × A.",
      },
    },
    {
      id: "ex0-fill2",
      type: "fill",
      partLabel: {
        en: "Part (iii) • Total Pairs Count",
        ta: "பகுதி (iii) • மொத்த ஜோடிகள்",
        tg: "Part (iii) • Total Pairs Count",
      },
      prompt: {
        en: "Find n(A × B) = n(B × A) = n(A) × n(B) = 3 × 2 =",
        ta: "n(A × B) = n(B × A) = n(A) × n(B) = 3 × 2 = எவ்வளவு?",
        tg: "n(A × B) = n(B × A) = n(A) × n(B) = 3 × 2 = enna?",
      },
      prefix: "Total pairs = ",
      answer: "6",
      hint: {
        en: "Multiply 3 × 2.",
        ta: "3 × 2-ஐப் பெருக்கவும்.",
        tg: "3 × 2 multiply pannunga.",
      },
      explain: {
        en: "Nailed it! Both A × B and B × A have 6 pairs, and 3 × 2 = 6!",
        ta: "சூப்பர்! இரண்டிலும் 6 ஜோடிகள் உள்ளன, 3 × 2 = 6!",
        tg: "Kalakkitinga! Rendula-yume 6 pairs irukku, 3 × 2 = 6!",
      },
    },
  ],
  "example-1": [
    {
      id: "ex1-match",
      type: "match",
      partLabel: { en: "Part 1 • Match Coordinates", ta: "பகுதி 1 • எண்களைப் பொருத்துக", tg: "Part 1 • Match Pannunga" },
      prompt: {
        en: "From A × B = {(3, 2), (3, 4), (5, 2), (5, 4)}, match A and B:",
        ta: "A × B = {(3, 2), (3, 4), (5, 2), (5, 4)}-லிருந்து A மற்றும் B-ஐ பொருத்துக:",
        tg: "A × B = {(3, 2), (3, 4), (5, 2), (5, 4)}-la irundhu A & B match pannunga:",
      },
      pairs: [
        { left: "Set A (First numbers)", right: "{3, 5}" },
        { left: "Set B (Second numbers)", right: "{2, 4}" },
      ],
      explain: {
        en: "Awesome! First numbers give A = {3, 5} and second numbers give B = {2, 4}.",
        ta: "அருமை! முதல் எண்கள் A = {3, 5}, இரண்டாவது எண்கள் B = {2, 4}.",
        tg: "Super! A = {3, 5} & B = {2, 4}.",
      },
    },
  ],
  "example-2": [
    {
      id: "ex2-match",
      type: "match",
      partLabel: { en: "Step 1 • List Sets A, B, C", ta: "படி 1 • A, B, C பட்டியலிடு", tg: "Step 1 • A, B, C Sets Match" },
      prompt: {
        en: "Match each rule to its number set:",
        ta: "ஒவ்வொரு விதியையும் அதன் எண் கணத்துடன் பொருத்துக:",
        tg: "Ovvoru rule-aiyum adhodha number set kooda match pannunga:",
      },
      pairs: [
        { left: "A = {x ∈ ℕ | 1 < x < 4}", right: "{2, 3}" },
        { left: "B = {x ∈ 𝕎 | 0 ≤ x < 2}", right: "{0, 1}" },
        { left: "C = {x ∈ ℕ | x < 3}", right: "{1, 2}" },
      ],
      explain: {
        en: "Great! Now we have A = {2, 3}, B = {0, 1}, C = {1, 2}.",
        ta: "அருமை! இப்போது A = {2, 3}, B = {0, 1}, C = {1, 2}.",
        tg: "Super! Ippo A = {2, 3}, B = {0, 1}, C = {1, 2}.",
      },
    },
    {
      id: "ex2-mcq1",
      type: "mcq",
      partLabel: { en: "Part (i) • Find B ∪ C", ta: "பகுதி (i) • B ∪ C காண்க", tg: "Part (i) • B ∪ C Enna?" },
      prompt: {
        en: "With B = {0, 1} and C = {1, 2}, what is B ∪ C?",
        ta: "B = {0, 1}, C = {1, 2} எனில் B ∪ C என்ன?",
        tg: "B = {0, 1}, C = {1, 2} na B ∪ C enna?",
      },
      options: ["{1}","{0, 1, 2}","{0, 2}","∅ (Empty set)"],
      correct: 1,
      hint: { en: "Combine ALL elements from B and C.", ta: "B மற்றும் C இரண்டையும் சேர்க்கவும்.", tg: "B & C ellathaiyum serthukonga." },
      explain: { en: "Yes! B ∪ C = {0, 1, 2}, so A × (B ∪ C) has 2 × 3 = 6 pairs = (A × B) ∪ (A × C).", ta: "சரி! B ∪ C = {0, 1, 2}.", tg: "Super! B ∪ C = {0, 1, 2}." },
    },
    {
      id: "ex2-fill",
      type: "fill",
      partLabel: { en: "Part (ii) • Count Pairs in A × (B ∩ C)", ta: "பகுதி (ii) • ஜோடிகளின் எண்ணிக்கை", tg: "Part (ii) • Ethana Pairs?" },
      prompt: {
        en: "Since B ∩ C = {1} and A = {2, 3}, how many pairs are in A × (B ∩ C)?",
        ta: "B ∩ C = {1} மற்றும் A = {2, 3} எனில், A × (B ∩ C)-ல் எத்தனை ஜோடிகள்?",
        tg: "B ∩ C = {1} & A = {2, 3} na, A × (B ∩ C)-la ethana pairs?",
      },
      prefix: "Pairs = ",
      answer: "2",
      hint: { en: "n(A) = 2 and n(B ∩ C) = 1 → multiply 2 × 1.", ta: "2 × 1 = ?", tg: "2 × 1 = ?" },
      explain: { en: "Nailed it! {(2, 1), (3, 1)} — 2 pairs, matching (A × B) ∩ (A × C)!", ta: "சூப்பர்! 2 ஜோடிகள்: {(2, 1), (3, 1)}.", tg: "Kalakkitinga! 2 pairs: {(2, 1), (3, 1)}." },
    },
  ],
  "exercise-0": [
    {
      id: "q0-fill",
      type: "fill",
      partLabel: { en: "Part (i) • Count Pairs", ta: "பகுதி (i) • ஜோடிகள் எண்ணிக்கை", tg: "Part (i) • Ethana Pairs?" },
      prompt: {
        en: "For A = {2, -2, 3} and B = {1, -4}, how many pairs are in A × B?",
        ta: "A = {2, -2, 3}, B = {1, -4} எனில் A × B-ல் எத்தனை ஜோடிகள்?",
        tg: "A = {2, -2, 3}, B = {1, -4} na A × B-la ethana pairs?",
      },
      prefix: "n(A × B) = ",
      answer: "6",
      hint: { en: "n(A) = 3 and n(B) = 2 → 3 × 2.", ta: "3 × 2 = ?", tg: "3 × 2 = ?" },
      explain: { en: "Yes! 3 × 2 = 6 pairs.", ta: "சரி! 6 ஜோடிகள்.", tg: "Super! 6 pairs." },
    },
    {
      id: "q0-mcq1",
      type: "mcq",
      partLabel: { en: "Part (ii) • A = B = {p, q}", ta: "பகுதி (ii) • A = B = {p, q}", tg: "Part (ii) • A = B = {p, q}" },
      prompt: {
        en: "When A = B = {p, q}, what is A × B?",
        ta: "A = B = {p, q} எனில் A × B என்ன?",
        tg: "A = B = {p, q} na A × B enna?",
      },
      options: ["{(p, p), (q, q)}","{(p, p), (p, q), (q, p), (q, q)}","∅ (Empty set)","{(0, 0)}"],
      correct: 1,
      hint: { en: "2 × 2 = 4 pairs! Include (p, q) and (q, p) too.", ta: "2 × 2 = 4 ஜோடிகள்!", tg: "2 × 2 = 4 pairs varanum!" },
      explain: { en: "Correct! All 4 pairs: {(p, p), (p, q), (q, p), (q, q)}.", ta: "சரி! 4 ஜோடிகளும் சரியே.", tg: "Correct! Ella 4 pairs-um." },
    },
    {
      id: "q0-mcq2",
      type: "mcq",
      partLabel: { en: "Part (iii) • A = {m, n}, B = ∅", ta: "பகுதி (iii) • B = ∅", tg: "Part (iii) • B = ∅" },
      prompt: {
        en: "For A = {m, n} and B = ∅, which statement is true?",
        ta: "A = {m, n}, B = ∅ எனில் எது சரி?",
        tg: "A = {m, n}, B = ∅ na edhu correct?",
      },
      options: ["A × B = ∅ and A × A = {(m, m), (m, n), (n, m), (n, n)}","A × B = {(m, 0), (n, 0)}","A × B = ∅ and A × A = {(m, m), (n, m), (m, n), (n, n)}","∅ (Empty set)"],
      correct: 0,
      hint: { en: "∅ has no elements, so A × ∅ = ∅.", ta: "A × ∅ = ∅.", tg: "A × ∅ = ∅." },
      explain: { en: "Spot on! A × B = B × A = ∅, and A × A has 4 pairs.", ta: "அருமை! A × B = B × A = ∅.", tg: "Super! A × B = B × A = ∅." },
    },
  ],
  "exercise-1": [
    {
      id: "q1-mcq",
      type: "mcq",
      partLabel: { en: "Step 1 • Find Set B", ta: "படி 1 • கணம் B காண்க", tg: "Step 1 • Set B Kandupidinga" },
      prompt: {
        en: "B = {x | x is a prime number less than 10}. What is B?",
        ta: "B = {10-க்குக் குறைவான பகா எண்கள்} எனில் B என்ன?",
        tg: "B = {prime numbers < 10} na B enna?",
      },
      options: ["{2, 3, 5, 7}","{1, 2, 3, 5, 7}","{2, 3, 5, 7, 9}","∅ (Empty set)"],
      correct: 0,
      hint: { en: "1 is not prime and 9 = 3 × 3 is not prime.", ta: "1 மற்றும் 9 பகா எண்கள் அல்ல.", tg: "1 & 9 prime illa." },
      explain: { en: "Yes! B = {2, 3, 5, 7}.", ta: "சரி! B = {2, 3, 5, 7}.", tg: "Super! B = {2, 3, 5, 7}." },
    },
    {
      id: "q1-fill",
      type: "fill",
      partLabel: { en: "Step 2 • Total Pairs", ta: "படி 2 • மொத்த ஜோடிகள்", tg: "Step 2 • Total Pairs" },
      prompt: {
        en: "A = {1, 2, 3} and B = {2, 3, 5, 7}. How many pairs in A × B?",
        ta: "A = {1, 2, 3}, B = {2, 3, 5, 7} எனில் A × B-ல் எத்தனை ஜோடிகள்?",
        tg: "A = {1, 2, 3}, B = {2, 3, 5, 7} na A × B-la ethana pairs?",
      },
      prefix: "n(A × B) = ",
      answer: "12",
      hint: { en: "Multiply n(A) × n(B) = 3 × 4.", ta: "3 × 4 = ?", tg: "3 × 4 = ?" },
      explain: { en: "Nailed it! 3 × 4 = 12 pairs in both A × B and B × A.", ta: "சூப்பர்! 3 × 4 = 12 ஜோடிகள்.", tg: "Kalakkitinga! 12 pairs." },
    },
  ],
  "exercise-2": [
    {
      id: "q2-match",
      type: "match",
      partLabel: { en: "Find A and B from B × A", ta: "B × A-லிருந்து A, B காண்க", tg: "B × A-la irundhu A, B" },
      prompt: {
        en: "B × A = {(-2, 3), (-2, 4), (0, 3), (0, 4), (3, 3), (3, 4)}. Match A and B:",
        ta: "B × A-லிருந்து A மற்றும் B-ஐ பொருத்துக:",
        tg: "B × A-la irundhu A & B match pannunga:",
      },
      pairs: [
        { left: "B (First numbers)", right: "{-2, 0, 3}" },
        { left: "A (Second numbers)", right: "{3, 4}" },
      ],
      explain: {
        en: "Awesome! Since it's B × A, first coordinates are B = {-2, 0, 3} and second are A = {3, 4}.",
        ta: "அருமை! B = {-2, 0, 3} மற்றும் A = {3, 4}.",
        tg: "Super! B = {-2, 0, 3} & A = {3, 4}.",
      },
    },
  ],
  "exercise-3": [
    {
      id: "q3-mcq1",
      type: "mcq",
      partLabel: { en: "Step 1 • Find A × A", ta: "படி 1 • A × A காண்க", tg: "Step 1 • A × A" },
      prompt: {
        en: "A = {5, 6}. What is A × A?",
        ta: "A = {5, 6} எனில் A × A என்ன?",
        tg: "A = {5, 6} na A × A enna?",
      },
      options: ["{(5, 5), (5, 6), (6, 5), (6, 6)}","{(5, 6), (6, 5)}","{(5, 5), (6, 5), (5, 6), (6, 6)}","∅ (Empty set)"],
      correct: 0,
      hint: { en: "Include (5, 5) and (6, 6) too — 2 × 2 = 4 pairs!", ta: "4 ஜோடிகள் வர வேண்டும்!", tg: "4 pairs varanum!" },
      explain: { en: "Yes! LHS = {(5, 5), (5, 6), (6, 5), (6, 6)}.", ta: "சரி! LHS = 4 ஜோடிகள்.", tg: "Super! 4 pairs." },
    },
    {
      id: "q3-mcq2",
      type: "mcq",
      partLabel: { en: "Step 2 • Common Pairs in (B × B) ∩ (C × C)", ta: "படி 2 • பொது ஜோடிகள்", tg: "Step 2 • Common Pairs" },
      prompt: {
        en: "Since B ∩ C = {5, 6}, what are the common pairs in (B × B) ∩ (C × C)?",
        ta: "(B × B) ∩ (C × C)-ல் உள்ள பொது ஜோடிகள் எவை?",
        tg: "(B × B) ∩ (C × C)-la common pairs edhu?",
      },
      options: ["{(5, 5), (5, 6), (6, 5), (6, 6)} — matches A × A!","{(4, 4), (7, 7)}","{(5, 5), (6, 5), (5, 6), (6, 6)} — matches A × A!","∅ (Empty set)"],
      correct: 0,
      hint: { en: "Only pairs using {5, 6} appear in both B × B and C × C.", ta: "{5, 6} கொண்டு உருவாகும் ஜோடிகள் மட்டுமே பொதுவானவை.", tg: "{5, 6} pairs mattum dhaan rendulayum varum." },
      explain: { en: "Verified! LHS = RHS.", ta: "நிரூபிக்கப்பட்டது! LHS = RHS.", tg: "Verified! LHS = RHS." },
    },
  ],
  "exercise-4": [
    {
      id: "q4-match",
      type: "match",
      partLabel: { en: "Step 1 • Find Intersections", ta: "படி 1 • வெட்டு காண்க", tg: "Step 1 • Intersections Match" },
      prompt: {
        en: "A={1,2,3}, B={2,3,5}, C={3,4}, D={1,3,5}. Match A ∩ C and B ∩ D:",
        ta: "A ∩ C மற்றும் B ∩ D-ஐப் பொருத்துக:",
        tg: "A ∩ C & B ∩ D match pannunga:",
      },
      pairs: [
        { left: "A ∩ C", right: "{3}" },
        { left: "B ∩ D", right: "{3, 5}" },
      ],
      explain: { en: "Great! A ∩ C = {3} and B ∩ D = {3, 5}.", ta: "அருமை! A ∩ C = {3}, B ∩ D = {3, 5}.", tg: "Super! A ∩ C = {3}, B ∩ D = {3, 5}." },
    },
    {
      id: "q4-mcq",
      type: "mcq",
      partLabel: { en: "Step 2 • Check LHS = RHS", ta: "படி 2 • LHS = RHS சரிபார்", tg: "Step 2 • LHS = RHS Check" },
      prompt: {
        en: "What is {3} × {3, 5} (and does it equal (A × B) ∩ (C × D))?",
        ta: "{3} × {3, 5} என்ன? இது சமமா?",
        tg: "{3} × {3, 5} enna? Equal-aa?",
      },
      options: ["{(3, 3), (3, 5)} — Yes, True!","{(3, 5)} — False","{(3, 3), (5, 3)} — Yes, True!","∅ (Empty set)"],
      correct: 0,
      hint: { en: "Pair 3 with 3 and 3 with 5.", ta: "3-ஐ 3 மற்றும் 5 உடன் ஜோடி சேர்க்கவும்.", tg: "3-a 3 & 5 kooda pair pannunga." },
      explain: { en: "Yes! Both LHS and RHS equal {(3, 3), (3, 5)}.", ta: "சரி! LHS = RHS = {(3, 3), (3, 5)}.", tg: "Super! True!" },
    },
  ],
  "exercise-5": [
    {
      id: "q5-match",
      type: "match",
      partLabel: { en: "Step 1 • List Sets A, B, C", ta: "படி 1 • A, B, C கணங்கள்", tg: "Step 1 • A, B, C Sets Match" },
      prompt: {
        en: "Match each set description to its elements:",
        ta: "கணங்களை அவற்றின் உறுப்புகளுடன் பொருத்துக:",
        tg: "Sets-a correct elements kooda match pannunga:",
      },
      pairs: [
        { left: "A = {x ∈ 𝕎 | x < 2}", right: "{0, 1}" },
        { left: "B = {x ∈ ℕ | 1 < x ≤ 4}", right: "{2, 3, 4}" },
        { left: "C", right: "{3, 5}" },
      ],
      explain: { en: "Awesome! A = {0, 1}, B = {2, 3, 4}, C = {3, 5}.", ta: "அருமை! A = {0, 1}, B = {2, 3, 4}, C = {3, 5}.", tg: "Super! Sets ready." },
    },
    {
      id: "q5-mcq",
      type: "mcq",
      partLabel: { en: "Step 2 • Check B ∪ C & B ∩ C", ta: "படி 2 • B ∪ C & B ∩ C", tg: "Step 2 • B ∪ C & B ∩ C" },
      prompt: {
        en: "With B = {2, 3, 4} and C = {3, 5}, what are B ∪ C and B ∩ C?",
        ta: "B ∪ C மற்றும் B ∩ C எவை?",
        tg: "B ∪ C & B ∩ C enna?",
      },
      options: ["B ∪ C = {2, 3, 4, 5} and B ∩ C = {3}","B ∪ C = {3} and B ∩ C = {2, 3, 4, 5}","None of the above","All of the above"],
      correct: 0,
      hint: { en: "∪ combines all; ∩ takes only the common 3.", ta: "∪ எல்லாம், ∩ பொதுவான 3 மட்டும்.", tg: "∪ ellaam, ∩ common 3 mattum." },
      explain: { en: "Correct! Using these verifies all 3 distributive properties.", ta: "சரி! மூன்று பண்புகளும் நிரூபிக்கப்படுகின்றன.", tg: "Correct! Ellame verify aayidum." },
    },
  ],
  "exercise-6": [
    {
      id: "q6-match",
      type: "match",
      partLabel: { en: "Step 1 • Identify A, B, C", ta: "படி 1 • A, B, C கணங்கள்", tg: "Step 1 • A, B, C Match" },
      prompt: {
        en: "Match each description to its set:",
        ta: "விவரங்களைக் கணங்களுடன் பொருத்துக:",
        tg: "Descriptions-a sets kooda match pannunga:",
      },
      pairs: [
        { left: "A (natural < 8)", right: "{1, 2, 3, 4, 5, 6, 7}" },
        { left: "B (prime < 8)", right: "{2, 3, 5, 7}" },
        { left: "C (even prime)", right: "{2}" },
      ],
      explain: { en: "Great! Now all three sets are crystal clear.", ta: "அருமை! மூன்று கணங்களும் தயார்.", tg: "Super! Sets ready." },
    },
    {
      id: "q6-fill",
      type: "fill",
      partLabel: { en: "Step 2 • Count A × (B - C)", ta: "படி 2 • A × (B - C) எண்ணிக்கை", tg: "Step 2 • Ethana Pairs?" },
      prompt: {
        en: "Since n(A) = 7 and B - C = {3, 5, 7} (3 items), how many pairs are in A × (B - C)?",
        ta: "n(A) = 7 மற்றும் B - C = {3, 5, 7} (3 உறுப்புகள்) எனில், A × (B - C)-ல் எத்தனை ஜோடிகள்?",
        tg: "n(A) = 7 & B - C = {3, 5, 7} (3 items) na, A × (B - C)-la ethana pairs?",
      },
      prefix: "Pairs = ",
      answer: "21",
      hint: { en: "Multiply 7 × 3.", ta: "7 × 3 = ?", tg: "7 × 3 = ?" },
      explain: { en: "Nailed it! 7 × 3 = 21 pairs on both LHS and RHS!", ta: "சூப்பர்! 7 × 3 = 21 ஜோடிகள்.", tg: "Kalakkitinga! 21 pairs." },
    },
  ],
  "example-3": [
    {
      id: "ex3-mcq1",
      type: "mcq",
      partLabel: { en: "Part (i) • Check R₁", ta: "பகுதி (i) • R₁ சரிபார்", tg: "Part (i) • R₁ Check" },
      prompt: {
        en: "A = {3, 4, 7, 8}, B = {1, 7, 10}. Is R₁ = {(3,7), (4,7), (7,10), (8,1)} a relation from A to B?",
        ta: "R₁ = {(3,7), (4,7), (7,10), (8,1)} என்பது A-லிருந்து B-க்கு உறவா?",
        tg: "R₁ = {(3,7), (4,7), (7,10), (8,1)} A to B relation-aa?",
      },
      options: ["Yes, every pair is in A × B","No, there is an outsider","Always true for all sets/values","False, order or condition fails"],
      correct: 0,
      hint: { en: "3,4,7,8 ∈ A and 7,10,1 ∈ B!", ta: "அனைத்து முதல் எண்களும் A-ல், இரண்டாவது B-ல் உள்ளன.", tg: "Ella first numbers A-la, second numbers B-la irukku!" },
      explain: { en: "Yes! R₁ ⊆ A × B, so R₁ IS a relation.", ta: "சரி! R₁ ஒரு உறவு.", tg: "Super! R₁ relation dhaan." },
    },
    {
      id: "ex3-mcq2",
      type: "mcq",
      partLabel: { en: "Part (ii) • Check R₂", ta: "பகுதி (ii) • R₂ சரிபார்", tg: "Part (ii) • R₂ Check" },
      prompt: {
        en: "Is R₂ = {(3,1), (4,12)} a relation from A = {3,4,7,8} to B = {1,7,10}?",
        ta: "R₂ = {(3,1), (4,12)} என்பது உறவா?",
        tg: "R₂ = {(3,1), (4,12)} relation-aa?",
      },
      options: ["Yes","No, because 12 ∉ B","Always true for all sets/values","False, order or condition fails"],
      correct: 1,
      hint: { en: "Check (4, 12): is 12 in B = {1, 7, 10}?", ta: "12 என்பது B-ல் உள்ளதா?", tg: "12 B-la irukkaa?" },
      explain: { en: "Right! (4, 12) ∉ A × B, so R₂ is NOT a relation.", ta: "சரி! R₂ உறவு அல்ல.", tg: "Correct! R₂ relation illa." },
    },
    {
      id: "ex3-mcq3",
      type: "mcq",
      partLabel: { en: "Part (iii) • Check R₃", ta: "பகுதி (iii) • R₃ சரிபார்", tg: "Part (iii) • R₃ Check" },
      prompt: {
        en: "In R₃ = {(3,7), (4,10), (7,7), (7,8), (8,11), (8,7), (8,10)}, which values are NOT in B = {1, 7, 10}?",
        ta: "R₃-ல் B = {1, 7, 10}-ல் இல்லாத எண்கள் எவை?",
        tg: "R₃-la B = {1, 7, 10}-la illaadha numbers edhu?",
      },
      options: ["8 and 11 (from (7,8) and (8,11))","None — all are in B","8 and 11 (from (8, 7) and (11, 8))","∅ (Empty set)"],
      correct: 0,
      hint: { en: "Look at (7, 8) and (8, 11).", ta: "(7, 8) மற்றும் (8, 11) பாருங்கள்.", tg: "(7, 8) & (8, 11) paarunga." },
      explain: { en: "Spot on! 8 ∉ B and 11 ∉ B, so R₃ is NOT a relation.", ta: "சரி! R₃ உறவு அல்ல.", tg: "Super! R₃ relation illa." },
    },
  ],
  "example-4": [
    {
      id: "ex4-match",
      type: "match",
      partLabel: { en: "Match Forms, Domain & Range", ta: "முறைகள், மதிப்பகம் & வீச்சகம்", tg: "Match Forms, Domain & Range" },
      prompt: {
        en: "Arrows: 5→3, 6→4, 7→5 (8 has no arrow). Match each item:",
        ta: "அம்புகள்: 5→3, 6→4, 7→5. பொருத்துக:",
        tg: "Arrows: 5→3, 6→4, 7→5. Match pannunga:",
      },
      pairs: [
        { left: "Roster Form", right: "{(5, 3), (6, 4), (7, 5)}" },
        { left: "Domain", right: "{5, 6, 7}" },
        { left: "Range", right: "{3, 4, 5}" },
      ],
      explain: { en: "Awesome! And the Set-Builder rule is {(x, y) | y = x - 2, x ∈ P, y ∈ Q}.", ta: "அருமை! R = {(x, y) | y = x - 2}.", tg: "Super! Rule: y = x - 2." },
    },
  ],
  "exercise-7": [
    {
      id: "q7-match",
      type: "match",
      partLabel: { en: "Match Each R to Valid / Not Valid", ta: "உறவா இல்லையா பொருத்துக", tg: "Match Valid / Not Valid" },
      prompt: {
        en: "A = {1, 2, 3, 7}, B = {3, 0, -1, 7}. Match R₁, R₂, R₃:",
        ta: "R₁, R₂, R₃ ஆகியவற்றைப் பொருத்துக:",
        tg: "R₁, R₂, R₃ match pannunga:",
      },
      pairs: [
        { left: "R₁ = {(2,1), (7,1)}", right: "Not a relation (1 ∉ B)" },
        { left: "R₂ = {(-1,1)}", right: "Not a relation (-1 ∉ A)" },
        { left: "R₃ = {(2,-1), (7,7), (1,3)}", right: "Relation ✓ (all in A × B)" },
      ],
      explain: { en: "Great! And R₄ fails because 0 ∉ A. So only R₃ is a relation!", ta: "அருமை! R₃ மட்டுமே உறவு!", tg: "Super! R₃ mattum dhaan relation!" },
    },
  ],
  "exercise-8": [
    {
      id: "q8-fill",
      type: "fill",
      partLabel: { en: "Step 1 • Find Largest x with x² ≤ 45", ta: "படி 1 • x² ≤ 45 ஆகும் பெரிய x", tg: "Step 1 • Largest x with x² ≤ 45" },
      prompt: {
        en: "What is the largest whole number x in {1..45} whose square x² ≤ 45?",
        ta: "x² ≤ 45 ஆக இருக்கும் மிகப்பெரிய எண் x எது?",
        tg: "x² ≤ 45 varra largest number x enna?",
      },
      prefix: "Max x = ",
      answer: "6",
      hint: { en: "6² = 36 ≤ 45, 7² = 49 > 45.", ta: "6² = 36, 7² = 49.", tg: "6² = 36, 7² = 49." },
      explain: { en: "Yes! Domain = {1, 2, 3, 4, 5, 6} and Range = {1, 4, 9, 16, 25, 36}.", ta: "சரி! 6 வரை.", tg: "Super! Max x = 6." },
    },
  ],
  "exercise-9": [
    {
      id: "q9-match",
      type: "match",
      partLabel: { en: "Match Domain & Range for y = x + 3", ta: "மதிப்பகம் & வீச்சகம் பொருத்துக", tg: "Domain & Range Match" },
      prompt: {
        en: "For R = {(x, y) | y = x + 3, x ∈ {0, 1, 2, 3, 4, 5}}, match Domain and Range:",
        ta: "மதிப்பகம் மற்றும் வீச்சகம் பொருத்துக:",
        tg: "Domain & Range match pannunga:",
      },
      pairs: [
        { left: "Domain (x values)", right: "{0, 1, 2, 3, 4, 5}" },
        { left: "Range (y = x + 3)", right: "{3, 4, 5, 6, 7, 8}" },
      ],
      explain: { en: "Spot on! Add 3 to each x to get the Range.", ta: "சரி! ஒவ்வொரு x உடன் 3 கூட்டினால் வீச்சகம்.", tg: "Super! Add 3 to each x." },
    },
  ],
  "exercise-10": [
    {
      id: "q10-match",
      type: "match",
      partLabel: { en: "Match (i) and (ii) Roster Forms", ta: "(i) & (ii) பட்டியல் முறை பொருத்துக", tg: "Match (i) & (ii) Roster Forms" },
      prompt: {
        en: "Match each rule to its Roster pairs:",
        ta: "ஒவ்வொரு விதியையும் அதன் ஜோடிகளுடன் பொருத்துக:",
        tg: "Ovvoru rule-aiyum pairs kooda match pannunga:",
      },
      pairs: [
        { left: "(i) x = 2y, x∈{2..5}, y∈{1..4}", right: "{(2, 1), (4, 2)}" },
        { left: "(ii) y = x + 3, x,y ∈ ℕ < 10", right: "{(1,4), (2,5), ..., (6,9)}" },
      ],
      explain: { en: "Awesome! (i) has 2 pairs and (ii) has 6 pairs.", ta: "அருமை! (i) 2 ஜோடிகள், (ii) 6 ஜோடிகள்.", tg: "Super! (i) 2 pairs, (ii) 6 pairs." },
    },
  ],
  "exercise-11": [
    {
      id: "q11-fill",
      type: "fill",
      partLabel: { en: "Count Total Ordered Pairs in R", ta: "மொத்த ஜோடிகள் எண்ணிக்கை", tg: "Total Pairs Count" },
      prompt: {
        en: "5 Assistants + 4 Clerks + 3 Managers + 2 Executives = how many pairs in R?",
        ta: "5 + 4 + 3 + 2 = மொத்தம் எத்தனை ஜோடிகள்?",
        tg: "5 + 4 + 3 + 2 = motham ethana pairs?",
      },
      prefix: "Total pairs = ",
      answer: "14",
      hint: { en: "Add 5 + 4 + 3 + 2.", ta: "5 + 4 + 3 + 2 = ?", tg: "5 + 4 + 3 + 2 = ?" },
      explain: { en: "Yes! 14 ordered pairs like (10000, A₁) ... (100000, E₂).", ta: "சரி! 14 ஜோடிகள்.", tg: "Super! 14 pairs." },
    },
  ],
};

export function BiteSizedQuestion({
  problemKey,
  lang = "en",
  isTa = false,
  onAllDone,
}) {
  const isTg = lang === "tg";
  const pick = (obj) => {
    if (!obj) return "";
    if (isTa) return obj.ta || obj.en;
    if (isTg) return obj.tg || obj.en;
    return obj.en;
  };

  const tasks = BITE_SIZED_TASKS[problemKey];
  const [taskIdx, setTaskIdx] = useState(0);
  const [doneIds, setDoneIds] = useState([]);

  // MCQ state
  const [wrongMcq, setWrongMcq] = useState([]);
  const [shake, setShake] = useState(false);

  // Fill-up state
  const [fillVal, setFillVal] = useState("");
  const [fillWrong, setFillWrong] = useState(false);

  // Match state
  const [selectedLeft, setSelectedLeft] = useState(null);
  const [matchedLefts, setMatchedLefts] = useState([]);
  const [matchWrong, setMatchWrong] = useState(false);

  if (!tasks || tasks.length === 0) return null;

  const task = tasks[taskIdx];
  const isCurrentDone = doneIds.includes(task.id);
  const allDone = doneIds.length === tasks.length;

  const markTaskDone = () => {
    setDoneIds((prev) => (prev.includes(task.id) ? prev : [...prev, task.id]));
  };

  const goNextTask = () => {
    if (taskIdx + 1 < tasks.length) {
      setTaskIdx(taskIdx + 1);
      setWrongMcq([]);
      setFillVal("");
      setFillWrong(false);
      setSelectedLeft(null);
      setMatchedLefts([]);
      setMatchWrong(false);
    } else if (onAllDone) {
      onAllDone();
    }
  };

  // Deterministic rotation so no right-hand item sits directly across from its match
  const rightItems =
    task.type === "match" && task.pairs.length > 1
      ? [...task.pairs.slice(1), task.pairs[0]].map((p) => p.right)
      : task.type === "match"
      ? task.pairs.map((p) => p.right)
      : [];

  return (
    <div className="rounded-2xl border-2 border-[#F5C64F] bg-[#FFFDF5] p-5 space-y-4">
      {/* Header + Mini Progress */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFD66B] px-3 py-1 text-[11px] font-black text-[#141D3D]">
          <Sparkles className="h-3.5 w-3.5 text-[#C85A27]" />
          {pick(task.partLabel)}
        </span>
        <span className="text-xs font-extrabold text-[#C85A27]">
          {taskIdx + 1} / {tasks.length}
        </span>
      </div>

      {/* Progress dots */}
      <div className="flex gap-1.5">
        {tasks.map((t, i) => {
          const done = doneIds.includes(t.id);
          const active = i === taskIdx;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setTaskIdx(i);
                setWrongMcq([]);
                setFillVal("");
                setFillWrong(false);
                setSelectedLeft(null);
                setMatchedLefts([]);
                setMatchWrong(false);
              }}
              className={`h-2 flex-1 rounded-full transition ${
                done
                  ? "bg-emerald-500"
                  : active
                  ? "bg-[#C85A27]"
                  : "bg-[#E5DEC9]"
              }`}
              aria-label={`Part ${i + 1}`}
            />
          );
        })}
      </div>

      <p className="text-sm sm:text-base font-black text-[#141D3D]">
        {pick(task.prompt)}
      </p>

      {/* TYPE 1: FILL-UP */}
      {task.type === "fill" && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-black text-[#141D3D]">{task.prefix}</span>
            <input
              type="text"
              value={fillVal}
              disabled={isCurrentDone}
              onChange={(e) => {
                setFillVal(e.target.value);
                setFillWrong(false);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !isCurrentDone) {
                  if (fillVal.trim() === task.answer) {
                    markTaskDone();
                    setFillWrong(false);
                  } else {
                    setFillWrong(true);
                  }
                }
              }}
              placeholder="?"
              className={`w-24 rounded-xl border-2 px-3 py-2 text-center text-base font-black outline-none transition ${
                isCurrentDone
                  ? "border-emerald-500 bg-emerald-50 text-emerald-900"
                  : fillWrong
                  ? "border-rose-500 bg-rose-50 text-rose-900"
                  : "border-[#E5DEC9] bg-white text-[#141D3D] focus:border-[#C85A27]"
              }`}
            />
            {!isCurrentDone && (
              <button
                type="button"
                onClick={() => {
                  if (fillVal.trim() === task.answer) {
                    markTaskDone();
                    setFillWrong(false);
                  } else {
                    setFillWrong(true);
                  }
                }}
                className="rounded-xl bg-[#141D3D] hover:bg-[#1e2a54] px-4 py-2 text-xs font-extrabold text-white"
              >
                {isTa ? "சரிபார்" : isTg ? "Check Pannunga" : "Check"}
              </button>
            )}
          </div>
          {fillWrong && !isCurrentDone && (
            <p className="text-xs font-bold text-rose-700">{pick(task.hint)}</p>
          )}
        </div>
      )}

      {/* TYPE 2: MCQ */}
      {task.type === "mcq" && (
        <div className="space-y-2.5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {task.options.map((opt, oIdx) => {
              const isWrong = wrongMcq.includes(oIdx);
              const isRight = isCurrentDone && oIdx === task.correct;
              return (
                <button
                  key={oIdx}
                  type="button"
                  disabled={isCurrentDone || isWrong}
                  onClick={() => {
                    if (isCurrentDone || isWrong) return;
                    if (oIdx === task.correct) {
                      markTaskDone();
                    } else {
                      setWrongMcq((prev) => [...prev, oIdx]);
                      setShake(true);
                      setTimeout(() => setShake(false), 400);
                    }
                  }}
                  className={`rounded-xl border-2 p-3.5 text-left text-xs sm:text-sm font-bold transition ${
                    isRight
                      ? "bg-emerald-50 border-emerald-500 text-emerald-900"
                      : isWrong
                      ? "bg-rose-50 border-rose-400 text-rose-800 opacity-80"
                      : "bg-white border-[#E5DEC9] hover:bg-[#FFE596]/30 text-[#141D3D]"
                  } ${shake ? "animate-shake" : ""}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
          {wrongMcq.length > 0 && !isCurrentDone && (
            <div className="rounded-xl bg-rose-50 border border-rose-200 p-3 space-y-1">
              <p className="text-xs font-black text-rose-800">
                {isTa
                  ? `ஏன் "${task.options[wrongMcq[wrongMcq.length - 1]]}" சரியல்ல?`
                  : isTg
                  ? `Yen "${task.options[wrongMcq[wrongMcq.length - 1]]}" correct illa?`
                  : `Why "${task.options[wrongMcq[wrongMcq.length - 1]]}" isn't right:`}
              </p>
              <p className="text-xs font-semibold text-rose-700">
                {pick(task.hint)}
              </p>
            </div>
          )}
        </div>
      )}

      {/* TYPE 3: MATCH */}
      {task.type === "match" && (
        <div className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Left column */}
            <div className="space-y-2">
              {task.pairs.map((p) => {
                const isMatched = matchedLefts.includes(p.left) || isCurrentDone;
                const isSelected = selectedLeft === p.left;
                return (
                  <button
                    key={p.left}
                    type="button"
                    disabled={isMatched}
                    onClick={() => {
                      setSelectedLeft(p.left);
                      setMatchWrong(false);
                    }}
                    className={`w-full rounded-xl border-2 p-3 text-left text-sm font-black transition ${
                      isMatched
                        ? "bg-emerald-50 border-emerald-500 text-emerald-900"
                        : isSelected
                        ? "bg-[#141D3D] border-[#141D3D] text-white"
                        : "bg-white border-[#E5DEC9] hover:bg-[#FFE596]/30 text-[#141D3D]"
                    }`}
                  >
                    {p.left} {isMatched && "✓"}
                  </button>
                );
              })}
            </div>

            {/* Right column */}
            <div className="space-y-2">
              {rightItems.map((rText) => {
                const owner = task.pairs.find((p) => p.right === rText);
                const isMatched =
                  (owner && matchedLefts.includes(owner.left)) || isCurrentDone;
                return (
                  <button
                    key={rText}
                    type="button"
                    disabled={isMatched || !selectedLeft}
                    onClick={() => {
                      if (!selectedLeft || isMatched) return;
                      if (owner && owner.left === selectedLeft) {
                        const nextMatched = [...matchedLefts, owner.left];
                        setMatchedLefts(nextMatched);
                        setSelectedLeft(null);
                        setMatchWrong(false);
                        if (nextMatched.length === task.pairs.length) {
                          markTaskDone();
                        }
                      } else {
                        setMatchWrong(true);
                      }
                    }}
                    className={`w-full rounded-xl border-2 p-3 text-left text-xs font-bold transition ${
                      isMatched
                        ? "bg-emerald-50 border-emerald-500 text-emerald-900"
                        : !selectedLeft
                        ? "bg-slate-50 border-[#E5DEC9] text-slate-500 cursor-not-allowed"
                        : "bg-white border-[#E5DEC9] hover:bg-[#FFE596]/40 text-[#141D3D]"
                    }`}
                  >
                    {rText}
                  </button>
                );
              })}
            </div>
          </div>
          {matchWrong && !isCurrentDone && (
            <p className="text-xs font-bold text-rose-700">
              {isTa
                ? "தவறான ஜோடி! முதல் எண்ணைப் பார்த்து மீண்டும் முயற்சி செய்யுங்கள்."
                : isTg
                ? "Wrong pair! First number edhu nu paarthu marubadiyum try pannunga."
                : "Not quite! Check which set's numbers come FIRST."}
            </p>
          )}
        </div>
      )}

      {/* Feedback & Next mini-question */}
      {isCurrentDone && (
        <div className="rounded-xl bg-emerald-50 border-2 border-emerald-300 p-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1 text-xs sm:text-sm font-bold text-emerald-900">
            <div className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>{pick(task.explain)}</span>
            </div>
            {task.hint && (
              <p className="text-xs font-semibold text-emerald-800 pl-6">
                {isTa ? "காரணம்: " : isTg ? "Reason: " : "Why: "}
                {pick(task.hint)}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={goNextTask}
            className="rounded-xl bg-emerald-600 hover:bg-emerald-700 px-4 py-2 text-xs font-extrabold text-white"
          >
            {taskIdx + 1 < tasks.length
              ? isTa
                ? "அடுத்த சின்ன கேள்வி →"
                : isTg
                ? "Next Small Question →"
                : "Next Small Question →"
              : allDone
              ? isTa
                ? "முழு தீர்வைப் பார் →"
                : isTg
                ? "Step-by-Step Solution Paarunga →"
                : "Watch Full Solution →"
              : "Next →"}
          </button>
        </div>
      )}
    </div>
  );
}
