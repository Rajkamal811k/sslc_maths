import katex from "katex";

export function MathText({ text, className = "" }) {
  if (!text) return null;
  const parts = String(text).split(/(\$[^$]+\$)/g);

  return (
    <span className={`break-words leading-relaxed ${className}`}>
      {parts.map((part, idx) => {
        if (part.startsWith("$") && part.endsWith("$") && part.length > 2) {
          const tex = part.slice(1, -1);
          try {
            const html = katex.renderToString(tex, {
              throwOnError: false,
              displayMode: false,
            });
            return (
              <span
                key={idx}
                className="inline-block align-middle max-w-full overflow-x-auto"
                dangerouslySetInnerHTML={{ __html: html }}
              />
            );
          } catch {
            return <span key={idx}>{part}</span>;
          }
        }
        return <span key={idx}>{part}</span>;
      })}
    </span>
  );
}
