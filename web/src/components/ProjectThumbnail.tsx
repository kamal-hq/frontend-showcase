import type { Project } from "../types/archive";

function renderScene(project: Project, accent: string) {
  const low = project.title.toLowerCase();

  // Games
  if (low.includes("fighting")) {
    return (
      <svg viewBox="0 0 280 150" className="thumb-svg" aria-hidden="true">
        <rect x="20" y="18" width="102" height="10" rx="2" fill="#18202c" stroke="#304057" />
        <rect x="22" y="20" width="76" height="6" rx="1" fill="#38bdf8" />
        <rect x="130" y="14" width="20" height="18" rx="3" fill="#11161f" stroke={accent} />
        <text x="140" y="26" textAnchor="middle" fill="#fff" fontSize="8" fontFamily="monospace">60</text>
        <rect x="158" y="18" width="102" height="10" rx="2" fill="#18202c" stroke="#304057" />
        <rect x="160" y="20" width="64" height="6" rx="1" fill={accent} />
        <g strokeLinecap="round" strokeLinejoin="round">
          <circle cx="88" cy="68" r="10" fill="#1d2b3a" stroke="#38bdf8" strokeWidth="2" />
          <path d="M88 78V106M88 88L108 82M88 88L74 96M88 106L78 124M88 106L98 124" stroke="#38bdf8" strokeWidth="3" />
          <line x1="108" y1="82" x2="128" y2="70" stroke="#e2f4ff" strokeWidth="2.5" />
          <circle cx="192" cy="68" r="10" fill="#2b1917" stroke={accent} strokeWidth="2" />
          <path d="M192 78V106M192 88L172 82M192 88L206 96M192 106L182 124M192 106L202 124" stroke={accent} strokeWidth="3" />
          <line x1="172" y1="82" x2="152" y2="72" stroke="#ffd2c2" strokeWidth="2.5" />
          <circle cx="140" cy="74" r="6" fill={accent} opacity="0.28" />
        </g>
        <line x1="20" y1="128" x2="260" y2="128" stroke="#2c3543" strokeWidth="2" />
      </svg>
    );
  }

  if (low.includes("tic-tac")) {
    return (
      <svg viewBox="0 0 280 150" className="thumb-svg" aria-hidden="true">
        <g stroke="#2a3545" strokeWidth="2">
          <line x1="115" y1="24" x2="115" y2="126" />
          <line x1="165" y1="24" x2="165" y2="126" />
          <line x1="72" y1="58" x2="208" y2="58" />
          <line x1="72" y1="92" x2="208" y2="92" />
        </g>
        {[
          [93, 41],
          [140, 75],
          [187, 109],
        ].map(([cx, cy], idx) => (
          <g key={idx} stroke={accent} strokeWidth="3" strokeLinecap="round">
            <line x1={cx - 10} y1={cy - 9} x2={cx + 10} y2={cy + 9} />
            <line x1={cx + 10} y1={cy - 9} x2={cx - 10} y2={cy + 9} />
          </g>
        ))}
        <circle cx="140" cy="41" r="10" fill="none" stroke="#57b8ff" strokeWidth="2.5" />
        <circle cx="93" cy="109" r="10" fill="none" stroke="#57b8ff" strokeWidth="2.5" />
        <line x1="80" y1="29" x2="200" y2="121" stroke={accent} strokeWidth="1.8" strokeDasharray="4 3" opacity="0.85" />
      </svg>
    );
  }

  if (low.includes("rock paper")) {
    return (
      <svg viewBox="0 0 280 150" className="thumb-svg" aria-hidden="true">
        <circle cx="72" cy="68" r="24" fill="#131820" stroke={accent} strokeWidth="2" />
        <text x="72" y="72" textAnchor="middle" fill="#f8fafc" fontSize="10" fontFamily="monospace" fontWeight="700">ROCK</text>
        <circle cx="140" cy="68" r="24" fill="#131820" stroke="#57b8ff" strokeWidth="2" />
        <text x="140" y="72" textAnchor="middle" fill="#f8fafc" fontSize="9.5" fontFamily="monospace" fontWeight="700">PAPER</text>
        <circle cx="208" cy="68" r="24" fill="#131820" stroke="#facc15" strokeWidth="2" />
        <text x="208" y="72" textAnchor="middle" fill="#f8fafc" fontSize="8.5" fontFamily="monospace" fontWeight="700">SCISSORS</text>
        <rect x="86" y="108" width="108" height="18" rx="4" fill="#10151d" stroke="#293241" />
        <text x="140" y="120" textAnchor="middle" fill={accent} fontSize="8" fontFamily="monospace">YOU 3 : CPU 1</text>
      </svg>
    );
  }

  if (low.includes("number guessing")) {
    return (
      <svg viewBox="0 0 280 150" className="thumb-svg" aria-hidden="true">
        <circle cx="140" cy="62" r="34" fill="#111621" stroke={accent} strokeWidth="2.2" />
        <circle cx="140" cy="62" r="24" fill="none" stroke="#2d3a4f" strokeDasharray="4 3" />
        <text x="140" y="69" textAnchor="middle" fill="#fff" fontSize="22" fontFamily="monospace" fontWeight="700">?</text>
        <rect x="65" y="108" width="150" height="8" rx="4" fill="#182130" />
        <rect x="65" y="108" width="108" height="8" rx="4" fill={accent} />
        <text x="140" y="130" textAnchor="middle" fill="#8fa3bf" fontSize="8" fontFamily="monospace">HOT / COLD RADAR · 1–100</text>
      </svg>
    );
  }

  // JS Apps
  if (low.includes("playground") || low.includes("eloquent")) {
    return (
      <svg viewBox="0 0 280 150" className="thumb-svg" aria-hidden="true">
        <rect x="30" y="24" width="112" height="102" rx="6" fill="#0d121b" stroke="#2b384d" />
        <rect x="148" y="24" width="102" height="102" rx="6" fill="#080c12" stroke={accent} strokeOpacity="0.65" />
        <rect x="40" y="40" width="44" height="6" rx="2" fill={accent} />
        <rect x="40" y="54" width="76" height="6" rx="2" fill="#38bdf8" opacity="0.7" />
        <rect x="40" y="68" width="84" height="6" rx="2" fill="#475569" />
        <rect x="40" y="82" width="60" height="6" rx="2" fill="#475569" />
        <rect x="40" y="102" width="46" height="14" rx="3" fill="#22c55e" />
        <text x="160" y="48" fill="#4ade80" fontSize="10" fontFamily="monospace">&gt; #</text>
        <text x="160" y="64" fill="#4ade80" fontSize="10" fontFamily="monospace">&gt; ##</text>
        <text x="160" y="80" fill="#4ade80" fontSize="10" fontFamily="monospace">&gt; ###</text>
        <text x="160" y="106" fill="#94a3b8" fontSize="8" fontFamily="monospace">Ran in 0.4ms</text>
      </svg>
    );
  }

  if (low.includes("currency")) {
    return (
      <svg viewBox="0 0 280 150" className="thumb-svg" aria-hidden="true">
        <rect x="44" y="32" width="192" height="86" rx="8" fill="#111621" stroke="#283549" />
        <text x="64" y="62" fill="#f8fafc" fontSize="14" fontFamily="monospace" fontWeight="700">USD ⇄ PKR</text>
        <polyline points="58,98 92,86 124,92 158,74 190,78 218,58" fill="none" stroke={accent} strokeWidth="2.5" />
        <circle cx="218" cy="58" r="3.5" fill={accent} />
      </svg>
    );
  }

  if (low.includes("clash of clans")) {
    return (
      <svg viewBox="0 0 280 150" className="thumb-svg" aria-hidden="true">
        <rect x="64" y="24" width="152" height="102" rx="10" fill="#172033" stroke="#fcba3f" strokeWidth="2" />
        <rect x="78" y="38" width="54" height="72" rx="6" fill="#0d1626" stroke="#38bdf8" />
        <polygon points="105,50 120,76 90,76" fill="#38bdf8" opacity="0.85" />
        <rect x="144" y="42" width="56" height="8" rx="2" fill="#fcba3f" />
        <rect x="144" y="60" width="46" height="6" rx="2" fill="#475569" />
        <rect x="144" y="74" width="52" height="6" rx="2" fill="#475569" />
        <rect x="144" y="92" width="40" height="12" rx="3" fill={accent} opacity="0.85" />
      </svg>
    );
  }

  if (low.includes("dark / light")) {
    return (
      <svg viewBox="0 0 280 150" className="thumb-svg" aria-hidden="true">
        <rect x="44" y="28" width="96" height="94" rx="8" fill="#f4f6f8" />
        <rect x="140" y="28" width="96" height="94" rx="8" fill="#101520" stroke="#2c394d" />
        <circle cx="92" cy="75" r="16" fill="#f59e0b" />
        <path d="M192 61a14 14 0 1 0 14 14 11 11 0 0 1-14-14Z" fill={accent} />
      </svg>
    );
  }

  if (low.includes("calculator")) {
    return (
      <svg viewBox="0 0 280 150" className="thumb-svg" aria-hidden="true">
        <rect x="96" y="18" width="88" height="114" rx="8" fill="#121721" stroke="#2f3c4e" strokeWidth="2" />
        <rect x="105" y="27" width="70" height="22" rx="3" fill="#090d14" stroke="#243144" />
        <text x="169" y="42" textAnchor="end" fill={accent} fontSize="11" fontFamily="monospace">1,024</text>
        {Array.from({ length: 12 }, (_, idx) => {
          const col = idx % 4;
          const row = Math.floor(idx / 4);
          return (
            <rect
              key={idx}
              x={106 + col * 18}
              y={57 + row * 21}
              width="14"
              height="15"
              rx="3"
              fill={idx === 11 ? accent : idx % 4 === 3 ? "#f59e0b" : "#1c2535"}
            />
          );
        })}
      </svg>
    );
  }

  // UI Components
  if (low.includes("solar system")) {
    return (
      <svg viewBox="0 0 280 150" className="thumb-svg" aria-hidden="true">
        <circle cx="140" cy="75" r="56" fill="none" stroke="#283548" strokeDasharray="3 3" />
        <circle cx="140" cy="75" r="38" fill="none" stroke="#2f4259" strokeDasharray="3 3" />
        <circle cx="140" cy="75" r="22" fill="none" stroke="#364c66" strokeDasharray="3 3" />
        <circle cx="140" cy="75" r="11" fill="#fbbf24" />
        <circle cx="161" cy="70" r="3.5" fill="#d97706" />
        <circle cx="115" cy="46" r="5" fill="#38bdf8" />
        <circle cx="187" cy="45" r="6" fill="#e5c687" />
        <ellipse cx="187" cy="45" rx="12" ry="4" fill="none" stroke="#e5c687" strokeWidth="1.5" transform="rotate(-20 187 45)" />
        <circle cx="90" cy="100" r="4.5" fill="#4f7cff" />
      </svg>
    );
  }

  if (low.includes("auth ui")) {
    return (
      <svg viewBox="0 0 280 150" className="thumb-svg" aria-hidden="true">
        <rect x="44" y="24" width="192" height="102" rx="10" fill="#111622" stroke="#2e3b4e" />
        <path d="M148 24H226A10 10 0 0 1 236 34V116A10 10 0 0 1 226 126H148Q126 75 148 24Z" fill={accent} opacity="0.22" stroke={accent} strokeOpacity="0.65" />
        <rect x="60" y="42" width="54" height="9" rx="2" fill="#f1f5f9" />
        <rect x="60" y="60" width="66" height="12" rx="3" fill="#1d2738" />
        <rect x="60" y="78" width="66" height="12" rx="3" fill="#1d2738" />
        <rect x="60" y="98" width="44" height="14" rx="7" fill={accent} />
        <rect x="164" y="66" width="52" height="8" rx="2" fill="#f8fafc" />
        <rect x="170" y="84" width="40" height="12" rx="6" fill="none" stroke="#fff" />
      </svg>
    );
  }

  if (low.includes("e-commerce")) {
    return (
      <svg viewBox="0 0 280 150" className="thumb-svg" aria-hidden="true">
        <rect x="34" y="20" width="212" height="110" rx="8" fill="#10151f" stroke="#2a3547" />
        <rect x="34" y="20" width="212" height="20" rx="6" fill="#182230" />
        <rect x="76" y="25" width="128" height="10" rx="3" fill="#0d121a" stroke="#febd68" />
        <rect x="44" y="48" width="44" height="34" rx="4" fill="#192334" />
        <rect x="94" y="48" width="44" height="34" rx="4" fill="#192334" />
        <rect x="144" y="48" width="44" height="34" rx="4" fill="#192334" />
        <rect x="194" y="48" width="42" height="34" rx="4" fill={accent} opacity="0.28" stroke={accent} />
        <rect x="44" y="90" width="192" height="28" rx="4" fill="#151d2b" />
      </svg>
    );
  }

  if (low.includes("404")) {
    return (
      <svg viewBox="0 0 280 150" className="thumb-svg" aria-hidden="true">
        <rect x="52" y="24" width="176" height="102" rx="8" fill="#101521" stroke="#293548" />
        <text x="140" y="76" textAnchor="middle" fill={accent} fontSize="34" fontFamily="monospace" fontWeight="700">404</text>
        <rect x="98" y="92" width="84" height="16" rx="8" fill="#38bdf8" opacity="0.85" />
      </svg>
    );
  }

  if (low.includes("palette")) {
    return (
      <svg viewBox="0 0 280 150" className="thumb-svg" aria-hidden="true">
        <rect x="44" y="34" width="32" height="82" rx="4" fill="#ff8c42" />
        <rect x="84" y="34" width="32" height="82" rx="4" fill="#57b8ff" />
        <rect x="124" y="34" width="32" height="82" rx="4" fill="#b9ff66" />
        <rect x="164" y="34" width="32" height="82" rx="4" fill="#ee8dff" />
        <rect x="204" y="34" width="32" height="82" rx="4" fill={accent} />
      </svg>
    );
  }

  // Classic CSS Page Layouts
  return (
    <svg viewBox="0 0 280 150" className="thumb-svg" aria-hidden="true">
      <rect x="44" y="24" width="192" height="18" rx="3" fill="#141a24" stroke={accent} strokeOpacity="0.75" />
      <rect x="44" y="50" width="58" height="76" rx="3" fill="#10151e" stroke="#2c3545" />
      <rect x="110" y="50" width="126" height="44" rx="3" fill="#121923" stroke="#2c3545" />
      <rect x="110" y="102" width="60" height="24" rx="3" fill={accent} opacity="0.25" stroke={accent} />
      <rect x="176" y="102" width="60" height="24" rx="3" fill="#10151e" stroke="#2c3545" />
    </svg>
  );
}

export function ProjectThumbnail({ project, accent }: { project: Project; accent: string }) {
  return <div className="thumb-wrap">{renderScene(project, accent)}</div>;
}
