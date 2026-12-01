import type { ReactNode } from "react";
import type { ProjectId } from "@/content/site";

/**
 * Built-in abstract visuals used while a project has no screenshot.
 * They are inline SVG: no extra requests, no image-optimizer config and they
 * adapt to the site palette. Replace them with real screenshots by setting
 * `image` in `src/content/site.ts`.
 */
export function ProjectVisual({ id }: { id: ProjectId }) {
  switch (id) {
    case "weather-nn":
      return <WeatherVisual />;
    case "draw-a-play":
      return <DrawPlayVisual />;
    case "experience-fitness":
      return <FitnessVisual />;
  }
}

const ACCENT = "#5eb9ae";
const LINE = "#26262c";
const LINE_SOFT = "#1e1e23";

function Base({ children, patternId }: { children: ReactNode; patternId: string }) {
  return (
    <svg
      viewBox="0 0 1200 750"
      className="h-full w-full"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <pattern id={patternId} width="40" height="40" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" fill="#ffffff" fillOpacity="0.06" />
        </pattern>
      </defs>
      <rect width="1200" height="750" fill="#0d0d10" />
      <rect width="1200" height="750" fill={`url(#${patternId})`} />
      {children}
    </svg>
  );
}

function WeatherVisual() {
  const series = "110,470 190,432 270,455 350,372 430,398 510,312 566,336";

  return (
    <Base patternId="weather-dots">
      <defs>
        <linearGradient id="weather-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={ACCENT} stopOpacity="0.18" />
          <stop offset="100%" stopColor={ACCENT} stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Weather time series */}
      <line x1="110" y1="240" x2="110" y2="560" stroke={LINE_SOFT} />
      <line x1="110" y1="560" x2="580" y2="560" stroke={LINE_SOFT} />
      {[320, 400, 480].map((y) => (
        <line
          key={y}
          x1="110"
          y1={y}
          x2="580"
          y2={y}
          stroke={LINE_SOFT}
          strokeDasharray="3 8"
        />
      ))}

      <polygon
        points={`110,560 ${series} 566,560`}
        fill="url(#weather-fade)"
      />
      <polyline
        points={series}
        fill="none"
        stroke={ACCENT}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="566" cy="336" r="4.5" fill={ACCENT} />
      <circle cx="566" cy="336" r="11" fill={ACCENT} fillOpacity="0.15" />

      {/* Neural network */}
      {[
        [720, 270],
        [720, 370],
        [720, 470],
        [720, 570],
      ].map(([x, y]) =>
        [
          [900, 220],
          [900, 320],
          [900, 420],
          [900, 520],
          [900, 620],
        ].map(([x2, y2]) => (
          <line key={`${x}-${y}-${x2}-${y2}`} x1={x} y1={y} x2={x2} y2={y2} stroke={LINE} />
        )),
      )}
      {[
        [900, 220],
        [900, 320],
        [900, 420],
        [900, 520],
        [900, 620],
      ].map(([x, y]) =>
        [
          [1080, 320],
          [1080, 420],
          [1080, 520],
        ].map(([x2, y2]) => (
          <line key={`${x}-${y}-${x2}-${y2}`} x1={x} y1={y} x2={x2} y2={y2} stroke={LINE} />
        )),
      )}

      {/* Accent path through the network */}
      <polyline
        points="720,370 900,420 1080,420"
        fill="none"
        stroke={ACCENT}
        strokeWidth="1.8"
        strokeOpacity="0.9"
      />

      {[
        [720, 270],
        [720, 370],
        [720, 470],
        [720, 570],
        [900, 220],
        [900, 320],
        [900, 520],
        [900, 620],
        [1080, 320],
        [1080, 520],
      ].map(([x, y]) => (
        <circle
          key={`n-${x}-${y}`}
          cx={x}
          cy={y}
          r="5.5"
          fill="#0d0d10"
          stroke="#3a3a42"
          strokeWidth="1.5"
        />
      ))}

      {[
        [900, 420],
        [1080, 420],
      ].map(([x, y]) => (
        <circle key={`a-${x}-${y}`} cx={x} cy={y} r="6.5" fill={ACCENT} />
      ))}
    </Base>
  );
}

function DrawPlayVisual() {
  return (
    <Base patternId="court-dots">
      <defs>
        <marker
          id="play-arrow"
          markerWidth="10"
          markerHeight="10"
          refX="7"
          refY="5"
          orient="auto"
        >
          <path d="M0,0 L10,5 L0,10 Z" fill={ACCENT} />
        </marker>
      </defs>

      {/* Court */}
      <rect
        x="150"
        y="120"
        width="900"
        height="560"
        rx="8"
        fill="none"
        stroke={LINE}
        strokeWidth="2"
      />
      {/* Paint / key */}
      <rect
        x="450"
        y="120"
        width="300"
        height="230"
        fill="none"
        stroke={LINE}
        strokeWidth="2"
      />
      <circle cx="600" cy="350" r="90" fill="none" stroke={LINE} strokeWidth="2" />
      {/* Backboard, hoop, three-point arc */}
      <line x1="540" y1="150" x2="660" y2="150" stroke="#3a3a42" strokeWidth="4" />
      <circle cx="600" cy="172" r="15" fill="none" stroke={ACCENT} strokeWidth="2.5" />
      <path
        d="M 186 680 A 414 414 0 0 1 1014 680"
        fill="none"
        stroke={LINE}
        strokeWidth="2"
      />

      {/* Play: arrows */}
      <path
        d="M 330 610 L 430 500 L 430 410"
        fill="none"
        stroke={ACCENT}
        strokeOpacity="0.85"
        strokeWidth="2"
        strokeDasharray="2 10"
        strokeLinecap="round"
        markerEnd="url(#play-arrow)"
      />
      <path
        d="M 870 300 L 760 380 L 700 330"
        fill="none"
        stroke={ACCENT}
        strokeOpacity="0.85"
        strokeWidth="2"
        strokeDasharray="2 10"
        strokeLinecap="round"
        markerEnd="url(#play-arrow)"
      />
      <path
        d="M 600 610 L 600 470"
        fill="none"
        stroke={ACCENT}
        strokeOpacity="0.5"
        strokeWidth="2"
        strokeDasharray="2 10"
        strokeLinecap="round"
        markerEnd="url(#play-arrow)"
      />

      {/* Players */}
      <g stroke="#8c8c95" strokeWidth="2.5" strokeLinecap="round">
        <path d="M 318 598 L 342 622 M 342 598 L 318 622" />
        <path d="M 858 288 L 882 312 M 882 288 L 858 312" />
      </g>
      <circle cx="430" cy="410" r="13" fill="none" stroke="#8c8c95" strokeWidth="2.5" />
      <circle cx="700" cy="330" r="13" fill="none" stroke="#8c8c95" strokeWidth="2.5" />
      <circle cx="600" cy="470" r="13" fill="none" stroke="#8c8c95" strokeWidth="2.5" />
    </Base>
  );
}

function FitnessVisual() {
  const ring = (r: number, progress: number, color: string, width: number) => {
    const circumference = 2 * Math.PI * r;
    return (
      <circle
        cx="380"
        cy="370"
        r={r}
        fill="none"
        stroke={color}
        strokeWidth={width}
        strokeLinecap="round"
        strokeDasharray={`${circumference * progress} ${circumference}`}
        transform="rotate(-90 380 370)"
      />
    );
  };

  const bars = [
    { x: 700, height: 170 },
    { x: 785, height: 250 },
    { x: 870, height: 130 },
    { x: 955, height: 310 },
    { x: 1040, height: 210 },
  ];

  return (
    <Base patternId="fitness-dots">
      {/* Activity rings */}
      {ring(140, 0.42, LINE, 16)}
      {ring(100, 0.68, "#33333a", 16)}
      {ring(60, 0.78, ACCENT, 16)}
      <circle cx="380" cy="370" r="6" fill={ACCENT} />

      {/* Baseline + guide */}
      <line x1="660" y1="620" x2="1130" y2="620" stroke={LINE} />
      <line
        x1="660"
        y1="360"
        x2="1130"
        y2="360"
        stroke={LINE_SOFT}
        strokeDasharray="3 10"
      />

      {/* Bars */}
      {bars.map((bar, index) => (
        <rect
          key={bar.x}
          x={bar.x}
          y={620 - bar.height}
          width="52"
          height={bar.height}
          rx="6"
          fill={index === 3 ? ACCENT : "#202027"}
          fillOpacity={index === 3 ? 0.75 : 1}
        />
      ))}
    </Base>
  );
}
