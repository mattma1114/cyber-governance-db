import type { ReactNode } from "react";

const markdownLink = /\[([^\]\n]+)\]\((https?:\/\/(?:[^\s()<>]+|\([^()\s]*\))+)(?:\s+"[^"\n]*")?\)/gi;

export function ArchiveParagraph({ text }: { text: string }) {
  if (!text.includes("](")) return <>{text}</>;
  const parts: ReactNode[] = [];
  let start = 0;
  for (const match of Array.from(text.matchAll(markdownLink))) {
    const pos = match.index!;
    parts.push(text.slice(start, pos));
    parts.push(<a key={pos} href={match[2]} target="_blank" rel="noreferrer" className="text-primary underline">{match[1]}</a>);
    start = pos + match[0].length;
  }
  parts.push(text.slice(start));
  return <>{parts}</>;
}
