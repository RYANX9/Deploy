import Link from "next/link";

export default function LegalPage({ title, updated = "December 10, 2026", intro, sections }) {
  return (
    <div className="c page-shell legal-page">
      <article className="legal-content">
        <h1 className="d">{title}</h1>
        <p className="s legal-updated">Last updated {updated}</p>
        <p className="page-intro">{intro}</p>
        {sections.map((section) => (
          <section className="legal-section" key={section.heading}>
            <h2>{section.heading}</h2>
            {section.paragraphs?.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
            {section.items && <ul>{section.items.map((item) => <li key={item}>{item}</li>)}</ul>}
          </section>
        ))}
        <p className="legal-note">These pages describe the intended operation of this independent educational website. The site owner should review them against the actual hosting, analytics, advertising, and contact arrangements before launch.</p>
        <p className="legal-back"><Link href="/">Back to Deploy</Link></p>
      </article>
    </div>
  );
}
