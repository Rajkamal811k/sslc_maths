import { useState } from "react";
import { ArrowRight, CheckCircle2, Lock, Sparkles, Trophy, XCircle } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { shuffleOptions } from "../pages/MasteryQuiz";

export function SumWarmUpQueue({ warmup, sumTitle, onUnlock }) {
  const { lang } = useLanguage();
  const isTa = lang === "ta";
  const [queue, setQueue] = useState(() => {
    const items = [];
    if (warmup?.mcq) {
      items.push({
        id: "mcq",
        type: "mcq",
        data: warmup.mcq,
        isRepeat: false,
        shuffled: shuffleOptions(warmup.mcq.options),
      });
    }
    if (warmup?.match) {
      items.push({ id: "match", type: "match", data: warmup.match, isRepeat: false });
    }
    if (warmup?.nat) {
      items.push({ id: "nat", type: "nat", data: warmup.nat, isRepeat: false });
    }
    return items;
  });

  const totalUnique = 3;
  const [mastered, setMastered] = useState([]);
  const [attempted, setAttempted] = useState([]);
  const [firstTryCorrect, setFirstTryCorrect] = useState([]);
  const [totalAttempts, setTotalAttempts] = useState(0);
  const [missCounts, setMissCounts] = useState({});

  // Per-question input states
  const [mcqChoice, setMcqChoice] = useState(null);
  const [mcqWrongIndices, setMcqWrongIndices] = useState([]);
  const [mcqShakeIdx, setMcqShakeIdx] = useState(null);
  const [matchLeft, setMatchLeft] = useState(null);
  const [matchedPairs, setMatchedPairs] = useState({});
  const [natInput, setNatInput] = useState("");
  const [feedback, setFeedback] = useState(null);
  const [finished, setFinished] = useState(false);

  const current = queue[0];
  const progressPct = Math.round((mastered.length / totalUnique) * 100);

  const recordOutcome = (id, isCorrect, hintText, correctAnswerText) => {
    if (!attempted.includes(id)) {
      setAttempted((prev) => [...prev, id]);
      if (isCorrect) {
        setFirstTryCorrect((prev) => [...prev, id]);
      }
    }
    setTotalAttempts((n) => n + 1);
    if (isCorrect) {
      setMastered((prev) => (prev.includes(id) ? prev : [...prev, id]));
    } else {
      setMissCounts((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
    }
    setFeedback({ isCorrect, hintText, correctAnswerText });
  };

  const handleTapMcq = (idx) => {
    if (feedback?.isCorrect || mcqWrongIndices.includes(idx)) return;
    setMcqChoice(idx);
    const chosen = current.shuffled[idx];
    const isCorrect = chosen.originalIndex === current.data.correct;
    recordOutcome(
      current.id,
      isCorrect,
      current.data.hint,
      current.data.options[current.data.correct]
    );
    if (!isCorrect) {
      setMcqWrongIndices((prev) => (prev.includes(idx) ? prev : [...prev, idx]));
      setMcqShakeIdx(idx);
      setTimeout(() => setMcqShakeIdx(null), 450);
    }
  };

  const handleCheckMatch = () => {
    if (feedback) return;
    const pairs = current.data.pairs || [];
    const allCorrect =
      Object.keys(matchedPairs).length === pairs.length &&
      pairs.every((p) => matchedPairs[p.left] === p.right);
    recordOutcome(
      current.id,
      allCorrect,
      "Match each item on the left to its exact meaning on the right.",
      pairs.map((p) => `${p.left} → ${p.right}`).join(", ")
    );
  };

  const handleCheckNat = () => {
    if (!natInput.trim() || feedback) return;
    const isCorrect = natInput.trim() === String(current.data.answer).trim();
    recordOutcome(current.id, isCorrect, current.data.hint, String(current.data.answer));
  };

  const handleNext = () => {
    if (!current || !feedback) return;
    const rest = queue.slice(1);
    if (feedback.isCorrect) {
      if (rest.length === 0) {
        setQueue([]);
        setFinished(true);
      } else {
        setQueue(rest);
      }
    } else {
      // Re-insert 2 questions later (or at the end if fewer remain); shuffle MCQ options
      const insertAt = Math.min(rest.length, 2);
      const repeatedItem = {
        ...current,
        isRepeat: true,
        shuffled: current.type === "mcq" ? shuffleOptions(current.data.options) : undefined,
      };
      setQueue([...rest.slice(0, insertAt), repeatedItem, ...rest.slice(insertAt)]);
    }

    setMcqChoice(null);
    setMcqWrongIndices([]);
    setMcqShakeIdx(null);
    setMatchLeft(null);
    setMatchedPairs({});
    setNatInput("");
    setFeedback(null);
  };

  const firstTryAcc = Math.round((firstTryCorrect.length / totalUnique) * 100);

  if (finished) {
    return (
      <div className="rounded-2xl border-2 border-[#F5C64F] bg-[#FFFDF5] p-6 text-center space-y-4">
        <Trophy className="mx-auto h-10 w-10 text-[#C85A27]" />
        <h3 className="font-display text-xl font-bold text-[#141D3D]">
          {isTa ? `அடிப்படை பயிற்சி முடிந்தது: ${sumTitle}!` : `Warm-Up Mastered for ${sumTitle}!`}
        </h3>
        <div className="flex flex-wrap justify-center gap-4 text-xs font-extrabold">
          <span className="rounded-full bg-[#FFD66B] px-4 py-1.5 text-[#141D3D]">
            {isTa ? `முதல் முயற்சி துல்லியம்: ${firstTryAcc}%` : `First-Try Accuracy: ${firstTryAcc}%`}
          </span>
          <span className="rounded-full bg-[#141D3D] px-4 py-1.5 text-white">
            {isTa ? `மொத்த முயற்சிகள்: ${totalAttempts}` : `Total Attempts: ${totalAttempts}`}
          </span>
        </div>
        <button
          type="button"
          onClick={onUnlock}
          className="inline-flex items-center gap-2 rounded-lg bg-[#C85A27] hover:bg-[#b24d1f] px-6 py-3 text-sm font-extrabold text-white shadow transition"
        >
          <span>{isTa ? "முக்கிய கணக்கிற்குச் செல்" : "Unlock Main Sum"}</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border-2 border-[#F5C64F] bg-[#FFFDF5] p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-extrabold text-[#141D3D]">
          <Lock className="h-4 w-4 text-[#C85A27]" />
          <span>{isTa ? `அடிப்படை பயிற்சி: ${sumTitle}` : `Mandatory Warm-Up: ${sumTitle}`}</span>
        </div>
        <span className="text-xs font-extrabold text-[#C85A27]">
          {isTa ? "தேர்ச்சி" : "Mastered"}: {mastered.length} / {totalUnique}
        </span>
      </div>

      <div className="h-2.5 w-full rounded-full bg-white border border-[#E5DEC9] overflow-hidden">
        <div
          className="h-full rounded-full bg-[#C85A27] transition-all"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {current && (
        <div className="rounded-2xl bg-white border border-[#E5DEC9] p-5 space-y-4">
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-[#FFD66B] px-3 py-0.5 text-[11px] font-black uppercase text-[#141D3D]">
              {current.type === "mcq"
                ? isTa
                  ? "சரியான விடையைத் தேர்ந்தெடு (MCQ)"
                  : "MCQ"
                : current.type === "match"
                ? isTa
                  ? "பொருத்துக"
                  : "Match the Following"
                : isTa
                ? "எண் விடை (NAT)"
                : "Numerical Answer (NAT)"}
            </span>
            {current.isRepeat && (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 border border-amber-300 px-3 py-0.5 text-[11px] font-extrabold text-amber-900">
                <Sparkles className="h-3 w-3 text-[#C85A27]" />
                {isTa
                  ? `மீண்டும் பயிற்சி (${missCounts[current.id] || 1}× தவறியது)`
                  : `Review Again (Missed ${missCounts[current.id] || 1}×)`}
              </span>
            )}
          </div>

          {/* MCQ */}
          {current.type === "mcq" && (
            <div className="space-y-3">
              <p className="font-extrabold text-[#141D3D]">
                {isTa ? current.data.question_ta || current.data.question : current.data.question}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {current.shuffled.map((opt, idx) => {
                  const isWrong = mcqWrongIndices.includes(idx);
                  const isCorrectOpt =
                    feedback?.isCorrect && opt.originalIndex === current.data.correct;
                  const optLabel =
                    isTa && current.data.options_ta?.[opt.originalIndex]
                      ? current.data.options_ta[opt.originalIndex]
                      : opt.text;
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={Boolean(feedback?.isCorrect) || isWrong}
                      onClick={() => handleTapMcq(idx)}
                      className={`rounded-xl border-2 p-3 text-left text-sm font-bold transition ${
                        isCorrectOpt
                          ? "bg-emerald-50 border-emerald-500 text-emerald-900"
                          : isWrong
                          ? "bg-rose-50 border-rose-500 text-rose-900 opacity-80"
                          : "bg-white border-[#E5DEC9] hover:bg-[#FFFDF5]"
                      } ${mcqShakeIdx === idx ? "animate-shake" : ""}`}
                    >
                      {optLabel}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Match the Following */}
          {current.type === "match" && (
            <div className="space-y-3">
              <p className="text-xs font-bold text-slate-600">
                {isTa
                  ? "இடதுபுறம் உள்ளதைத் தட்டி, வலதுபுறத்தில் பொருத்தமானதைத் தட்டவும்:"
                  : "Tap a left item, then tap its matching right item:"}
              </p>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  {current.data.pairs.map((p) => (
                    <button
                      key={p.left}
                      type="button"
                      disabled={Boolean(feedback)}
                      onClick={() => setMatchLeft(p.left)}
                      className={`w-full rounded-xl border-2 p-2.5 text-xs font-bold text-left ${
                        matchedPairs[p.left]
                          ? "bg-[#FFE596]/60 border-[#C85A27]"
                          : matchLeft === p.left
                          ? "bg-[#141D3D] text-white border-[#141D3D]"
                          : "bg-white border-[#E5DEC9]"
                      }`}
                    >
                      {p.left}
                    </button>
                  ))}
                </div>
                <div className="space-y-2">
                  {[...current.data.pairs].reverse().map((p) => {
                    const isUsed = Object.values(matchedPairs).includes(p.right);
                    return (
                      <button
                        key={p.right}
                        type="button"
                        disabled={Boolean(feedback)}
                        onClick={() => {
                          if (!matchLeft) return;
                          setMatchedPairs((prev) => ({ ...prev, [matchLeft]: p.right }));
                          setMatchLeft(null);
                        }}
                        className={`w-full rounded-xl border-2 p-2.5 text-xs font-bold text-left ${
                          isUsed
                            ? "bg-[#FFE596]/60 border-[#C85A27]"
                            : "bg-white border-[#E5DEC9] hover:bg-[#FFFDF5]"
                        }`}
                      >
                        {p.right}
                      </button>
                    );
                  })}
                </div>
              </div>
              {!feedback && (
                <button
                  type="button"
                  disabled={Object.keys(matchedPairs).length < current.data.pairs.length}
                  onClick={handleCheckMatch}
                  className="rounded-lg bg-[#C85A27] disabled:opacity-40 px-5 py-2 text-xs font-extrabold text-white"
                >
                  {isTa ? "இணைகளைச் சரிபார்" : "Check Pairs"}
                </button>
              )}
            </div>
          )}

          {/* NAT */}
          {current.type === "nat" && (
            <div className="space-y-3">
              <p className="font-extrabold text-[#141D3D]">
                {isTa ? current.data.question_ta || current.data.question : current.data.question}
              </p>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  disabled={Boolean(feedback)}
                  value={natInput}
                  onChange={(e) => setNatInput(e.target.value)}
                  placeholder={isTa ? "சரியான எண்ணை உள்ளிடவும்..." : "Type exact number..."}
                  className="rounded-xl border-2 border-[#E5DEC9] px-3.5 py-2 text-sm font-bold w-44"
                />
                {current.data.unit && (
                  <span className="text-xs font-bold text-slate-500">{current.data.unit}</span>
                )}
              </div>
              {!feedback && (
                <button
                  type="button"
                  disabled={!natInput.trim()}
                  onClick={handleCheckNat}
                  className="rounded-lg bg-[#C85A27] disabled:opacity-40 px-5 py-2 text-xs font-extrabold text-white"
                >
                  {isTa ? "எண்ணைச் சரிபார்" : "Check Number"}
                </button>
              )}
            </div>
          )}

          {feedback && (
            <div className="space-y-3 pt-2">
              <div
                className={`rounded-xl border-2 p-3 text-xs font-bold flex items-start gap-2 ${
                  feedback.isCorrect
                    ? "bg-emerald-50 border-emerald-300 text-emerald-900"
                    : "bg-rose-50 border-rose-300 text-rose-900"
                }`}
              >
                {feedback.isCorrect ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" />
                )}
                <div>
                  <p>
                    {feedback.isCorrect
                      ? isTa
                        ? "அருமை! சரியான பதில்!"
                        : current.type === "mcq" && feedback.hintText
                        ? `Great job! ${feedback.hintText}`
                        : "Great job! Question mastered!"
                      : current.type === "mcq"
                      ? isTa
                        ? "அடடா! சரியான பதில் இல்லை — மீண்டும் முயற்சி செய்யுங்கள்!"
                        : "Oops! Not quite right—try again!"
                      : isTa
                      ? `தவறான பதில் — சரியான விடை: ${feedback.correctAnswerText}. (சற்றுப் பிறகு மீண்டும் வரும்!)`
                      : `Not quite — Answer: ${feedback.correctAnswerText}. Hint: ${feedback.hintText} (We'll ask this again shortly!)`}
                  </p>
                </div>
              </div>
              {(feedback.isCorrect || current.type !== "mcq") && (
                <button
                  type="button"
                  onClick={handleNext}
                  className="rounded-lg bg-[#141D3D] px-5 py-2 text-xs font-extrabold text-white hover:bg-[#1e2a54]"
                >
                  {feedback.isCorrect && queue.length === 1
                    ? isTa
                      ? "சுருக்கத்தைப் பார் →"
                      : "See Warm-Up Summary →"
                    : isTa
                    ? "அடுத்தது →"
                    : "Next →"}
                </button>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
