import Link from "next/link";
import { routeStations } from "../lib/route";

export default function TransitMap() {
  return (
    <nav className="route-map" aria-label="Deployment route">
      <svg className="route-branch" viewBox="0 0 88 624" aria-hidden="true" focusable="false">
        <path pathLength="1" d="M22 136 L64 178 L64 302 L22 344" />
      </svg>
      <ol className="route-stops">
        {routeStations.map((station) => (
          <li key={station.key} className={station.branch ? "route-stop is-branch" : "route-stop"}>
            <Link href={station.href}>
              <span className="route-stop-name draw-link">{station.name}</span>
              <span className="route-stop-note">{station.note}</span>
            </Link>
          </li>
        ))}
      </ol>
    </nav>
  );
}
