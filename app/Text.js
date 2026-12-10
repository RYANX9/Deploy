import Link from "next/link";
import { LINK } from "../lib/guides";
// Turns [[slug|anchor text]] into an internal link with descriptive anchor text.
export default function T({ text }) {
  const out = []; let last = 0, k = 0;
  for (const m of text.matchAll(LINK)) {
    out.push(text.slice(last, m.index));
    out.push(<Link key={k++} href={`/guides/${m[1]}`} style={{ textDecoration: "underline" }}>{m[2]}</Link>);
    last = m.index + m[0].length;
  }
  out.push(text.slice(last));
  return out;
}
