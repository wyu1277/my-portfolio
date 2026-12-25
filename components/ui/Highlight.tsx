/** Shows **words** in the accent color. Used for headings written in Keystatic. */
export default function Highlight({ text }: { text: string }) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith("**") && part.length > 4 ? <span key={i} data-accent>{part.slice(2, -2)}</span> : part,
  );
}
