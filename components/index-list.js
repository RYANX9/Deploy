import Link from "next/link";

export default function IndexList({ items }) {
  return (
    <ul className="index-list">
      {items.map((item) => (
        <li key={item.href}>
          <Link className="index-row" href={item.href}>
            <span className="index-row-main">
              <span className="index-row-title draw-link">{item.title}</span>
              {item.description && <span className="index-row-desc">{item.description}</span>}
            </span>
            {item.meta && <span className="index-row-meta">{item.meta}</span>}
          </Link>
        </li>
      ))}
    </ul>
  );
}
