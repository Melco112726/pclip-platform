import Link from "next/link";

type Entry = { title: string; description: string; href: string; action: string };

export function FeatureCards({ heading, entries }: { heading: string; entries: Entry[] }) {
  return (
    <section className="feature-section">
      <h2 className="paper-heading">{heading}</h2>
      <ul className="feature-cards">
        {entries.map(({ title, description, href, action }) => (
          <li key={href}>
            <Link href={href} className="feature-card">
              <h3>{title}</h3>
              <p>{description}</p>
              <span className="feature-action">{action}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
