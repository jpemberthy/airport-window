import { ArrowUpRight, Plane } from 'lucide-react';
import { airport } from '@/lib/airport';
import { flightName } from '@/lib/flight-story';
import { localMeters } from '@/lib/geo';
import type { AircraftTrack } from '@/lib/types';

export function RegionalTraffic({
  aircraft,
  onSelect,
}: {
  aircraft: AircraftTrack[];
  onSelect?: (id: string) => void;
}) {
  const reports = aircraft
    .map((flight) => {
      // Wrap across the date line before projecting the local, north-up view.
      const longitude =
        airport.center.lon +
        (((flight.lon - airport.center.lon + 540) % 360) - 180);
      const [east, north] = localMeters(longitude, flight.lat);
      return {
        flight,
        east: east / 1852,
        north: north / 1852,
        distance: Math.hypot(east, north) / 1852,
      };
    })
    .sort(
      (a, b) =>
        a.distance - b.distance || a.flight.id.localeCompare(b.flight.id),
    );
  const radius = Math.max(
    airport.radiusNm,
    ...reports.map((r) => Math.ceil(r.distance)),
  );
  const scale = 88 / radius;

  return (
    <section
      className={
        onSelect ? 'regional-traffic' : 'regional-traffic regional-inset'
      }
      aria-label="Regional traffic"
    >
      <div className="regional-scope">
        <svg
          viewBox="-108 -108 216 216"
          aria-label={`Positions of ${reports.length} aircraft around ${airport.iata}, north up, ${radius} nautical mile radius`}
        >
          <g className="regional-grid" fill="none">
            <circle r="88" />
            <circle r="44" />
            <path d="M-88 0H88 M0 -88V88" strokeDasharray="2 4" />
          </g>
          <text y="-95" textAnchor="middle">
            N
          </text>
          <circle r="2.4" className="regional-center" />
          <text x="4" y="12">
            {airport.iata}
          </text>
          {reports.map(({ flight, east, north }) => (
            <g
              key={flight.id}
              data-aircraft={flight.id}
              transform={`translate(${east * scale},${-north * scale})`}
              className={
                flight.onGround ? 'regional-ground' : 'regional-aircraft'
              }
            >
              <title>{flightName(flight)}</title>
              {flight.heading === null ? (
                <circle
                  r="4.25"
                  fill="currentColor"
                  stroke="#091827"
                  strokeWidth="1.2"
                />
              ) : (
                <g transform={`rotate(${flight.heading - 45})`}>
                  <Plane
                    x="-7.5"
                    y="-7.5"
                    width="15"
                    height="15"
                    strokeWidth="1.8"
                    fill="currentColor"
                  />
                </g>
              )}
            </g>
          ))}
        </svg>
      </div>
      <div className="regional-readout">
        <h2>Regional traffic</h2>
        <p>
          {reports.length} aircraft · {radius} NM around {airport.iata}
        </p>
        {onSelect && (
          <ul aria-label="Reported aircraft">
            {reports.map(({ flight, distance }) => (
              <li key={flight.id}>
                <button
                  onClick={() => onSelect(flight.id)}
                  aria-label={`Details for ${flightName(flight)}`}
                >
                  <strong>
                    {flight.callsign ||
                      flight.registration ||
                      flight.id.toUpperCase()}
                  </strong>
                  <span>
                    {flight.onGround
                      ? 'On ground'
                      : flight.altitudeFt === null
                        ? 'Altitude unknown'
                        : `${Math.round(flight.altitudeFt).toLocaleString()} ft`}{' '}
                    · {distance.toFixed(1)} NM
                  </span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
