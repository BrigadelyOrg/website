/** A headline with one phrase in brand green (if the phrase appears in it). */
export default function Emphasis({ text, emphasis, className = "text-primary" }: { text: string; emphasis?: string | null; className?: string }) {
  const at = emphasis ? text.indexOf(emphasis) : -1;
  if (!emphasis || at < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      <span className={className}>{emphasis}</span>
      {text.slice(at + emphasis.length)}
    </>
  );
}
