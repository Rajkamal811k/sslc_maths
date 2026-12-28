import { useState } from "react";

export function Avatar({ src, name, size = "lg" }) {
  const [imgError, setImgError] = useState(false);
  const initial = (name || "S").trim()[0]?.toUpperCase() || "S";

  const sizeClasses =
    size === "sm"
      ? "h-9 w-9 text-sm rounded-xl"
      : "h-16 w-16 text-2xl rounded-2xl";

  if (src && !imgError) {
    return (
      <img
        src={src}
        alt={name || "Student"}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className={`${sizeClasses} object-cover border-2 border-white/80 shadow-md bg-white`}
      />
    );
  }

  return (
    <div
      className={`${sizeClasses} bg-gradient-to-br from-amber-400 via-orange-400 to-rose-500 text-white font-black flex items-center justify-center border-2 border-white/80 shadow-md select-none`}
      aria-label={name || "Student"}
    >
      {initial}
    </div>
  );
}
