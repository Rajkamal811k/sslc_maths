export function VerticalZipperDivider() {
  const teeth = Array.from({ length: 18 }, (_, i) => i);
  return (
    <div
      className="hidden lg:flex flex-col items-center justify-start pointer-events-none select-none z-20"
      aria-hidden="true"
    >
      {/* Chunky cream zipper pull tab */}
      <svg viewBox="0 0 64 90" className="w-14 h-20 -mt-2 drop-shadow-md">
        <rect x="20" y="6" width="24" height="22" rx="6" fill="#FFFDF5" stroke="#C85A27" strokeWidth="3" />
        <rect x="27" y="12" width="10" height="8" rx="3" fill="#C85A27" />
        <path
          d="M22,26 L42,26 L46,72 C46,80 39,84 32,84 C25,84 18,80 18,72 Z"
          fill="#FFFDF5"
          stroke="#C85A27"
          strokeWidth="3"
        />
        <rect x="28" y="42" width="8" height="26" rx="4" fill="#FFD66B" stroke="#C85A27" strokeWidth="2" />
      </svg>

      {/* Terracotta-brown zipper teeth */}
      <svg viewBox="0 0 40 420" className="w-9 h-[420px] -mt-3">
        {teeth.map((idx) => {
          const y = idx * 22 + 4;
          const isLeft = idx % 2 === 0;
          return (
            <rect
              key={idx}
              x={isLeft ? 4 : 18}
              y={y}
              width="18"
              height="10"
              rx="4"
              fill="#C85A27"
              stroke="#8F3B14"
              strokeWidth="1.5"
            />
          );
        })}
      </svg>
    </div>
  );
}

export function ZipperSpaceArt() {
  return (
    <svg
      viewBox="0 0 560 480"
      className="w-full h-full max-h-[500px] select-none"
      aria-label="Playful starry space filled with school and maths icons"
    >
      {/* Tiny white stars, dots & colorful confetti */}
      <circle cx="55" cy="48" r="3" fill="#FFFFFF" opacity="0.85" />
      <circle cx="145" cy="34" r="2.5" fill="#FFD66B" />
      <circle cx="290" cy="40" r="3" fill="#FFFFFF" opacity="0.7" />
      <circle cx="485" cy="60" r="3" fill="#38BDF8" />
      <circle cx="515" cy="185" r="2.5" fill="#FFFFFF" opacity="0.8" />
      <circle cx="70" cy="240" r="3" fill="#F472B6" />
      <circle cx="265" cy="235" r="2.5" fill="#FFFFFF" opacity="0.7" />
      <circle cx="470" cy="320" r="3" fill="#FFD66B" />
      <circle cx="120" cy="435" r="2.5" fill="#FFFFFF" opacity="0.8" />
      <circle cx="345" cy="445" r="3" fill="#34D399" />
      {/* Confetti */}
      <rect x="200" y="65" width="10" height="4" rx="2" fill="#F472B6" transform="rotate(25 200 65)" />
      <rect x="415" y="135" width="10" height="4" rx="2" fill="#34D399" transform="rotate(-20 415 135)" />
      <rect x="190" y="340" width="10" height="4" rx="2" fill="#FFD66B" transform="rotate(35 190 340)" />

      {/* 1. Ringed Planet (top-left) */}
      <g transform="translate(65, 65)">
        <circle cx="40" cy="35" r="26" fill="#F97316" />
        <ellipse cx="40" cy="35" rx="44" ry="11" fill="none" stroke="#FFD66B" strokeWidth="5" transform="rotate(-18 40 35)" />
      </g>

      {/* 2. Toy Robot (top-center) */}
      <g transform="translate(215, 55)">
        <line x1="32" y1="0" x2="32" y2="12" stroke="#FFD66B" strokeWidth="3" />
        <circle cx="32" cy="0" r="4" fill="#EF4444" />
        <rect x="12" y="12" width="40" height="30" rx="8" fill="#38BDF8" />
        <circle cx="24" cy="26" r="4" fill="#141D3D" />
        <circle cx="40" cy="26" r="4" fill="#141D3D" />
        <rect x="8" y="45" width="48" height="34" rx="8" fill="#60A5FA" />
        <rect x="20" y="54" width="24" height="14" rx="4" fill="#FFD66B" />
      </g>

      {/* 3. Clock (top-right) */}
      <g transform="translate(385, 50)">
        <circle cx="35" cy="35" r="30" fill="#FFFFFF" stroke="#EF4444" strokeWidth="5" />
        <line x1="35" y1="35" x2="35" y2="18" stroke="#141D3D" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="35" y1="35" x2="48" y2="35" stroke="#C85A27" strokeWidth="3" strokeLinecap="round" />
        <circle cx="35" cy="35" r="3.5" fill="#141D3D" />
      </g>

      {/* 4. Open Book (mid-left) */}
      <g transform="translate(45, 165)">
        <path d="M10,16 Q42,6 60,22 L60,72 Q42,58 10,68 Z" fill="#FFFDF5" stroke="#38BDF8" strokeWidth="3" />
        <path d="M110,16 Q78,6 60,22 L60,72 Q78,58 110,68 Z" fill="#FEF3C7" stroke="#38BDF8" strokeWidth="3" />
        <line x1="22" y1="30" x2="48" y2="32" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="22" y1="42" x2="48" y2="44" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="72" y1="32" x2="98" y2="30" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
      </g>

      {/* 5. Calculator (center) */}
      <g transform="translate(215, 175)">
        <rect x="0" y="0" width="76" height="96" rx="14" fill="#F8FAFC" />
        <rect x="10" y="10" width="56" height="24" rx="6" fill="#0F172A" />
        <text x="58" y="27" textAnchor="end" fill="#34D399" fontSize="13" fontFamily="monospace" fontWeight="bold">
          100%
        </text>
        <rect x="10" y="42" width="15" height="13" rx="4" fill="#CBD5E1" />
        <rect x="30" y="42" width="15" height="13" rx="4" fill="#CBD5E1" />
        <rect x="50" y="42" width="16" height="13" rx="4" fill="#F59E0B" />
        <rect x="10" y="60" width="15" height="13" rx="4" fill="#CBD5E1" />
        <rect x="30" y="60" width="15" height="13" rx="4" fill="#CBD5E1" />
        <rect x="50" y="60" width="16" height="28" rx="4" fill="#10B981" />
        <rect x="10" y="77" width="35" height="11" rx="4" fill="#CBD5E1" />
      </g>

      {/* 6. Paint Palette (mid-right) */}
      <g transform="translate(365, 165)">
        <path
          d="M45,10 C75,10 95,30 92,55 C90,74 70,82 55,74 C45,69 40,84 24,78 C6,72 4,45 15,28 C25,14 34,10 45,10 Z"
          fill="#FDE68A"
        />
        <circle cx="32" cy="30" r="6" fill="#EF4444" />
        <circle cx="52" cy="24" r="6" fill="#3B82F6" />
        <circle cx="72" cy="36" r="6" fill="#10B981" />
        <circle cx="68" cy="56" r="6" fill="#A855F7" />
        <circle cx="32" cy="56" r="7" fill="#141D3D" />
      </g>

      {/* 7. Magnifying Glass (lower-left) */}
      <g transform="translate(55, 290)">
        <circle cx="32" cy="32" r="24" fill="#BAE6FD" fillOpacity="0.35" stroke="#FFD66B" strokeWidth="6" />
        <line x1="50" y1="50" x2="72" y2="72" stroke="#C85A27" strokeWidth="8" strokeLinecap="round" />
      </g>

      {/* 8. Pencil (diagonal) */}
      <g transform="translate(175, 310) rotate(-25)">
        <rect x="0" y="0" width="70" height="14" rx="3" fill="#FFD66B" />
        <polygon points="70,0 86,7 70,14" fill="#FDE68A" />
        <polygon points="80,4.5 86,7 80,9.5" fill="#141D3D" />
        <rect x="-10" y="0" width="12" height="14" rx="3" fill="#FB7185" />
      </g>

      {/* 9. Toy Train (bottom-center) */}
      <g transform="translate(260, 345)">
        <rect x="12" y="18" width="64" height="32" rx="6" fill="#EF4444" />
        <rect x="46" y="4" width="28" height="22" rx="4" fill="#38BDF8" />
        <rect x="18" y="6" width="10" height="14" rx="2" fill="#FFD66B" />
        <circle cx="24" cy="52" r="9" fill="#FFD66B" stroke="#141D3D" strokeWidth="3" />
        <circle cx="48" cy="52" r="9" fill="#FFD66B" stroke="#141D3D" strokeWidth="3" />
        <circle cx="68" cy="52" r="9" fill="#FFD66B" stroke="#141D3D" strokeWidth="3" />
      </g>

      {/* 10. Potted Plant (bottom-left) */}
      <g transform="translate(55, 385)">
        <polygon points="14,34 46,34 40,62 20,62" fill="#C85A27" />
        <ellipse cx="22" cy="22" rx="10" ry="16" fill="#34D399" transform="rotate(-25 22 22)" />
        <ellipse cx="38" cy="22" rx="10" ry="16" fill="#10B981" transform="rotate(25 38 22)" />
      </g>

      {/* 11. Ladybug (mid-right lower) */}
      <g transform="translate(425, 275)">
        <circle cx="22" cy="24" r="16" fill="#EF4444" />
        <path d="M12,12 Q22,4 32,12 Z" fill="#141D3D" />
        <line x1="22" y1="12" x2="22" y2="40" stroke="#141D3D" strokeWidth="2.5" />
        <circle cx="15" cy="22" r="2.5" fill="#141D3D" />
        <circle cx="29" cy="26" r="2.5" fill="#141D3D" />
      </g>

      {/* 12. Flower (bottom-right) */}
      <g transform="translate(415, 370)">
        <line x1="30" y1="30" x2="30" y2="70" stroke="#34D399" strokeWidth="4" strokeLinecap="round" />
        <circle cx="30" cy="14" r="10" fill="#F472B6" />
        <circle cx="44" cy="24" r="10" fill="#F472B6" />
        <circle cx="38" cy="40" r="10" fill="#F472B6" />
        <circle cx="22" cy="40" r="10" fill="#F472B6" />
        <circle cx="16" cy="24" r="10" fill="#F472B6" />
        <circle cx="30" cy="28" r="9" fill="#FFD66B" />
      </g>
    </svg>
  );
}
