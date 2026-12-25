import Link from "next/link";

export default function LegalPage({ title, updated = "December 10, 2026", intro, sections }) {
  return (
    <>
      <div className="container page-header">
        <h1 className="page-title">{title}</h1>
        <p className="page-meta">
          <span>Last updated {updated}</span>
        </p>
        <p className="lead">{intro}</p>
      </div>
      <article className="container prose-page legal-content">
        {sections.map((section) => (
          <section key={section.heading} className="legal-section">
            <h2>{section.heading}</h2>
            {section.paragraphs?.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
            {section.items && (
              <ul>
                {section.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
        <p className="legal-note">
          These pages describe the intended operation of this independent educational website. The site owner should review them against the actual hosting, analytics, advertising, and contact arrangements before launch.
        </p>
        <p>
          <Link className="text-link draw-link" href="/">
            Back to Deploy
          </Link>
        </p>
      </article>
    </>
  );
}
