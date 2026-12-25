import Link from "next/link";
import { routeStations } from "../lib/route";

export default function RouteStrip({ current }) {
  return (
    <nav className="route-strip" aria-label="Where this page fits in a release">
      <div className="route-strip-track">
        <ol>
          {routeStations.map((station) => {
            const isCurrent = station.key === current;
            return (
              <li key={station.key} data-current={isCurrent} data-branch={Boolean(station.branch)}>
                {isCurrent ? (
                  <span className="route-strip-name" aria-current="step">
                    {station.name}
                  </span>
                ) : (
                  <Link className="route-strip-name draw-link" href={station.href}>
                    {station.name}
                  </Link>
                )}
                {isCurrent && <span className="route-strip-state">This page</span>}
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}
