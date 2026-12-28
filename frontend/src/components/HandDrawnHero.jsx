export function HandDrawnHero() {
  return (
    <svg
      viewBox="0 0 520 400"
      className="w-full max-w-lg mx-auto select-none"
      aria-label="Hand-drawn illustration of a student learning maths online with a laptop"
    >
      {/* Soft pastel lavender organic backdrop */}
      <path
        d="M110,65 C190,15 360,20 435,95 C505,165 495,295 405,335 C315,375 140,365 75,285 C15,210 35,115 110,65 Z"
        fill="#F3E8FF"
      />

      {/* Floating study & maths doodles */}
      {/* Lightbulb circle */}
      <circle cx="135" cy="140" r="32" fill="#FFFFFF" stroke="#1E1B4B" strokeWidth="2.5" />
      <path
        d="M126,136 C126,127 144,127 144,136 C144,142 139,144 139,149 L131,149 C131,144 126,142 126,136 Z"
        fill="#FDE047"
        stroke="#1E1B4B"
        strokeWidth="2.2"
      />
      <line x1="131" y1="154" x2="139" y2="154" stroke="#1E1B4B" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="135" y1="117" x2="135" y2="122" stroke="#1E1B4B" strokeWidth="2" strokeLinecap="round" />
      <line x1="116" y1="135" x2="121" y2="135" stroke="#1E1B4B" strokeWidth="2" strokeLinecap="round" />
      <line x1="149" y1="135" x2="154" y2="135" stroke="#1E1B4B" strokeWidth="2" strokeLinecap="round" />

      {/* Graduation cap circle */}
      <circle cx="220" cy="88" r="28" fill="#FFFFFF" stroke="#1E1B4B" strokeWidth="2.5" />
      <polygon points="220,76 237,84 220,92 203,84" fill="#C4B5FD" stroke="#1E1B4B" strokeWidth="2" strokeLinejoin="round" />
      <path d="M210,88 L210,97 C210,100 230,100 230,97 L230,88" fill="#DDD6FE" stroke="#1E1B4B" strokeWidth="2" />

      {/* Star circle */}
      <circle cx="225" cy="175" r="24" fill="#FFFFFF" stroke="#1E1B4B" strokeWidth="2.5" />
      <polygon
        points="225,161 229,170 238,171 231,177 233,186 225,182 217,186 219,177 212,171 221,170"
        fill="#FDE047"
        stroke="#1E1B4B"
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Math symbols */}
      <text x="155" y="92" fill="#7C3AED" fontSize="20" fontWeight="900">π</text>
      <text x="275" y="102" fill="#9333EA" fontSize="18" fontWeight="900">∑</text>
      <text x="415" y="135" fill="#7C3AED" fontSize="18" fontWeight="900">√x</text>
      <circle cx="178" cy="135" r="4" fill="#DDD6FE" stroke="#1E1B4B" strokeWidth="1.5" />
      <circle cx="268" cy="140" r="3" fill="#FDE047" stroke="#1E1B4B" strokeWidth="1.5" />

      {/* Chair behind student */}
      <path
        d="M365,185 C395,185 415,205 415,245 L410,318 L345,318 L345,220 C345,198 353,185 365,185 Z"
        fill="#FDA4AF"
        stroke="#1E1B4B"
        strokeWidth="2.5"
      />

      {/* Student Torso (purple sweater) */}
      <path
        d="M275,235 C292,208 320,200 352,204 C382,208 398,236 396,285 L392,318 L272,318 L275,235 Z"
        fill="#A855F7"
        stroke="#1E1B4B"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Sweater collar */}
      <path d="M312,203 C320,218 340,218 346,204" fill="none" stroke="#1E1B4B" strokeWidth="2.2" />

      {/* Student Neck & Head */}
      <rect x="319" y="182" width="18" height="22" rx="6" fill="#FDE68A" stroke="#1E1B4B" strokeWidth="2.3" />
      <path
        d="M298,142 C298,118 356,118 356,146 C356,174 342,188 324,188 C306,188 298,170 298,142 Z"
        fill="#FDE68A"
        stroke="#1E1B4B"
        strokeWidth="2.5"
      />

      {/* Hair (warm coral-brown) */}
      <path
        d="M296,142 C292,115 312,96 340,100 C362,104 370,122 362,140 C354,126 338,120 318,124 C306,127 302,136 296,142 Z"
        fill="#FB7185"
        stroke="#1E1B4B"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />

      {/* Smile & Eyes */}
      <circle cx="315" cy="148" r="2.5" fill="#1E1B4B" />
      <circle cx="335" cy="148" r="2.5" fill="#1E1B4B" />
      <path d="M316,164 C321,170 330,170 334,164" fill="none" stroke="#1E1B4B" strokeWidth="2.3" strokeLinecap="round" />

      {/* Headphones */}
      <path d="M300,136 C300,105 358,105 358,136" fill="none" stroke="#475569" strokeWidth="5" strokeLinecap="round" />
      <rect x="346" y="136" width="16" height="26" rx="8" fill="#64748B" stroke="#1E1B4B" strokeWidth="2.2" />

      {/* Student Arm reaching to laptop */}
      <path
        d="M362,235 C375,265 362,295 330,300 L265,302 C258,302 256,312 264,314 L345,314 C378,314 392,285 382,245"
        fill="#A855F7"
        stroke="#1E1B4B"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <circle cx="258" cy="307" r="7" fill="#FDE68A" stroke="#1E1B4B" strokeWidth="2.2" />

      {/* Laptop */}
      <polygon points="150,225 245,225 260,312 165,312" fill="#E2E8F0" stroke="#1E1B4B" strokeWidth="2.5" strokeLinejoin="round" />
      <circle cx="204" cy="268" r="7" fill="#FFFFFF" stroke="#1E1B4B" strokeWidth="2" />
      <path d="M162,312 L285,312 C290,312 290,318 285,318 L162,318 Z" fill="#CBD5E1" stroke="#1E1B4B" strokeWidth="2.2" />

      {/* Notebook & Pencil on desk */}
      <polygon points="305,312 370,306 385,318 318,318" fill="#FFFFFF" stroke="#1E1B4B" strokeWidth="2.2" strokeLinejoin="round" />
      <line x1="88" y1="318" x2="435" y2="318" stroke="#1E1B4B" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
