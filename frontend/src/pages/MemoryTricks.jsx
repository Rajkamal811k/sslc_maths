import { useState } from "react";
import { Link } from "react-router-dom";
import { Hand, Hexagon, Sparkles } from "lucide-react";
import { MathText } from "../components/MathText";
import { Navbar } from "../components/Navbar";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";

const HEXAGON_MODES = [
  {
    id: "quotient",
    label_en: "Quotient Identities",
    label_ta: "விகித முற்றொருமைகள்",
    desc_en: "Any function = (Next function) ÷ (The one after it), clockwise or anti-clockwise!",
    desc_ta: "கடிகார திசையிலோ அல்லது எதிர் திசையிலோ: ஒரு சார்பு = (அடுத்த சார்பு) ÷ (அதற்கடுத்த சார்பு).",
    formulas: [
      String.raw`$\tan\theta = \frac{\sin\theta}{\cos\theta}$`,
      String.raw`$\sin\theta = \frac{\cos\theta}{\cot\theta}$`,
      String.raw`$\cos\theta = \frac{\cot\theta}{\text{cosec}\theta}$`,
      String.raw`$\cot\theta = \frac{\cos\theta}{\sin\theta}$`,
    ],
  },
  {
    id: "product",
    label_en: "Product Identities",
    label_ta: "பெருக்கல் முற்றொருமைகள்",
    desc_en: "The middle function = Product of its two neighbours!",
    desc_ta: "நடுவில் உள்ள சார்பு = அதன் இரு பக்கத்து சார்புகளின் பெருக்கல்!",
    formulas: [
      String.raw`$\tan\theta \cdot \cos\theta = \sin\theta$`,
      String.raw`$\sin\theta \cdot \cot\theta = \cos\theta$`,
      String.raw`$\cos\theta \cdot \text{cosec}\theta = \cot\theta$`,
      String.raw`$\sin\theta \cdot \sec\theta = \tan\theta$`,
    ],
  },
  {
    id: "reciprocal",
    label_en: "Reciprocal (Diagonal)",
    label_ta: "தலைகீழ் (மூலைவிட்டம்)",
    desc_en: "Opposite corners multiply through the '1' in the center!",
    desc_ta: "எதிரெதிர் மூலைகள் நடுவில் உள்ள '1'-ஐக் கடந்து தலைகீழாக அமையும்!",
    formulas: [
      String.raw`$\sin\theta = \frac{1}{\text{cosec}\theta}$`,
      String.raw`$\cos\theta = \frac{1}{\sec\theta}$`,
      String.raw`$\tan\theta = \frac{1}{\cot\theta}$`,
      String.raw`$\sin\theta \cdot \text{cosec}\theta = 1$`,
    ],
  },
  {
    id: "complementary",
    label_en: "Complementary (90° - θ)",
    label_ta: "நிரப்புக் கோணங்கள் (90° - θ)",
    desc_en: "Go straight across horizontally: Left = Right with (90° - θ)!",
    desc_ta: "கிடைமட்டமாக இடது பக்கமும் வலது பக்கமும் (90° - θ) மூலம் இணையும்!",
    formulas: [
      String.raw`$\sin(90^\circ - \theta) = \cos\theta$`,
      String.raw`$\tan(90^\circ - \theta) = \cot\theta$`,
      String.raw`$\sec(90^\circ - \theta) = \text{cosec}\theta$`,
    ],
  },
  {
    id: "squared",
    label_en: "Squared Triangles",
    label_ta: "வர்க்க முக்கோணங்கள்",
    desc_en: "In the 3 shaded triangles: Top-Left² + Top-Right² = Bottom²!",
    desc_ta: "நிழலிடப்பட்ட 3 முக்கோணங்களில்: மேல்-இடது² + மேல்-வலது² = கீழ்²!",
    formulas: [
      String.raw`$\sin^2\theta + \cos^2\theta = 1$`,
      String.raw`$\tan^2\theta + 1 = \sec^2\theta$`,
      String.raw`$1 + \cot^2\theta = \text{cosec}^2\theta$`,
    ],
  },
];

const HAND_ANGLES = [
  { deg: "0°", bottom: 0, top: 4, sin: "0", cos: "1", tan: "0", fingerIdx: 0 },
  { deg: "30°", bottom: 1, top: 3, sin: String.raw`$\frac{1}{2}$`, cos: String.raw`$\frac{\sqrt{3}}{2}$`, tan: String.raw`$\frac{1}{\sqrt{3}}$`, fingerIdx: 1 },
  { deg: "45°", bottom: 2, top: 2, sin: String.raw`$\frac{1}{\sqrt{2}}$`, cos: String.raw`$\frac{1}{\sqrt{2}}$`, tan: "1", fingerIdx: 2 },
  { deg: "60°", bottom: 3, top: 1, sin: String.raw`$\frac{\sqrt{3}}{2}$`, cos: String.raw`$\frac{1}{2}$`, tan: String.raw`$\sqrt{3}$`, fingerIdx: 3 },
  { deg: "90°", bottom: 4, top: 0, sin: "1", cos: "0", tan: "∞ (Undefined)", fingerIdx: 4 },
];

export function MemoryTricks() {
  const { user } = useAuth();
  const { lang, setLang } = useLanguage();
  const isTa = lang === "ta";

  const [hexMode, setHexMode] = useState("squared");
  const [angleIdx, setAngleIdx] = useState(1); // default 30°

  const activeHex = HEXAGON_MODES.find((m) => m.id === hexMode) || HEXAGON_MODES[0];
  const activeHand = HAND_ANGLES[angleIdx];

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
              <Link to="/memory-tricks" className="border-b-2 border-[#C85A27] pb-0.5">
                Memory Tricks
              </Link>
              <Link to="/graph-geometry-lab" className="hover:text-[#C85A27]">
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

      <main className="mx-auto max-w-6xl px-4 sm:px-6 py-8 space-y-8">
        {/* Hero */}
        <section className="rounded-2xl bg-[#141D3D] text-white border-b-4 border-[#C85A27] p-6 sm:p-8 shadow-md">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFD66B] px-3 py-1 text-xs font-extrabold text-[#141D3D]">
            <Sparkles className="h-3.5 w-3.5 text-[#C85A27]" />
            {isTa ? "நினைவாற்றல் தந்திரங்கள் (Visual Memory Hub)" : "Visual Memory Tricks Hub"}
          </span>
          <h1 className="font-display mt-2.5 text-3xl font-bold">
            {isTa ? "முக்கோணவியல் நினைவாற்றல் தந்திரங்கள்" : "Trigonometry Memory Tricks"}
          </h1>
          <p className="mt-1 text-sm font-semibold text-slate-200 max-w-2xl">
            {isTa
              ? "மனப்பாடம் செய்யாமல் எளிதாக நினைவில் கொள்ள மந்திர அறுகோணம் (Magical Hexagon) மற்றும் கை விரல் தந்திரத்தை (Hand Trick) பயன்படுத்திப் பாருங்கள்!"
              : "Never forget a Trigonometry formula again! Explore the interactive Magical Hexagon and the 5-Finger Hand Trick."}
          </p>
        </section>

        {/* HUB 1: MAGICAL HEXAGON */}
        <section className="rounded-3xl bg-white border-2 border-[#E5DEC9] p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-[#C85A27]">
              <Hexagon className="h-6 w-6" />
              <h2 className="font-display text-2xl font-bold text-[#141D3D]">
                {isTa ? "1. மந்திர அறுகோணம் (Magical Hexagon)" : "1. The Magical Hexagon"}
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {HEXAGON_MODES.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setHexMode(m.id)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-extrabold border-2 transition ${
                    hexMode === m.id
                      ? "bg-[#C85A27] text-white border-[#C85A27]"
                      : "bg-[#FFFDF5] text-[#141D3D] border-[#E5DEC9] hover:bg-[#FFE596]"
                  }`}
                >
                  {isTa ? m.label_ta : m.label_en}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Hexagon SVG */}
            <div className="lg:col-span-6 flex justify-center">
              <svg viewBox="0 0 360 320" className="w-full max-w-sm select-none">
                {/* 3 Squared Triangles highlight when hexMode === "squared" */}
                {hexMode === "squared" && (
                  <>
                    <polygon points="110,55 250,55 180,160" fill="#FFD66B" fillOpacity="0.6" />
                    <polygon points="45,160 110,265 180,160" fill="#FFE596" fillOpacity="0.8" />
                    <polygon points="180,160 250,265 315,160" fill="#FFD66B" fillOpacity="0.6" />
                  </>
                )}

                {/* Hexagon outer edges */}
                <polygon
                  points="110,55 250,55 315,160 250,265 110,265 45,160"
                  fill="none"
                  stroke="#141D3D"
                  strokeWidth="3.5"
                />
                {/* Diagonals through 1 */}
                <line x1="110" y1="55" x2="250" y2="265" stroke={hexMode === "reciprocal" ? "#C85A27" : "#CBD5E1"} strokeWidth={hexMode === "reciprocal" ? "3.5" : "2"} strokeDasharray={hexMode === "reciprocal" ? "" : "5 4"} />
                <line x1="250" y1="55" x2="110" y2="265" stroke={hexMode === "reciprocal" ? "#C85A27" : "#CBD5E1"} strokeWidth={hexMode === "reciprocal" ? "3.5" : "2"} strokeDasharray={hexMode === "reciprocal" ? "" : "5 4"} />
                <line x1="45" y1="160" x2="315" y2="160" stroke={hexMode === "reciprocal" ? "#C85A27" : "#CBD5E1"} strokeWidth={hexMode === "reciprocal" ? "3.5" : "2"} strokeDasharray={hexMode === "reciprocal" ? "" : "5 4"} />

                {/* Complementary horizontal dashed lines */}
                {hexMode === "complementary" && (
                  <>
                    <line x1="110" y1="55" x2="250" y2="55" stroke="#C85A27" strokeWidth="4" />
                    <line x1="45" y1="160" x2="315" y2="160" stroke="#C85A27" strokeWidth="4" />
                    <line x1="110" y1="265" x2="250" y2="265" stroke="#C85A27" strokeWidth="4" />
                  </>
                )}

                {/* Center "1" */}
                <circle cx="180" cy="160" r="22" fill="#141D3D" />
                <text x="180" y="167" textAnchor="middle" fill="#FFD66B" fontSize="18" fontWeight="900">
                  1
                </text>

                {/* 6 Vertices */}
                {[
                  { x: 110, y: 55, label: "sin θ" },
                  { x: 250, y: 55, label: "cos θ" },
                  { x: 315, y: 160, label: "cot θ" },
                  { x: 250, y: 265, label: "cosec θ" },
                  { x: 110, y: 265, label: "sec θ" },
                  { x: 45, y: 160, label: "tan θ" },
                ].map((v) => (
                  <g key={v.label}>
                    <rect x={v.x - 34} y={v.y - 16} width="68" height="32" rx="10" fill="#FFFDF5" stroke="#C85A27" strokeWidth="2.5" />
                    <text x={v.x} y={v.y + 5} textAnchor="middle" fill="#141D3D" fontSize="13" fontWeight="900">
                      {v.label}
                    </text>
                  </g>
                ))}
              </svg>
            </div>

            {/* Formulas & Rule Explanation */}
            <div className="lg:col-span-6 space-y-4">
              <div className="rounded-2xl bg-[#FFE596]/60 border-2 border-[#F5C64F] p-5">
                <h3 className="font-black text-[#141D3D] text-lg">
                  {isTa ? activeHex.label_ta : activeHex.label_en}
                </h3>
                <p className="mt-1 text-sm font-semibold text-slate-700">
                  {isTa ? activeHex.desc_ta : activeHex.desc_en}
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {activeHex.formulas.map((f, i) => (
                  <div
                    key={i}
                    className="rounded-xl bg-[#FFFDF5] border-2 border-[#E5DEC9] p-4 text-center font-bold text-[#141D3D]"
                  >
                    <MathText text={f} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* HUB 2: TRIGONOMETRIC HAND TRICK */}
        <section className="rounded-3xl bg-white border-2 border-[#E5DEC9] p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-[#C85A27]">
              <Hand className="h-6 w-6" />
              <h2 className="font-display text-2xl font-bold text-[#141D3D]">
                {isTa ? "2. கை விரல் தந்திரம் (Trig Hand Trick)" : "2. Trigonometric Hand Trick"}
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {HAND_ANGLES.map((a, idx) => (
                <button
                  key={a.deg}
                  type="button"
                  onClick={() => setAngleIdx(idx)}
                  className={`rounded-lg px-4 py-2 text-sm font-black border-2 transition ${
                    angleIdx === idx
                      ? "bg-[#141D3D] text-[#FFD66B] border-[#141D3D]"
                      : "bg-[#FFFDF5] text-[#141D3D] border-[#E5DEC9] hover:bg-[#FFE596]"
                  }`}
                >
                  {a.deg}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Interactive Left Hand SVG */}
            <div className="lg:col-span-5 flex justify-center">
              <svg viewBox="0 0 280 260" className="w-full max-w-xs select-none">
                {/* Palm */}
                <rect x="75" y="135" width="120" height="95" rx="32" fill="#FFD66B" stroke="#141D3D" strokeWidth="3" />
                {/* 5 Fingers: 0° (pinky) to 90° (thumb) */}
                {[
                  { idx: 0, x: 82, y: 78, h: 65, deg: "0°" },
                  { idx: 1, x: 108, y: 45, h: 95, deg: "30°" },
                  { idx: 2, x: 135, y: 32, h: 108, deg: "45°" },
                  { idx: 3, x: 162, y: 50, h: 90, deg: "60°" },
                  { idx: 4, x: 192, y: 120, h: 55, deg: "90°" },
                ].map((f) => {
                  const isFolded = activeHand.fingerIdx === f.idx;
                  const isBottom = f.idx < activeHand.fingerIdx;
                  const fill = isFolded ? "#C85A27" : isBottom ? "#34D399" : "#60A5FA";
                  return (
                    <g
                      key={f.deg}
                      onClick={() => setAngleIdx(f.idx)}
                      className="cursor-pointer"
                    >
                      <rect
                        x={f.x}
                        y={isFolded ? f.y + 35 : f.y}
                        width="22"
                        height={isFolded ? f.h - 32 : f.h}
                        rx="11"
                        fill={fill}
                        stroke="#141D3D"
                        strokeWidth="2.5"
                      />
                      <text
                        x={f.x + 11}
                        y={(isFolded ? f.y + 35 : f.y) - 8}
                        textAnchor="middle"
                        fill="#141D3D"
                        fontSize="11"
                        fontWeight="900"
                      >
                        {f.deg}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Live Formula Calculation */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap gap-3 text-xs font-extrabold">
                <span className="rounded-full bg-emerald-100 border border-emerald-300 px-3.5 py-1.5 text-emerald-900">
                  {isTa ? "கீழ் விரல்கள் (sin)" : "Bottom Fingers (sin)"}: {activeHand.bottom}
                </span>
                <span className="rounded-full bg-blue-100 border border-blue-300 px-3.5 py-1.5 text-blue-900">
                  {isTa ? "மேல் விரல்கள் (cos)" : "Top Fingers (cos)"}: {activeHand.top}
                </span>
                <span className="rounded-full bg-[#C85A27] px-3.5 py-1.5 text-white">
                  {isTa ? `மடக்கிய விரல்: ${activeHand.deg}` : `Folded Finger: ${activeHand.deg}`}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="rounded-2xl bg-[#FFFDF5] border-2 border-[#E5DEC9] p-4 text-center space-y-1">
                  <p className="text-xs font-extrabold text-emerald-700">
                    <MathText text={String.raw`$\sin\theta = \frac{\sqrt{\text{bottom}}}{2}$`} />
                  </p>
                  <p className="text-xl font-black text-[#141D3D]">
                    <MathText text={activeHand.sin} />
                  </p>
                </div>
                <div className="rounded-2xl bg-[#FFFDF5] border-2 border-[#E5DEC9] p-4 text-center space-y-1">
                  <p className="text-xs font-extrabold text-blue-700">
                    <MathText text={String.raw`$\cos\theta = \frac{\sqrt{\text{top}}}{2}$`} />
                  </p>
                  <p className="text-xl font-black text-[#141D3D]">
                    <MathText text={activeHand.cos} />
                  </p>
                </div>
                <div className="rounded-2xl bg-[#FFE596]/60 border-2 border-[#F5C64F] p-4 text-center space-y-1">
                  <p className="text-xs font-extrabold text-[#C85A27]">
                    <MathText text={String.raw`$\tan\theta = \frac{\sqrt{\text{bottom}}}{\sqrt{\text{top}}}$`} />
                  </p>
                  <p className="text-xl font-black text-[#141D3D]">
                    <MathText text={activeHand.tan} />
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
