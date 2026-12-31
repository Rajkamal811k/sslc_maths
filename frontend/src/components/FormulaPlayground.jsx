import { useState } from "react";
import { Minus, Plus, Sparkles } from "lucide-react";

function Stepper({ label, value, min, max, onChange, colorClass }) {
  return (
    <div className={`rounded-2xl border-2 p-3 flex items-center justify-between gap-3 ${colorClass}`}>
      <span className="text-xs font-black">{label}</span>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={value <= min}
          aria-label={`Decrease ${label}`}
          className="h-7 w-7 rounded-lg bg-white/90 border border-black/10 flex items-center justify-center font-black disabled:opacity-40 hover:bg-white"
        >
          <Minus className="h-3.5 w-3.5" />
        </button>
        <span className="min-w-7 text-center font-mono text-base font-black">{value}</span>
        <button
          type="button"
          onClick={() => onChange(Math.min(max, value + 1))}
          disabled={value >= max}
          aria-label={`Increase ${label}`}
          className="h-7 w-7 rounded-lg bg-white/90 border border-black/10 flex items-center justify-center font-black disabled:opacity-40 hover:bg-white"
        >
          <Plus className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}

export function FormulaPlayground({ chapterNumber, formulaText = "", isTa = false }) {
  // Chapter 1: Cartesian Product n(A × B) = n(A) × n(B)
  const [nA, setNA] = useState(3);
  const [nB, setNB] = useState(2);

  // Chapter 2: Euclid's Lemma a = bq + r OR A.P. t_n = a + (n - 1)d
  const defaultCh2Mode = formulaText.includes("bq") ? "euclid" : "ap";
  const [ch2Mode, setCh2Mode] = useState(defaultCh2Mode);

  // Euclid state
  const [dividend, setDividend] = useState(34);
  const [divisor, setDivisor] = useState(5);
  const quotient = Math.floor(dividend / divisor);
  const remainder = dividend % divisor;

  // A.P. state
  const [firstTerm, setFirstTerm] = useState(3);
  const [diff, setDiff] = useState(5);
  const [posN, setPosN] = useState(4);
  const nthTerm = firstTerm + (posN - 1) * diff;
  const apTerms = Array.from({ length: posN }, (_, i) => firstTerm + i * diff);

  if (chapterNumber !== 1 && chapterNumber !== 2) {
    return null;
  }

  return (
    <div className="rounded-2xl border-2 border-[#F5C64F] bg-[#FFFDF5] p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-[#C85A27]" />
          <h4 className="text-sm font-black text-[#141D3D]">
            {isTa
              ? "நிறக் குறியீடு + நேரடி எண் சோதனை (Try It Live!)"
              : "Color-Coded Formula + Live Number Plug-In"}
          </h4>
        </div>

        {chapterNumber === 2 && (
          <div className="inline-flex rounded-xl bg-white border border-[#E5DEC9] p-0.5 text-[11px] font-extrabold">
            <button
              type="button"
              onClick={() => setCh2Mode("euclid")}
              className={`rounded-lg px-2.5 py-1 transition ${
                ch2Mode === "euclid" ? "bg-[#141D3D] text-[#FFD66B]" : "text-slate-600"
              }`}
            >
              a = bq + r
            </button>
            <button
              type="button"
              onClick={() => setCh2Mode("ap")}
              className={`rounded-lg px-2.5 py-1 transition ${
                ch2Mode === "ap" ? "bg-[#141D3D] text-[#FFD66B]" : "text-slate-600"
              }`}
            >
              tₙ = a + (n-1)d
            </button>
          </div>
        )}
      </div>

      {/* CHAPTER 1 PLAYGROUND */}
      {chapterNumber === 1 && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Stepper
              label={isTa ? "n(A) — கணம் A உறுப்புகள்" : "n(A) — Items in Set A"}
              value={nA}
              min={1}
              max={5}
              onChange={setNA}
              colorClass="bg-blue-50 border-blue-300 text-blue-900"
            />
            <Stepper
              label={isTa ? "n(B) — கணம் B உறுப்புகள்" : "n(B) — Items in Set B"}
              value={nB}
              min={1}
              max={5}
              onChange={setNB}
              colorClass="bg-orange-50 border-orange-300 text-orange-900"
            />
          </div>

          <div className="rounded-xl bg-white border-2 border-[#E5DEC9] p-4 text-center font-mono text-base sm:text-lg font-black text-[#141D3D]">
            <span className="rounded-lg bg-emerald-100 text-emerald-900 px-2 py-0.5">
              n(A × B)
            </span>{" "}
            ={" "}
            <span className="rounded-lg bg-blue-100 text-blue-900 px-2 py-0.5">{nA}</span> ×{" "}
            <span className="rounded-lg bg-orange-100 text-orange-900 px-2 py-0.5">{nB}</span> ={" "}
            <span className="rounded-lg bg-emerald-100 text-emerald-900 px-2.5 py-0.5">
              {nA * nB} {isTa ? "ஜோடிகள்" : "pairs"}
            </span>
          </div>

          <div className="flex flex-wrap gap-2 justify-center">
            {Array.from({ length: nA }, (_, i) =>
              Array.from({ length: nB }, (_, j) => (
                <span
                  key={`${i}-${j}`}
                  className="rounded-lg border border-[#E5DEC9] bg-white px-2.5 py-1 font-mono text-xs font-bold text-[#141D3D]"
                >
                  (<span className="text-blue-700 font-black">a{i + 1}</span>,{" "}
                  <span className="text-orange-600 font-black">b{j + 1}</span>)
                </span>
              ))
            )}
          </div>
        </div>
      )}

      {/* CHAPTER 2: EUCLID PLAYGROUND */}
      {chapterNumber === 2 && ch2Mode === "euclid" && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Stepper
              label={isTa ? "a — மொத்த எண்ணிக்கை" : "a — Total Items"}
              value={dividend}
              min={1}
              max={60}
              onChange={setDividend}
              colorClass="bg-purple-50 border-purple-300 text-purple-900"
            />
            <Stepper
              label={isTa ? "b — ஒரு பெட்டியில்" : "b — Box Size"}
              value={divisor}
              min={2}
              max={12}
              onChange={setDivisor}
              colorClass="bg-blue-50 border-blue-300 text-blue-900"
            />
          </div>

          <div className="rounded-xl bg-white border-2 border-[#E5DEC9] p-4 text-center font-mono text-base sm:text-lg font-black text-[#141D3D] space-y-2">
            <div>
              <span className="rounded-lg bg-purple-100 text-purple-900 px-2 py-0.5">
                {dividend}
              </span>{" "}
              ={" "}
              <span className="rounded-lg bg-blue-100 text-blue-900 px-2 py-0.5">{divisor}</span> ×{" "}
              <span className="rounded-lg bg-orange-100 text-orange-900 px-2 py-0.5">
                {quotient}
              </span>{" "}
              +{" "}
              <span className="rounded-lg bg-emerald-100 text-emerald-900 px-2 py-0.5">
                {remainder}
              </span>
            </div>
            <p className="font-sans text-xs font-bold text-slate-600">
              {isTa
                ? `ஈவு q = ${quotient} முழுப் பெட்டிகள், மீதி r = ${remainder} (எப்போதும் 0 ≤ ${remainder} < ${divisor})`
                : `Quotient q = ${quotient} full boxes, Remainder r = ${remainder} (always 0 ≤ ${remainder} < ${divisor})`}
            </p>
          </div>
        </div>
      )}

      {/* CHAPTER 2: A.P. PLAYGROUND */}
      {chapterNumber === 2 && ch2Mode === "ap" && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <Stepper
              label={isTa ? "a — முதல் உறுப்பு" : "a — Start"}
              value={firstTerm}
              min={-10}
              max={20}
              onChange={setFirstTerm}
              colorClass="bg-blue-50 border-blue-300 text-blue-900"
            />
            <Stepper
              label={isTa ? "d — தாவல் (Jump)" : "d — Step Jump"}
              value={diff}
              min={-5}
              max={10}
              onChange={setDiff}
              colorClass="bg-orange-50 border-orange-300 text-orange-900"
            />
            <Stepper
              label={isTa ? "n — இடம்" : "n — Position"}
              value={posN}
              min={1}
              max={7}
              onChange={setPosN}
              colorClass="bg-emerald-50 border-emerald-300 text-emerald-900"
            />
          </div>

          <div className="rounded-xl bg-white border-2 border-[#E5DEC9] p-4 text-center font-mono text-sm sm:text-base font-black text-[#141D3D]">
            t<sub className="text-emerald-700">{posN}</sub> ={" "}
            <span className="rounded-lg bg-blue-100 text-blue-900 px-2 py-0.5">{firstTerm}</span> + (
            <span className="rounded-lg bg-emerald-100 text-emerald-900 px-2 py-0.5">{posN}</span> −
            1) ×{" "}
            <span className="rounded-lg bg-orange-100 text-orange-900 px-2 py-0.5">{diff}</span> ={" "}
            <span className="rounded-lg bg-[#FFD66B] text-[#141D3D] px-2.5 py-0.5">{nthTerm}</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {apTerms.map((val, i) => (
              <div key={i} className="flex items-center gap-1.5">
                <span
                  className={`rounded-xl border-2 px-3 py-1 font-mono text-xs font-black ${
                    i === apTerms.length - 1
                      ? "bg-emerald-100 border-emerald-500 text-emerald-900"
                      : i === 0
                      ? "bg-blue-50 border-blue-300 text-blue-900"
                      : "bg-white border-[#E5DEC9] text-[#141D3D]"
                  }`}
                >
                  {val}
                </span>
                {i < apTerms.length - 1 && (
                  <span className="text-[11px] font-black text-orange-600">
                    {diff >= 0 ? `+${diff}` : diff} →
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
