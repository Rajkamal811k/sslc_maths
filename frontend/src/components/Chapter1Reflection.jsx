import { useState } from "react";
import { CheckCircle2, Sparkles, Trophy } from "lucide-react";
import { REFLECTIONS_345 } from "../data/chapter1Topics345";

export const CHAPTER1_REFLECTIONS = {
  ...REFLECTIONS_345,
  "example-0": {
    title: {
      en: "Reflection: Did You Master Cartesian Product Basics?",
      ta: "சுய மதிப்பீடு: கார்டீசியன் பெருக்கல் புரிந்ததா?",
      tg: "Reflection: Cartesian Product Nalla Purinjidhaa?",
    },
    subtitle: {
      en: "Try these 4 fresh 1-mark questions (new numbers!) to be 100% sure you got every concept.",
      ta: "நீங்கள் கற்றதை உறுதி செய்ய 4 புதிய 1-மதிப்பெண் கேள்விகளுக்கு விடையளியுங்கள்!",
      tg: "Pudhu numbers-oda indha 4 easy 1-mark questions try panni check pannunga!",
    },
    questions: [
      {
        id: "r-ex0-1",
        conceptTag: "A × B",
        prompt: {
          en: "1. If P = {7, 8} and Q = {9}, what is P × Q?",
          ta: "1. P = {7, 8} மற்றும் Q = {9} எனில் P × Q என்ன?",
          tg: "1. P = {7, 8} & Q = {9} na, P × Q enna?",
        },
        options: ["{(9, 7), (9, 8)}", "{(7, 9), (8, 9)}", "{7, 8, 9}", "{(7, 8), (9, 9)}"],
        correct: 1,
        hint: {
          en: "P's items come FIRST in P × Q!",
          ta: "P × Q-ல் P-ன் உறுப்புகள் முதலில் வரும்!",
          tg: "P × Q-la P numbers FIRST varum!",
        },
        explain: {
          en: "Right! {(7, 9), (8, 9)}.",
          ta: "சரி! {(7, 9), (8, 9)}.",
          tg: "Super! {(7, 9), (8, 9)}.",
        },
      },
      {
        id: "r-ex0-2",
        conceptTag: "Order",
        prompt: {
          en: "2. Why is P × Q NOT equal to Q × P when P = {7, 8} and Q = {9}?",
          ta: "2. P × Q ≠ Q × P ஏன்?",
          tg: "2. P × Q um Q × P um yen equal illa?",
        },
        options: ["They have different number of pairs","Because (7, 9) ≠ (9, 7) — order matters","Because 7 + 9 ≠ 10","∅ (Empty set)"],
        correct: 1,
        hint: {
          en: "Compare (7, 9) and (9, 7).",
          ta: "(7, 9) மற்றும் (9, 7) ஆகியவற்றை ஒப்பிடுங்கள்.",
          tg: "(7, 9) um (9, 7) um onnaa?",
        },
        explain: {
          en: "Yes! Order matters in ordered pairs.",
          ta: "சரி! வரிசை முக்கியம்.",
          tg: "Correct! Order mukkiyam.",
        },
      },
      {
        id: "r-ex0-3",
        conceptTag: "n(A × B)",
        prompt: {
          en: "3. If n(P) = 4 and n(Q) = 5, what is n(Q × P)?",
          ta: "3. n(P) = 4 மற்றும் n(Q) = 5 எனில் n(Q × P) எவ்வளவு?",
          tg: "3. n(P) = 4 & n(Q) = 5 na, n(Q × P) enna?",
        },
        options: ["9", "20", "1", "45"],
        correct: 1,
        hint: {
          en: "n(Q × P) = n(Q) × n(P) = 5 × 4.",
          ta: "5 × 4 = ?",
          tg: "5 × 4 = ?",
        },
        explain: {
          en: "Spot on! 5 × 4 = 20 pairs.",
          ta: "அருமை! 20 ஜோடிகள்.",
          tg: "Super! 20 pairs.",
        },
      },
      {
        id: "r-ex0-4",
        conceptTag: "Equal Counts",
        prompt: {
          en: "4. Which statement is ALWAYS true for any sets A and B?",
          ta: "4. எந்த A, B கணங்களுக்கும் எப்போதும் சரியான கூற்று எது?",
          tg: "4. Endha sets A, B-kum EPPODHUME true aagura statement edhu?",
        },
        options: ["A × B = B × A","n(A × B) = n(B × A)","n(A × B) = n(A) + n(B)","None of the above"],
        correct: 1,
        hint: {
          en: "The pairs may look different, but the COUNT of pairs is always the same!",
          ta: "ஜோடிகளின் எண்ணிக்கை எப்போதும் சமம்!",
          tg: "Pairs count eppodhume equal!",
        },
        explain: {
          en: "Nailed it! n(A × B) = n(B × A) = n(A) × n(B).",
          ta: "சூப்பர்! n(A × B) = n(B × A).",
          tg: "Kalakkitinga! n(A × B) = n(B × A).",
        },
      },
    ],
  },
  "example-1": {
    title: {
      en: "Reflection: Finding Sets from A × B",
      ta: "சுய மதிப்பீடு: A × B-லிருந்து கணங்கள் காணுதல்",
      tg: "Reflection: A × B-la irundhu Sets Kandupidikradhu",
    },
    subtitle: {
      en: "Test yourself with 3 fresh 1-mark questions!",
      ta: "3 புதிய 1-மதிப்பெண் கேள்விகள் மூலம் சரிபார்க்கவும்!",
      tg: "3 pudhu 1-mark questions try panni check pannunga!",
    },
    questions: [
      {
        id: "r-ex1-1",
        conceptTag: "Set A",
        prompt: {
          en: "1. If A × B = {(10, 1), (10, 2), (20, 1), (20, 2)}, what is A?",
          ta: "1. A × B = {(10, 1), (10, 2), (20, 1), (20, 2)} எனில் A என்ன?",
          tg: "1. A × B = {(10, 1), (10, 2), (20, 1), (20, 2)} na, A enna?",
        },
        options: ["{1, 2}","{10, 20}","{10, 1}","∅ (Empty set)"],
        correct: 1,
        hint: { en: "Take all unique FIRST numbers.", ta: "முதல் எண்களை மட்டும் எடுக்கவும்.", tg: "FIRST numbers mattum edunga." },
        explain: { en: "Yes! A = {10, 20}.", ta: "சரி! A = {10, 20}.", tg: "Super! A = {10, 20}." },
      },
      {
        id: "r-ex1-2",
        conceptTag: "Set B",
        prompt: {
          en: "2. From the same A × B = {(10, 1), (10, 2), (20, 1), (20, 2)}, what is B?",
          ta: "2. அதே A × B-லிருந்து B என்ன?",
          tg: "2. Adhe A × B-la irundhu B enna?",
        },
        options: ["{1, 2}","{10, 20}","{2, 20}","∅ (Empty set)"],
        correct: 0,
        hint: { en: "Take all unique SECOND numbers.", ta: "இரண்டாவது எண்களை மட்டும் எடுக்கவும்.", tg: "SECOND numbers mattum edunga." },
        explain: { en: "Correct! B = {1, 2}.", ta: "சரி! B = {1, 2}.", tg: "Correct! B = {1, 2}." },
      },
      {
        id: "r-ex1-3",
        conceptTag: "No Duplicates",
        prompt: {
          en: "3. If second coordinates are 7, 7, 7, what is n(B)?",
          ta: "3. இரண்டாவது எண்கள் 7, 7, 7 எனில் n(B) எவ்வளவு?",
          tg: "3. Second numbers 7, 7, 7 na, n(B) enna?",
        },
        options: ["3","1","7","4"],
        correct: 1,
        hint: { en: "B = {7} has only 1 unique item!", ta: "B = {7}-ல் 1 உறுப்பு மட்டுமே உள்ளது!", tg: "B = {7}-la 1 item mattum dhaan!" },
        explain: { en: "Nice! Repeated items count only once, so n(B) = 1.", ta: "அருமை! n(B) = 1.", tg: "Super! n(B) = 1." },
      },
    ],
  },
  "example-2": {
    title: {
      en: "Reflection: ℕ, 𝕎, Union (∪) & Intersection (∩)",
      ta: "சுய மதிப்பீடு: ℕ, 𝕎, சேர்ப்பு (∪) & வெட்டு (∩)",
      tg: "Reflection: ℕ, 𝕎, Union (∪) & Intersection (∩)",
    },
    subtitle: {
      en: "Check every single concept with these 4 fresh 1-mark questions!",
      ta: "நீங்கள் கற்ற அனைத்துக் கருத்துகளையும் 4 புதிய கேள்விகள் மூலம் சரிபார்க்கவும்!",
      tg: "Ellaa concepts-um purinjidhaa nu indha 4 pudhu questions-la check pannunga!",
    },
    questions: [
      {
        id: "r-ex2-1",
        conceptTag: "ℕ vs 𝕎",
        prompt: {
          en: "1. List {x ∈ 𝕎 | x ≤ 2}:",
          ta: "1. {x ∈ 𝕎 | x ≤ 2} என்பது எது?",
          tg: "1. {x ∈ 𝕎 | x ≤ 2} na enna?",
        },
        options: ["{1, 2}","{0, 1, 2}","{0, 1}","∅ (Empty set)"],
        correct: 1,
        hint: { en: "𝕎 starts at 0, and ≤ 2 includes 2.", ta: "𝕎 0-ல் தொடங்கும், ≤ 2 என்றால் 2 உண்டு.", tg: "𝕎 0-la start, ≤ 2 na 2-um varum." },
        explain: { en: "Yes! {0, 1, 2}.", ta: "சரி! {0, 1, 2}.", tg: "Super! {0, 1, 2}." },
      },
      {
        id: "r-ex2-2",
        conceptTag: "Union ∪",
        prompt: {
          en: "2. If X = {4, 5} and Y = {5, 6, 7}, what is X ∪ Y?",
          ta: "2. X = {4, 5}, Y = {5, 6, 7} எனில் X ∪ Y என்ன?",
          tg: "2. X = {4, 5}, Y = {5, 6, 7} na X ∪ Y enna?",
        },
        options: ["{5}","{4, 5, 6, 7}","{4, 6, 7}","∅ (Empty set)"],
        correct: 1,
        hint: { en: "Union (∪) combines ALL items from both sets!", ta: "சேர்ப்பு (∪) இரண்டையும் ஒன்றாகச் சேர்க்கும்!", tg: "Union (∪) renduthulayum irukura ella items-aiyum serkkum!" },
        explain: { en: "Great! {4, 5, 6, 7}.", ta: "அருமை! {4, 5, 6, 7}.", tg: "Super! {4, 5, 6, 7}." },
      },
      {
        id: "r-ex2-3",
        conceptTag: "Intersection ∩",
        prompt: {
          en: "3. With X = {4, 5} and Y = {5, 6, 7}, what is X ∩ Y?",
          ta: "3. X = {4, 5}, Y = {5, 6, 7} எனில் X ∩ Y என்ன?",
          tg: "3. X = {4, 5}, Y = {5, 6, 7} na X ∩ Y enna?",
        },
        options: ["{5}","{4, 5, 6, 7}","∅","∅ (Empty set)"],
        correct: 0,
        hint: { en: "Intersection (∩) picks ONLY what is common in both.", ta: "வெட்டு (∩) பொதுவானதை மட்டும் எடுக்கும்.", tg: "Intersection (∩) common-aa irukuradhu mattum edukum." },
        explain: { en: "Spot on! Only 5 is common.", ta: "சரி! 5 மட்டுமே பொதுவானது.", tg: "Correct! 5 mattum common." },
      },
      {
        id: "r-ex2-4",
        conceptTag: "Distributive",
        prompt: {
          en: "4. A × (B ∪ C) is always equal to:",
          ta: "4. A × (B ∪ C) எப்போதும் எதற்குச் சமம்?",
          tg: "4. A × (B ∪ C) eppodhume edhukku equal?",
        },
        options: ["(A × B) ∩ (A × C)","(A × B) ∪ (A × C)","A ∪ (B × C)","None of the above"],
        correct: 1,
        hint: { en: "Union stays Union when A × distributes inside!", ta: "∪ உள்ளே செல்லும்போது ∪ ஆகவே இருக்கும்!", tg: "∪ ulla pogumbodhu ∪-aave irukkum!" },
        explain: { en: "Nailed it! (A × B) ∪ (A × C).", ta: "சூப்பர்! (A × B) ∪ (A × C).", tg: "Kalakkitinga! (A × B) ∪ (A × C)." },
      },
    ],
  },
  "exercise-0": {
    title: { en: "Reflection: A × A, Negatives & Empty Set ∅", ta: "சுய மதிப்பீடு: A × A & வெற்றுக் கணம் ∅", tg: "Reflection: A × A & Empty Set ∅" },
    subtitle: { en: "3 quick 1-mark checks with fresh sets!", ta: "3 புதிய 1-மதிப்பெண் கேள்விகள்!", tg: "3 pudhu 1-mark questions!" },
    questions: [
      {
        id: "r-q0-1",
        conceptTag: "Empty Set ∅",
        prompt: { en: "1. If P = {10, 20, 30} and Q = ∅, what is Q × P?", ta: "1. P = {10, 20, 30}, Q = ∅ எனில் Q × P என்ன?", tg: "1. P = {10, 20, 30}, Q = ∅ na Q × P enna?" },
        options: ["∅","{10, 20, 30}","{(0, 10)}","∅ (Empty set)"],
        correct: 0,
        hint: { en: "Empty × anything = ∅!", ta: "∅ × எதுவும் = ∅!", tg: "∅ × edhuvum = ∅!" },
        explain: { en: "Yes! Q × P = ∅.", ta: "சரி! Q × P = ∅.", tg: "Super! Q × P = ∅." },
      },
      {
        id: "r-q0-2",
        conceptTag: "A × A",
        prompt: { en: "2. If A = {-1, 2}, how many pairs are in A × A?", ta: "2. A = {-1, 2} எனில் A × A-ல் எத்தனை ஜோடிகள்?", tg: "2. A = {-1, 2} na A × A-la ethana pairs?" },
        options: ["2","4","1","3"],
        correct: 1,
        hint: { en: "2 × 2 = 4.", ta: "2 × 2 = 4.", tg: "2 × 2 = 4." },
        explain: { en: "Correct! 4 pairs: {(-1,-1), (-1,2), (2,-1), (2,2)}.", ta: "சரி! 4 ஜோடிகள்.", tg: "Correct! 4 pairs." },
      },
      {
        id: "r-q0-3",
        conceptTag: "n(A × B)",
        prompt: { en: "3. If A has 3 items and B has 4 items, what is n(B × A)?", ta: "3. A-ல் 3, B-ல் 4 உறுப்புகள் எனில் n(B × A) என்ன?", tg: "3. A-la 3, B-la 4 items na n(B × A) enna?" },
        options: ["7","12","1","8"],
        correct: 1,
        hint: { en: "4 × 3 = 12.", ta: "4 × 3 = 12.", tg: "4 × 3 = 12." },
        explain: { en: "Spot on! 12 pairs.", ta: "சரி! 12 ஜோடிகள்.", tg: "Super! 12 pairs." },
      },
    ],
  },
  "exercise-1": {
    title: { en: "Reflection: Primes & Cartesian Product", ta: "சுய மதிப்பீடு: பகா எண்கள் & A × B", tg: "Reflection: Primes & A × B" },
    subtitle: { en: "3 fresh 1-mark checks!", ta: "3 புதிய 1-மதிப்பெண் கேள்விகள்!", tg: "3 pudhu 1-mark questions!" },
    questions: [
      {
        id: "r-q1-1",
        conceptTag: "Primes",
        prompt: { en: "1. What is {x | x is a prime number less than 6}?", ta: "1. 6-க்குக் குறைவான பகா எண்கள் எவை?", tg: "1. 6-ku kuraivaana prime numbers edhu?" },
        options: ["{1, 2, 3, 5}","{2, 3, 5}","{2, 4}","∅ (Empty set)"],
        correct: 1,
        hint: { en: "Remember: 1 is NOT prime!", ta: "1 பகா எண் அல்ல!", tg: "1 prime number illa!" },
        explain: { en: "Yes! {2, 3, 5}.", ta: "சரி! {2, 3, 5}.", tg: "Super! {2, 3, 5}." },
      },
      {
        id: "r-q1-2",
        conceptTag: "Count",
        prompt: { en: "2. If A = {10, 20} and B = {2, 3, 5}, what is n(A × B)?", ta: "2. A = {10, 20}, B = {2, 3, 5} எனில் n(A × B) என்ன?", tg: "2. A = {10, 20}, B = {2, 3, 5} na n(A × B) enna?" },
        options: ["5","6","3","4"],
        correct: 1,
        hint: { en: "2 × 3 = 6.", ta: "2 × 3 = 6.", tg: "2 × 3 = 6." },
        explain: { en: "Right! 6 pairs.", ta: "சரி! 6 ஜோடிகள்.", tg: "Super! 6 pairs." },
      },
      {
        id: "r-q1-3",
        conceptTag: "B × A",
        prompt: { en: "3. Which pair belongs to B × A when A = {10, 20} and B = {2, 3, 5}?", ta: "3. B × A-ல் வரும் ஜோடி எது?", tg: "3. B × A-la varra pair edhu?" },
        options: ["(10, 2)","(2, 10)","(2, 3)","∅ (Empty set)"],
        correct: 1,
        hint: { en: "In B × A, B comes FIRST and A comes SECOND.", ta: "B × A-ல் B முதலில் வரும்.", tg: "B × A-la B FIRST varum." },
        explain: { en: "Yes! (2, 10) has 2 from B and 10 from A.", ta: "சரி! (2, 10).", tg: "Correct! (2, 10)." },
      },
    ],
  },
  "exercise-2": {
    title: { en: "Reflection: Working Backwards from B × A", ta: "சுய மதிப்பீடு: B × A-லிருந்து A, B காணுதல்", tg: "Reflection: B × A-la irundhu A, B" },
    subtitle: { en: "3 fresh 1-mark checks!", ta: "3 புதிய 1-மதிப்பெண் கேள்விகள்!", tg: "3 pudhu 1-mark questions!" },
    questions: [
      {
        id: "r-q2-1",
        conceptTag: "B × A",
        prompt: { en: "1. If B × A = {(5, 1), (5, 2), (6, 1), (6, 2)}, what is B?", ta: "1. B × A = {(5, 1), (5, 2), (6, 1), (6, 2)} எனில் B என்ன?", tg: "1. B × A = {(5, 1), (5, 2), (6, 1), (6, 2)} na B enna?" },
        options: ["{1, 2}","{5, 6}","∅ (Empty set)","{0}"],
        correct: 1,
        hint: { en: "In B × A, B is the FIRST coordinate!", ta: "B × A-ல் முதல் எண் B!", tg: "B × A-la FIRST number B!" },
        explain: { en: "Yes! B = {5, 6}.", ta: "சரி! B = {5, 6}.", tg: "Super! B = {5, 6}." },
      },
      {
        id: "r-q2-2",
        conceptTag: "B × A",
        prompt: { en: "2. From the same B × A, what is A?", ta: "2. அதே B × A-லிருந்து A என்ன?", tg: "2. Adhe B × A-la irundhu A enna?" },
        options: ["{1, 2}","{5, 6}","∅ (Empty set)","{0}"],
        correct: 0,
        hint: { en: "A is the SECOND coordinate in B × A.", ta: "இரண்டாவது எண் A.", tg: "SECOND number A." },
        explain: { en: "Right! A = {1, 2}.", ta: "சரி! A = {1, 2}.", tg: "Super! A = {1, 2}." },
      },
    ],
  },
  "exercise-3": {
    title: { en: "Reflection: (B × B) ∩ (C × C)", ta: "சுய மதிப்பீடு: (B × B) ∩ (C × C)", tg: "Reflection: (B × B) ∩ (C × C)" },
    subtitle: { en: "3 fresh 1-mark checks!", ta: "3 புதிய 1-மதிப்பெண் கேள்விகள்!", tg: "3 pudhu 1-mark questions!" },
    questions: [
      {
        id: "r-q3-1",
        conceptTag: "∩",
        prompt: { en: "1. If B = {1, 2, 3} and C = {2, 3, 4}, what is B ∩ C?", ta: "1. B = {1, 2, 3}, C = {2, 3, 4} எனில் B ∩ C என்ன?", tg: "1. B = {1, 2, 3}, C = {2, 3, 4} na B ∩ C enna?" },
        options: ["{1, 4}","{2, 3}","{1, 2, 3, 4}","∅ (Empty set)"],
        correct: 1,
        hint: { en: "Common items in B and C.", ta: "பொதுவான எண்கள்.", tg: "Common items." },
        explain: { en: "Yes! {2, 3}.", ta: "சரி! {2, 3}.", tg: "Super! {2, 3}." },
      },
      {
        id: "r-q3-2",
        conceptTag: "Pairs Count",
        prompt: { en: "2. How many pairs are in (B × B) ∩ (C × C) when B ∩ C = {2, 3}?", ta: "2. (B × B) ∩ (C × C)-ல் எத்தனை ஜோடிகள்?", tg: "2. (B × B) ∩ (C × C)-la ethana pairs?" },
        options: ["2","4","9","3"],
        correct: 1,
        hint: { en: "It equals (B ∩ C) × (B ∩ C) → 2 × 2.", ta: "2 × 2 = 4.", tg: "2 × 2 = 4." },
        explain: { en: "Correct! 4 pairs.", ta: "சரி! 4 ஜோடிகள்.", tg: "Correct! 4 pairs." },
      },
    ],
  },
  "exercise-4": {
    title: { en: "Reflection: Intersections & Cartesian Products", ta: "சுய மதிப்பீடு: வெட்டு & பெருக்கல்", tg: "Reflection: Intersections & Products" },
    subtitle: { en: "3 fresh 1-mark checks!", ta: "3 புதிய 1-மதிப்பெண் கேள்விகள்!", tg: "3 pudhu 1-mark questions!" },
    questions: [
      {
        id: "r-q4-1",
        conceptTag: "Disjoint ∩",
        prompt: { en: "1. If P = {1, 2} and R = {8, 9} (no common items), what is P ∩ R?", ta: "1. P = {1, 2}, R = {8, 9} எனில் P ∩ R என்ன?", tg: "1. P = {1, 2}, R = {8, 9} na P ∩ R enna?" },
        options: ["{1, 2, 8, 9}","∅","∅ (Empty set)","{0}"],
        correct: 1,
        hint: { en: "Nothing is common!", ta: "பொதுவான எண் எதுவுமில்லை!", tg: "Edhuvume common illa!" },
        explain: { en: "Yes! P ∩ R = ∅.", ta: "சரி! ∅.", tg: "Super! ∅." },
      },
      {
        id: "r-q4-2",
        conceptTag: "Product",
        prompt: { en: "2. If A ∩ C = {7} and B ∩ D = {8, 9}, what is (A ∩ C) × (B ∩ D)?", ta: "2. A ∩ C = {7}, B ∩ D = {8, 9} எனில் (A ∩ C) × (B ∩ D) என்ன?", tg: "2. A ∩ C = {7}, B ∩ D = {8, 9} na (A ∩ C) × (B ∩ D) enna?" },
        options: ["{(7, 8), (7, 9)}","{(8, 7), (9, 7)}","∅ (Empty set)","{(0, 0)}"],
        correct: 0,
        hint: { en: "7 comes first!", ta: "7 முதலில் வரும்!", tg: "7 FIRST varum!" },
        explain: { en: "Correct! {(7, 8), (7, 9)}.", ta: "சரி! {(7, 8), (7, 9)}.", tg: "Correct! {(7, 8), (7, 9)}." },
      },
    ],
  },
  "exercise-5": {
    title: { en: "Reflection: Inequalities, Union & Intersection", ta: "சுய மதிப்பீடு: <, ≤, ∪ மற்றும் ∩", tg: "Reflection: <, ≤, ∪ & ∩" },
    subtitle: { en: "3 fresh 1-mark checks!", ta: "3 புதிய 1-மதிப்பெண் கேள்விகள்!", tg: "3 pudhu 1-mark questions!" },
    questions: [
      {
        id: "r-q5-1",
        conceptTag: "< vs ≤",
        prompt: { en: "1. List {x ∈ ℕ | 2 ≤ x < 5}:", ta: "1. {x ∈ ℕ | 2 ≤ x < 5} என்பது எது?", tg: "1. {x ∈ ℕ | 2 ≤ x < 5} na enna?" },
        options: ["{2, 3, 4}","{3, 4, 5}","{2, 3, 4, 5}","∅ (Empty set)"],
        correct: 0,
        hint: { en: "2 is included (≤), 5 is excluded (<).", ta: "2 உண்டு, 5 இல்லை.", tg: "2 undu, 5 illa." },
        explain: { en: "Yes! {2, 3, 4}.", ta: "சரி! {2, 3, 4}.", tg: "Super! {2, 3, 4}." },
      },
      {
        id: "r-q5-2",
        conceptTag: "Union ∪",
        prompt: { en: "2. If A = {0, 1} and B = {2, 3}, what is A ∪ B?", ta: "2. A = {0, 1}, B = {2, 3} எனில் A ∪ B என்ன?", tg: "2. A = {0, 1}, B = {2, 3} na A ∪ B enna?" },
        options: ["∅","{0, 1, 2, 3}","∅ (Empty set)","{0}"],
        correct: 1,
        hint: { en: "Union puts ALL items together!", ta: "∪ அனைத்தையும் சேர்க்கும்!", tg: "∪ ellathaiyum serkkum!" },
        explain: { en: "Spot on! {0, 1, 2, 3}.", ta: "சரி! {0, 1, 2, 3}.", tg: "Super! {0, 1, 2, 3}." },
      },
      {
        id: "r-q5-3",
        conceptTag: "Intersection ∩",
        prompt: { en: "3. With A = {0, 1} and B = {2, 3}, what is A ∩ B?", ta: "3. A = {0, 1}, B = {2, 3} எனில் A ∩ B என்ன?", tg: "3. A = {0, 1}, B = {2, 3} na A ∩ B enna?" },
        options: ["∅","{0, 1, 2, 3}","∅ (Empty set)","{0}"],
        correct: 0,
        hint: { en: "No common items → empty set!", ta: "பொதுவான எண் இல்லாததால் ∅!", tg: "Common illana ∅!" },
        explain: { en: "Great! A ∩ B = ∅.", ta: "அருமை! ∅.", tg: "Super! ∅." },
      },
    ],
  },
  "exercise-6": {
    title: { en: "Reflection: Even Prime & Set Difference", ta: "சுய மதிப்பீடு: இரட்டைப் பகா எண் & கழித்தல்", tg: "Reflection: Even Prime & Difference" },
    subtitle: { en: "3 fresh 1-mark checks!", ta: "3 புதிய 1-மதிப்பெண் கேள்விகள்!", tg: "3 pudhu 1-mark questions!" },
    questions: [
      {
        id: "r-q6-1",
        conceptTag: "Even Prime",
        prompt: { en: "1. Which is the ONLY even prime number?", ta: "1. ஒரே இரட்டைப் பகா எண் எது?", tg: "1. OREY even prime number edhu?" },
        options: ["0","2","4","1"],
        correct: 1,
        hint: { en: "Every even number > 2 is divisible by 2.", ta: "2-க்கு மேல் உள்ள இரட்டை எண்கள் 2-ஆல் வகுபடும்.", tg: "2 dhaan even prime!" },
        explain: { en: "Yes! 2 is the only even prime.", ta: "சரி! 2.", tg: "Super! 2." },
      },
      {
        id: "r-q6-2",
        conceptTag: "Set Difference",
        prompt: { en: "2. If P = {1, 2, 3, 4} and Q = {2, 4}, what is P - Q?", ta: "2. P = {1, 2, 3, 4}, Q = {2, 4} எனில் P - Q என்ன?", tg: "2. P = {1, 2, 3, 4}, Q = {2, 4} na P - Q enna?" },
        options: ["{2, 4}","{1, 3}","∅ (Empty set)","{0}"],
        correct: 1,
        hint: { en: "Remove Q's items (2, 4) from P.", ta: "P-லிருந்து 2, 4-ஐ நீக்கவும்.", tg: "P-la irundhu 2, 4 remove pannunga." },
        explain: { en: "Correct! {1, 3}.", ta: "சரி! {1, 3}.", tg: "Correct! {1, 3}." },
      },
      {
        id: "r-q6-3",
        conceptTag: "Distributive -",
        prompt: { en: "3. A × (B - C) is always equal to:", ta: "3. A × (B - C) எதற்குச் சமம்?", tg: "3. A × (B - C) edhukku equal?" },
        options: ["(A × B) - (A × C)","(A × B) ∪ (A × C)","None of the above","All of the above"],
        correct: 0,
        hint: { en: "Minus stays minus when A × distributes!", ta: "- அப்படியே - ஆக இருக்கும்!", tg: "- apdiye - aave irukkum!" },
        explain: { en: "Nailed it! (A × B) - (A × C).", ta: "சூப்பர்! (A × B) - (A × C).", tg: "Kalakkitinga! (A × B) - (A × C)." },
      },
    ],
  },
  "example-3": {
    title: { en: "Reflection: Checking Relations (R ⊆ A × B)", ta: "சுய மதிப்பீடு: உறவு சரிபார்த்தல்", tg: "Reflection: Relations Check" },
    subtitle: { en: "3 fresh 1-mark checks with new sets!", ta: "3 புதிய 1-மதிப்பெண் கேள்விகள்!", tg: "3 pudhu 1-mark questions!" },
    questions: [
      {
        id: "r-ex3-1",
        conceptTag: "Relation Rule",
        prompt: { en: "1. If X = {1, 2} and Y = {8, 9}, is {(1, 8), (2, 9)} a relation from X to Y?", ta: "1. X = {1, 2}, Y = {8, 9} எனில் {(1, 8), (2, 9)} உறவா?", tg: "1. X = {1, 2}, Y = {8, 9} na {(1, 8), (2, 9)} relation-aa?" },
        options: ["Yes (R ⊆ X × Y)","No","Always true for all sets/values","False, order or condition fails"],
        correct: 0,
        hint: { en: "1, 2 ∈ X and 8, 9 ∈ Y.", ta: "அனைத்து எண்களும் கணங்களில் உள்ளன.", tg: "Ella numbers-um sets-la irukku." },
        explain: { en: "Yes! Every pair belongs to X × Y.", ta: "சரி! உறவு ஆகும்.", tg: "Super! Relation dhaan." },
      },
      {
        id: "r-ex3-2",
        conceptTag: "∉ Check",
        prompt: { en: "2. Using X = {1, 2} and Y = {8, 9}, why is {(1, 8), (3, 9)} NOT a relation from X to Y?", ta: "2. {(1, 8), (3, 9)} ஏன் உறவு அல்ல?", tg: "2. {(1, 8), (3, 9)} yen relation illa?" },
        options: ["Because 3 ∉ X","Because 8 ∉ Y","None of the above","All of the above"],
        correct: 0,
        hint: { en: "Check if 3 is in X = {1, 2}.", ta: "3 என்பது X-ல் உள்ளதா?", tg: "3 X-la irukkaa?" },
        explain: { en: "Correct! 3 ∉ X.", ta: "சரி! 3 ∉ X.", tg: "Correct! 3 ∉ X." },
      },
    ],
  },
  "example-4": {
    title: { en: "Reflection: Domain, Range & Set-Builder", ta: "சுய மதிப்பீடு: மதிப்பகம், வீச்சகம் & விதி", tg: "Reflection: Domain, Range & Rule" },
    subtitle: { en: "3 fresh 1-mark checks!", ta: "3 புதிய 1-மதிப்பெண் கேள்விகள்!", tg: "3 pudhu 1-mark questions!" },
    questions: [
      {
        id: "r-ex4-1",
        conceptTag: "Domain",
        prompt: { en: "1. If R = {(2, 5), (4, 7), (6, 9)}, what is the Domain?", ta: "1. R = {(2, 5), (4, 7), (6, 9)}-ன் மதிப்பகம் என்ன?", tg: "1. R = {(2, 5), (4, 7), (6, 9)}-oda Domain enna?" },
        options: ["{5, 7, 9}","{2, 4, 6}","∅ (Empty set)","{0}"],
        correct: 1,
        hint: { en: "Domain = FIRST numbers.", ta: "முதல் எண்கள்.", tg: "FIRST numbers." },
        explain: { en: "Yes! {2, 4, 6}.", ta: "சரி! {2, 4, 6}.", tg: "Super! {2, 4, 6}." },
      },
      {
        id: "r-ex4-2",
        conceptTag: "Range",
        prompt: { en: "2. From the same R = {(2, 5), (4, 7), (6, 9)}, what is the Range?", ta: "2. அதே R-ன் வீச்சகம் என்ன?", tg: "2. Adhe R-oda Range enna?" },
        options: ["{5, 7, 9}","{2, 4, 6}","∅ (Empty set)","{0}"],
        correct: 0,
        hint: { en: "Range = SECOND numbers.", ta: "இரண்டாவது எண்கள்.", tg: "SECOND numbers." },
        explain: { en: "Right! {5, 7, 9}.", ta: "சரி! {5, 7, 9}.", tg: "Super! {5, 7, 9}." },
      },
      {
        id: "r-ex4-3",
        conceptTag: "Set-Builder",
        prompt: { en: "3. Which rule connects (2, 5), (4, 7), (6, 9)?", ta: "3. (2, 5), (4, 7), (6, 9) ஆகியவற்றை இணைக்கும் விதி எது?", tg: "3. (2, 5), (4, 7), (6, 9)-oda rule enna?" },
        options: ["y = x + 3","y = x - 3","0","x"],
        correct: 0,
        hint: { en: "2 + 3 = 5, 4 + 3 = 7.", ta: "2 + 3 = 5.", tg: "2 + 3 = 5." },
        explain: { en: "Nailed it! y = x + 3.", ta: "சூப்பர்! y = x + 3.", tg: "Kalakkitinga! y = x + 3." },
      },
    ],
  },
  "exercise-7": {
    title: { en: "Reflection: Spotting Valid Relations", ta: "சுய மதிப்பீடு: சரியான உறவு கண்டறிதல்", tg: "Reflection: Valid Relations" },
    subtitle: { en: "2 fresh 1-mark checks!", ta: "2 புதிய 1-மதிப்பெண் கேள்விகள்!", tg: "2 pudhu 1-mark questions!" },
    questions: [
      {
        id: "r-q7-1",
        conceptTag: "Subset Check",
        prompt: { en: "1. Let P = {-2, 0, 2} and Q = {5, 6}. Which is a relation from P to Q?", ta: "1. P = {-2, 0, 2}, Q = {5, 6} எனில் எது உறவு?", tg: "1. P = {-2, 0, 2}, Q = {5, 6} na edhu relation?" },
        options: ["{(-2, 5), (0, 6)}","{(5, -2), (0, 6)}","{(5, -2), (6, 0)}","∅ (Empty set)"],
        correct: 0,
        hint: { en: "First number must be in P, second in Q!", ta: "முதல் எண் P-லும், இரண்டாவது Q-லும் இருக்க வேண்டும்.", tg: "First P-la, second Q-la irukkanum." },
        explain: { en: "Yes! {(-2, 5), (0, 6)} ⊆ P × Q.", ta: "சரி! {(-2, 5), (0, 6)}.", tg: "Super! {(-2, 5), (0, 6)}." },
      },
    ],
  },
  "exercise-8": {
    title: { en: "Reflection: Square Relation & Limits", ta: "சுய மதிப்பீடு: வர்க்க உறவு", tg: "Reflection: Square Relation" },
    subtitle: { en: "2 fresh 1-mark checks!", ta: "2 புதிய 1-மதிப்பெண் கேள்விகள்!", tg: "2 pudhu 1-mark questions!" },
    questions: [
      {
        id: "r-q8-1",
        conceptTag: "Square Limit",
        prompt: { en: "1. If A = {1, 2, ..., 20} and R pairs (x, x²), what is the largest x in Domain?", ta: "1. A = {1..20} எனில் (x, x²) உறவில் மிகப்பெரிய x எது?", tg: "1. A = {1..20} na (x, x²) relation-la largest x enna?" },
        options: ["4 (since 4² = 16 ≤ 20)","5 (since 5² = 25)","None of the above","All of the above"],
        correct: 0,
        hint: { en: "25 is bigger than 20!", ta: "25 > 20!", tg: "25 > 20!" },
        explain: { en: "Yes! Stop at 4 (4² = 16 ≤ 20).", ta: "சரி! 4.", tg: "Super! 4." },
      },
    ],
  },
  "exercise-9": {
    title: { en: "Reflection: y = x + 3 Domain & Range", ta: "சுய மதிப்பீடு: y = x + 3 மதிப்பகம் & வீச்சகம்", tg: "Reflection: y = x + 3" },
    subtitle: { en: "2 fresh 1-mark checks!", ta: "2 புதிய 1-மதிப்பெண் கேள்விகள்!", tg: "2 pudhu 1-mark questions!" },
    questions: [
      {
        id: "r-q9-1",
        conceptTag: "Rule y = x + 5",
        prompt: { en: "1. If R = {(x, y) | y = x + 5, x ∈ {1, 2}}, what is the Range?", ta: "1. y = x + 5, x ∈ {1, 2} எனில் வீச்சகம் என்ன?", tg: "1. y = x + 5, x ∈ {1, 2} na Range enna?" },
        options: ["{1, 2}","{6, 7}","∅ (Empty set)","{0}"],
        correct: 1,
        hint: { en: "1 + 5 = 6 and 2 + 5 = 7.", ta: "1 + 5 = 6, 2 + 5 = 7.", tg: "1 + 5 = 6, 2 + 5 = 7." },
        explain: { en: "Correct! Range = {6, 7}.", ta: "சரி! {6, 7}.", tg: "Super! {6, 7}." },
      },
    ],
  },
  "exercise-10": {
    title: { en: "Reflection: Roster Form from Rules", ta: "சுய மதிப்பீடு: விதியிலிருந்து பட்டியல் முறை", tg: "Reflection: Rules to Roster" },
    subtitle: { en: "2 fresh 1-mark checks!", ta: "2 புதிய 1-மதிப்பெண் கேள்விகள்!", tg: "2 pudhu 1-mark questions!" },
    questions: [
      {
        id: "r-q10-1",
        conceptTag: "x = 2y",
        prompt: { en: "1. For {(x, y) | x = 2y, x ∈ {4, 6}, y ∈ {2, 3, 4}}, which pairs are in R?", ta: "1. x = 2y, x ∈ {4, 6}, y ∈ {2, 3, 4} எனில் R எது?", tg: "1. x = 2y, x ∈ {4, 6}, y ∈ {2, 3, 4} na R enna?" },
        options: ["{(4, 2), (6, 3)}","{(2, 4), (3, 6)}","∅ (Empty set)","{(0, 0)}"],
        correct: 0,
        hint: { en: "x = 2 × y, so x is double y!", ta: "x என்பது y-ன் இருமடங்கு!", tg: "x = 2 × y (double)!" },
        explain: { en: "Yes! (4, 2) and (6, 3).", ta: "சரி! {(4, 2), (6, 3)}.", tg: "Super! {(4, 2), (6, 3)}." },
      },
    ],
  },
  "exercise-11": {
    title: { en: "Reflection: Real-Life Relation Pairs", ta: "சுய மதிப்பீடு: வாழ்வியல் உறவு ஜோடிகள்", tg: "Reflection: Real-Life Pairs" },
    subtitle: { en: "2 fresh 1-mark checks!", ta: "2 புதிய 1-மதிப்பெண் கேள்விகள்!", tg: "2 pudhu 1-mark questions!" },
    questions: [
      {
        id: "r-q11-1",
        conceptTag: "Pair Order",
        prompt: { en: "1. If xRy means 'x is the roll number of student y', which pair is correct?", ta: "1. xRy என்றால் 'x என்பது மாணவர் y-ன் வரிசை எண்'. சரியான ஜோடி எது?", tg: "1. xRy na 'x is roll number of y'. Correct pair edhu?" },
        options: ["(101, Ravi)","(Ravi, 101)","∅ (Empty set)","{(0, 0)}"],
        correct: 0,
        hint: { en: "x = roll number comes FIRST!", ta: "x = வரிசை எண் முதலில் வரும்!", tg: "x = roll number FIRST varum!" },
        explain: { en: "Spot on! (101, Ravi).", ta: "சரி! (101, Ravi).", tg: "Super! (101, Ravi)." },
      },
    ],
  },
};

export function Chapter1Reflection({
  problemKey,
  lang = "en",
  isTa = false,
  onDone,
}) {
  const isTg = lang === "tg";
  const pick = (obj) => {
    if (!obj) return "";
    if (isTa) return obj.ta || obj.en;
    if (isTg) return obj.tg || obj.en;
    return obj.en;
  };

  const data = CHAPTER1_REFLECTIONS[problemKey];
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
    <div className="rounded-3xl border-2 border-[#E5DEC9] bg-white p-6 sm:p-8 shadow-sm space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-[#C85A27]">
          <Trophy className="h-5 w-5" />
          <span className="text-xs font-extrabold uppercase tracking-wider">
            {isTa
              ? "படி 4: சுய மதிப்பீடு (Reflection)"
              : isTg
              ? "Step 4: Reflection — Check Pannunga"
              : "Step 4: Reflection Check"}
          </span>
        </div>
        <span className="rounded-full bg-[#FFD66B] px-3 py-1 text-xs font-black text-[#141D3D]">
          {solvedIds.length} / {totalQ} {isTa ? "சரி" : "Checked"}
        </span>
      </div>

      <div>
        <h3 className="font-display text-xl font-bold text-[#141D3D]">
          {pick(data.title)}
        </h3>
        <p className="mt-1 text-sm font-semibold text-slate-700">
          {pick(data.subtitle)}
        </p>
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
                <div className="space-y-1">
                  <span className="inline-block rounded-full bg-[#FFE596] px-2.5 py-0.5 text-[10px] font-black text-[#141D3D]">
                    {q.conceptTag}
                  </span>
                  <p className="text-sm sm:text-base font-black text-[#141D3D]">
                    {pick(q.prompt)}
                  </p>
                </div>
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
                    {pick(q.explain)} {q.hint ? `(${pick(q.hint)})` : ""}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {allSolved && (
        <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-400 p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Sparkles className="h-5 w-5 text-emerald-600 shrink-0" />
            <p className="text-sm font-black text-emerald-900">
              {isTa
                ? "சூப்பர்! இந்தப் பாடத்தின் அனைத்துக் கருத்துகளையும் தெளிவாகப் புரிந்துகொண்டீர்கள்!"
                : isTg
                ? "Kalakkitinga! Indha sum-oda ella concepts-um 100% clear-aa purinjiduchu!"
                : "Awesome! You checked and mastered every concept in this problem!"}
            </p>
          </div>
          {onDone && (
            <button
              type="button"
              onClick={onDone}
              className="rounded-xl bg-emerald-600 hover:bg-emerald-700 px-4 py-2 text-xs font-extrabold text-white"
            >
              {isTa ? "நிறைவு செய் ✓" : isTg ? "Done ✓" : "Complete ✓"}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
