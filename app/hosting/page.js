import Link from "next/link";
import Ad from "../Ad";
import { guides } from "../../lib/guides";
export const metadata = { title: "Next.js hosting guides", description: "Where to host a Next.js site, and how to move it later.", alternates: { canonical: "/hosting" } };
const Row = ({ g }) => <Link href={`/guides/${g.slug}`} className="row"><span className="b">{g.title}</span><span className="s">{g.minutes} min</span></Link>;
export default function Hosting() {
  const list = guides.filter((g) => g.category === "hosting");
  return (
    <>
      <section className="c" style={{ paddingTop: 64, paddingBottom: 48 }}>
        <h1 className="d">Hosting</h1>
        <p className="p" style={{ marginTop: 16, maxWidth: 520 }}>Where to host a Next.js site, and how to move it later.</p>
      </section>
      <section className="c">
        <div className="list">{list.slice(0, 1).map((g) => <Row key={g.slug} g={g} />)}</div>
        <div className="page-ad-slot"><Ad h={100} /></div>
        <div className="list">{list.slice(1).map((g) => <Row key={g.slug} g={g} />)}</div>
        <div className="page-ad-slot"><Ad h={100} /></div>
      </section>
    </>
  );
}
