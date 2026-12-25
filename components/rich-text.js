import Link from "next/link";
import { LINK } from "../lib/guides";

export default function RichText({ text }) {
  const parts = [];
  let last = 0;
  let key = 0;

  for (const match of text.matchAll(LINK)) {
    parts.push(text.slice(last, match.index));
    parts.push(
      <Link key={key++} className="prose-link" href={`/guides/${match[1]}`}>
        {match[2]}
      </Link>,
    );
    last = match.index + match[0].length;
  }

  parts.push(text.slice(last));
  return parts;
}
