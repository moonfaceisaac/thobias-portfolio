// SectionBody.tsx
const URL_REGEX = /(https?:\/\/[^\s]+)/g;

function renderWithLinks(text: string) {
  const parts = text.split(URL_REGEX);
  return parts.map((part, idx) =>
    /^https?:\/\//.test(part) ? (
      <a
        key={idx}
        href={part}
        target="_blank"
        rel="noopener noreferrer"
        className="font-mono text-xs sm:text-sm underline decoration-dotted text-[#8F761D] hover:text-[#2D2825] break-all"
      >
        {part} ↗
      </a>
    ) : (
      part
    ),
  );
}

export default function SectionBody({ details }: { details?: string[] }) {
  if (!details?.length) return null;

  return (
    <div className="space-y-3 font-serif text-sm sm:text-base leading-relaxed text-[#332E2B]">
      {details.map((p, i) => (
        <p key={i}>{renderWithLinks(p)}</p>
      ))}
    </div>
  );
}
