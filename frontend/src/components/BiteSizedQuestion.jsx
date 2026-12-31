import { useState } from "react";
import { CheckCircle2, Sparkles } from "lucide-react";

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
      options: [
        "Yes, both have 6 pairs",
        "No, because (1, 2) ≠ (2, 1)",
      ],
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

  // Shuffle-free deterministic reversed right list for 2-item match so it's not side-by-side
  const rightItems =
    task.type === "match" ? [...task.pairs].reverse().map((p) => p.right) : [];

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
            <p className="text-xs font-bold text-rose-700">{pick(task.hint)}</p>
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
          <div className="flex items-start gap-2 text-xs sm:text-sm font-bold text-emerald-900">
            <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
            <span>{pick(task.explain)}</span>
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
