import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  HelpCircle,
  Lightbulb,
  Sparkles,
} from "lucide-react";

export const CHAPTER1_PREREQUISITES = {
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
      en: "Read these 3 super simple ideas and examples first. Once you finish the 4 easy questions on the next page, Example 1.1 will feel super easy!",
      ta: "முதலில் இந்த 3 எளிய கருத்துகளையும் எடுத்துக்காட்டுகளையும் படியுங்கள். அடுத்த பக்கத்தில் உள்ள 4 எளிய கேள்விகளை முடித்தால், எடுத்துக்காட்டு 1.1 மிக எளிதாக இருக்கும்!",
      tg: "Modhalla indha 3 simple ideas & examples-a padichidunga. Next page-la irukura 4 easy questions-a solve panna, Example 1.1 romba easy-aa irukkum!",
    },
    sections: [
      {
        heading: {
          en: "1. What is n(A)? (Counting items in a set)",
          ta: "1. n(A) என்றால் என்ன? (கணத்தில் உள்ள உறுப்புகளின் எண்ணிக்கை)",
          tg: "1. n(A) na Enna? (Set-la எத்தனை items irukku)",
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
          en: "2. What is A × B? (Cartesian Product = Making All Pairs)",
          ta: "2. A × B என்றால் என்ன? (கார்டீசியன் பெருக்கல் = அனைத்து ஜோடிகள்)",
          tg: "2. A × B na Enna? (Ella Pairs-um Serthu Ezhudhuradhu)",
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
          en: "3. What is n(A × B)? (Total Number of Pairs)",
          ta: "3. n(A × B) என்றால் என்ன? (மொத்த ஜோடிகளின் எண்ணிக்கை)",
          tg: "3. n(A × B) na Enna? (Motham Ethana Pairs Varum?)",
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
        options: [
          "Yes, both have 1 and 2",
          "No, order matters in ordered pairs",
        ],
        correct: 1,
        hint: {
          en: "In (x, y), the first position and second position have different meanings!",
          ta: "(x, y)-ல் முதல் இடமும் இரண்டாவது இடமும் வெவ்வேறானவை!",
          tg: "(x, y)-la first position-um second position-um vera vera!",
        },
        explain: {
          en: "Exactly! Order matters, so (1, 2) ≠ (2, 1). That's why A × B ≠ B × A in Example 1.1!",
          ta: "சரியாகச் சொன்னீர்கள்! வரிசை முக்கியம், எனவே (1, 2) ≠ (2, 1). அதனால்தான் A × B ≠ B × A!",
          tg: "Correct-aa sonninga! Order mukkiyam, so (1, 2) ≠ (2, 1). Adhanaala dhaan Example 1.1-la A × B ≠ B × A!",
        },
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
  const [page, setPage] = useState(1); // 1 = Read Content & Examples, 2 = Easy Questions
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
                ? "பக்கம் 1 / 2: படித்துப் புரிந்துகொள்ளுங்கள்"
                : isTg
                ? "Page 1 / 2: Read & Understand"
                : "Page 1 / 2: Read & Understand"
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
            {isTa ? "1. பாடம்" : isTg ? "1. Padichukonga" : "1. Read Basics"}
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

          <div className="space-y-4">
            {data.sections.map((sec, idx) => (
              <div
                key={idx}
                className="rounded-2xl border-2 border-[#E5DEC9] bg-[#FFFDF5] p-5 space-y-3"
              >
                <h4 className="text-base font-black text-[#141D3D]">
                  {pick(sec.heading)}
                </h4>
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
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={onCompletePrerequisites}
              className="text-xs font-extrabold text-slate-500 hover:text-[#141D3D] underline"
            >
              {isTa
                ? "எனக்கு இது ஏற்கனவே தெரியும் — எடுத்துக்காட்டு 1.1-க்குச் செல்"
                : isTg
                ? "Idhu enakku munnadiye theriyum — Example 1.1-ku poganum"
                : "I already know this — Skip to Example 1.1"}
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
                    <p className="text-xs font-bold text-rose-700">
                      {isTa ? "குறிப்பு: " : isTg ? "Hint: " : "Hint: "}
                      {pick(q.hint)}
                    </p>
                  )}

                  {isSolved && (
                    <p className="text-xs font-bold text-emerald-800">
                      {pick(q.explain)}
                    </p>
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
                  ? "முந்தைய பக்கம்: பாடம்"
                  : isTg
                  ? "Back: Basics Padikkalam"
                  : "Back to Reading"}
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
                  ? "தொடரவும்: எடுத்துக்காட்டு 1.1 (படி 1)"
                  : isTg
                  ? "Example 1.1-ku Pogalam (Step 1)"
                  : "Go to Example 1.1 (Step 1)"}
              </span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
