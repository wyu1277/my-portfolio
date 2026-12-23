import type { ReactNode } from "react";

// Turns plain text from Keystatic into paragraphs.
// Blank line = new paragraph, **words** = bold, [words](https://address) = link.
function inline(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\((?:https?:\/\/|\/)[^)\s]+\))/g).map((part, i) => {
    const bold = part.match(/^\*\*([^*]+)\*\*$/);
    if (bold) return <strong key={i}>{bold[1]}</strong>;
    const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    if (link) return <a key={i} href={link[2]}>{link[1]}</a>;
    return part;
  });
}

export default function RichText({ text, className }: { text?: string; className?: string }) {
  if (!text?.trim()) return null;
  return (
    <>
      {text
        .split(/\n\s*\n/)
        .filter((t) => t.trim())
        .map((t, i) => (
          <p key={i} className={className}>{inline(t.trim())}</p>
        ))}
    </>
  );
}
