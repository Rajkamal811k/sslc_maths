import { useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, Compass, LineChart, RotateCcw } from "lucide-react";
import { Navbar } from "../components/Navbar";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";

const LAB_MODULES = [
  {
    id: "similar-triangles",
    category: "Geometry (8 Marks)",
    title_en: "Construction of Similar Triangles",
    title_ta: "வடிவொத்த முக்கோணங்கள் வரைதல்",
    tip_en: "Check the fraction: if Numerator < Denominator (e.g. 3/5), the new triangle sits INSIDE ΔABC. If Numerator > Denominator (e.g. 7/4), it extends OUTSIDE!",
    tip_ta: "பின்னத்தைப் பார்க்கவும்: தொகுதி < பகுதி (எ.கா. 3/5) எனில் புதிய முக்கோணம் உள்ளே அமையும். தொகுதி > பகுதி (எ.கா. 7/4) எனில் வெளியே அமையும்!",
    steps: [
      "Draw a rough diagram and label the given triangle ΔABC.",
      "Construct ΔABC with any convenient measurements.",
      "Draw an acute ray BX downwards from B below BC.",
      "Mark equal arcs B₁, B₂, ..., Bₙ along BX (n = larger of numerator & denominator).",
      "Join B_(denominator) to C.",
      "Draw a line parallel to B_(denominator)C through B_(numerator) to meet BC (or extended BC) at C'.",
      "Draw C'A' parallel to CA to meet BA (or extended BA) at A'. ΔA'BC' is the required triangle!",
    ],
  },
  {
    id: "tangents",
    category: "Geometry (8 Marks)",
    title_en: "Construction of Tangents to a Circle",
    title_ta: "வட்டத்திற்குத் தொடுகோடுகள் வரைதல்",
    tip_en: "Remember: tangents PA and PB from an external point P are ALWAYS equal in length (PA = PB), and ∠OAP = 90°.",
    tip_ta: "வெளிப்புள்ளி P-லிருந்து வரையப்படும் தொடுகோடுகள் PA மற்றும் PB எப்போதும் சம நீளம் கொண்டவை (PA = PB)!",
    steps: [
      "Draw a rough diagram marking centre O, radius r, and external point P at distance OP = d.",
      "Draw a circle of given radius r with centre O.",
      "Mark point P at distance d cm from O and join OP.",
      "Draw the perpendicular bisector of OP to find its midpoint M.",
      "With M as centre and MO as radius, draw a dotted circle cutting the first circle at A and B.",
      "Join PA and PB — these are the two required tangents!",
      "Measure and write the tangent length (verify using √(d² - r²)).",
    ],
  },
  {
    id: "variation-graph",
    category: "Graph (8 Marks)",
    title_en: "Direct & Inverse Variation Graphs",
    title_ta: "நேர் மற்றும் எதிர் மாறுபாடு வரைபடங்கள்",
    tip_en: "Direct variation (y = kx) ALWAYS gives a straight line through (0, 0). Inverse variation (xy = k) ALWAYS gives a smooth curve (rectangular hyperbola)!",
    tip_ta: "நேர் மாறுபாடு (y = kx) எப்போதும் (0,0) வழிச் செல்லும் நேர்க்கோடு. எதிர் மாறுபாடு (xy = k) எப்போதும் வளைவரை ஆகும்!",
    steps: [
      "Identify whether y increases with x (Direct: y = kx) or decreases as x increases (Inverse: xy = k).",
      "Find the constant of variation k from the given table.",
      "Complete the table of values (at least 5–6 points).",
      "Write the Scale clearly on the top-right of the graph sheet (e.g. X-axis: 1 cm = 1 unit, Y-axis: 1 cm = 10 units).",
      "Plot all points carefully and join them (straight line for Direct, smooth freehand curve for Inverse).",
      "Draw dotted lines from the asked x (or y) value to read the final answer from the graph.",
    ],
  },
  {
    id: "quadratic-graph",
    category: "Graph (8 Marks)",
    title_en: "Quadratic Equation Graphs (y = ax² + bx + c)",
    title_ta: "இருபடிச் சமன்பாட்டு வரைபடங்கள்",
    tip_en: "Subtract the equation to be solved from y = ax² + bx + c to get the straight line y = mx + c. Where the line cuts the parabola gives the exact roots!",
    tip_ta: "கொடுக்கப்பட்ட சமன்பாட்டை y = ax² + bx + c -லிருந்து கழித்தால் நேர்க்கோடு கிடைக்கும். பரவளையமும் கோடும் வெட்டும் புள்ளிகளின் x-மதிப்புகளே தீர்வுகள்!",
    steps: [
      "Prepare the table for y = ax² + bx + c from x = -4 to +4.",
      "Write the Scale on both X and Y axes.",
      "Plot the parabola points and draw a smooth U-shaped curve.",
      "Subtract the target equation from the parabola equation to get the linear equation y = mx + c.",
      "Prepare a small 3-point table for the straight line and draw it on the same graph.",
      "Mark the x-coordinates of the intersection points as the Solution Set {x₁, x₂}.",
    ],
  },
];

export function GraphGeometryLab() {
  const { user } = useAuth();
  const { lang, setLang } = useLanguage();
  const isTa = lang === "ta";

  const [activeId, setActiveId] = useState(LAB_MODULES[0].id);
  const [checkedMap, setCheckedMap] = useState({});

  const active = LAB_MODULES.find((m) => m.id === activeId) || LAB_MODULES[0];
  const checked = checkedMap[active.id] || [];
  const pct = Math.round((checked.length / active.steps.length) * 100);

  const toggleStep = (idx) => {
    setCheckedMap((prev) => {
      const curr = prev[active.id] || [];
      const next = curr.includes(idx) ? curr.filter((i) => i !== idx) : [...curr, idx];
      return { ...prev, [active.id]: next };
    });
  };

  return (
    <div className="min-h-screen bg-[#FFFDF5]">
      {user ? (
        <Navbar />
      ) : (
        <header className="border-b-2 border-[#F5C64F] bg-[#FFD66B]">
          <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
            <Link to="/" className="font-display text-2xl font-bold flex items-center gap-1">
              <span className="text-[#C85A27]">Magizh</span>
              <span className="text-[#141D3D]">Maths</span>
            </Link>
            <nav className="flex items-center gap-4 text-xs sm:text-sm font-extrabold text-[#141D3D]">
              <Link to="/" className="hover:text-[#C85A27]">Home</Link>
              <Link to="/memory-tricks" className="hover:text-[#C85A27]">Memory Tricks</Link>
              <Link to="/graph-geometry-lab" className="border-b-2 border-[#C85A27] pb-0.5">
                Graph &amp; Geometry Lab
              </Link>
              <button
                type="button"
                onClick={() => setLang(isTa ? "en" : "ta")}
                className="rounded-lg border-2 border-[#141D3D]/20 bg-[#FFE596] px-2.5 py-1 text-xs font-extrabold"
              >
                {isTa ? "EN" : "தமிழ்"}
              </button>
              <Link to="/login" className="rounded-md bg-[#C85A27] text-white px-4 py-1.5">
                Login
              </Link>
            </nav>
          </div>
        </header>
      )}

      <main className="mx-auto max-w-6xl px-4 sm:px-6 py-8 space-y-6">
        {/* Hero */}
        <section className="rounded-2xl bg-[#141D3D] text-white border-b-4 border-[#C85A27] p-6 sm:p-8 shadow-md">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFD66B] px-3 py-1 text-xs font-extrabold text-[#141D3D]">
            <Compass className="h-3.5 w-3.5 text-[#C85A27]" />
            {isTa ? "16 மதிப்பெண் வழிகாட்டி (8M வடிவியல் + 8M வரைபடம்)" : "16-Mark Mastery (8M Geometry + 8M Graph)"}
          </span>
          <h1 className="font-display mt-2.5 text-3xl font-bold">
            {isTa ? "வரைபடம் & வடிவியல் ஆய்வகம்" : "Graph & Geometry Lab"}
          </h1>
          <p className="mt-1 text-sm font-semibold text-slate-200 max-w-2xl">
            {isTa
              ? "8-மதிப்பெண் வடிவியல் மற்றும் வரைபடக் கணக்குகளில் முழு மதிப்பெண் பெற ஒவ்வொரு படியையும் சரிபார்த்துக் கற்றுக்கொள்ளுங்கள்!"
              : "Check off each step as you draw in your notebook so you never miss scale, rough diagram, or parallel lines in your 8-mark exam questions!"}
          </p>
        </section>

        {/* Module Selector */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {LAB_MODULES.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setActiveId(m.id)}
              className={`rounded-2xl border-2 p-4 text-left transition ${
                activeId === m.id
                  ? "bg-[#C85A27] text-white border-[#C85A27] shadow-md"
                  : "bg-white text-[#141D3D] border-[#E5DEC9] hover:bg-[#FFE596]/50"
              }`}
            >
              <span
                className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase ${
                  activeId === m.id ? "bg-white/20 text-white" : "bg-[#FFD66B] text-[#141D3D]"
                }`}
              >
                {m.category}
              </span>
              <p className="mt-2 font-black text-sm leading-snug">
                {isTa ? m.title_ta : m.title_en}
              </p>
            </button>
          ))}
        </div>

        {/* Active Lab Card */}
        <section className="rounded-3xl bg-white border-2 border-[#E5DEC9] p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              {active.category.includes("Graph") ? (
                <LineChart className="h-6 w-6 text-[#C85A27]" />
              ) : (
                <Compass className="h-6 w-6 text-[#C85A27]" />
              )}
              <h2 className="font-display text-2xl font-bold text-[#141D3D]">
                {isTa ? active.title_ta : active.title_en}
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <span className="rounded-full bg-[#FFD66B] px-4 py-1 text-xs font-black text-[#141D3D]">
                {checked.length} / {active.steps.length} Steps ({pct}%)
              </span>
              <button
                type="button"
                onClick={() => setCheckedMap((prev) => ({ ...prev, [active.id]: [] }))}
                className="inline-flex items-center gap-1 rounded-lg border border-[#E5DEC9] px-3 py-1.5 text-xs font-extrabold text-slate-600 hover:bg-slate-50"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          {/* Tip */}
          <div className="rounded-2xl bg-[#FFE596]/60 border border-[#F5C64F] p-4 text-sm font-bold text-[#141D3D]">
            <span className="text-[#C85A27] uppercase text-xs font-black block mb-0.5">
              Exam Pro Tip
            </span>
            {isTa ? active.tip_ta : active.tip_en}
          </div>

          {/* Interactive Step Checklist */}
          <div className="space-y-3">
            {active.steps.map((step, idx) => {
              const isDone = checked.includes(idx);
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => toggleStep(idx)}
                  className={`w-full rounded-2xl border-2 p-4 text-left flex items-start gap-3 transition ${
                    isDone
                      ? "bg-emerald-50 border-emerald-400 text-emerald-900"
                      : "bg-[#FFFDF5] border-[#E5DEC9] text-[#141D3D] hover:border-[#C85A27]"
                  }`}
                >
                  <CheckCircle2
                    className={`h-5 w-5 shrink-0 mt-0.5 ${
                      isDone ? "text-emerald-600" : "text-slate-300"
                    }`}
                  />
                  <div className="text-sm font-bold">
                    <span className="text-xs font-black uppercase text-[#C85A27] mr-2">
                      Step {idx + 1}:
                    </span>
                    <span className={isDone ? "line-through opacity-80" : ""}>{step}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
