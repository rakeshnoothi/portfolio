export function ArchitectureDiagram() {
  return (
    <svg className="architecture-diagram" viewBox="0 0 360 236" role="img" aria-label="Go backend and real-time data architecture diagram">
      <defs>
        <linearGradient id="flow" x1="0" x2="1">
          <stop offset="0" stopColor="var(--green)" />
          <stop offset="1" stopColor="var(--cyan)" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="url(#flow)" strokeWidth="1.5" opacity=".8">
        <path d="M92 54h44v30m0 0h38m-38 0v46m0-46h72m-72 46H82m92 0h65m-65 0v35m0-35v-15" />
        <path d="M92 54h18m64 30h43m-47 46h34m-67 0v30" strokeDasharray="4 5" />
      </g>
      <g className="diagram-node">
        <rect x="17" y="34" width="76" height="43" rx="7" />
        <text x="55" y="52" textAnchor="middle">GO API</text>
        <text x="55" y="66" textAnchor="middle" className="diagram-small">Fiber · REST</text>
        <rect x="136" y="67" width="78" height="40" rx="7" />
        <text x="175" y="85" textAnchor="middle">KAFKA</text>
        <text x="175" y="99" textAnchor="middle" className="diagram-small">event stream</text>
        <rect x="244" y="34" width="94" height="43" rx="7" />
        <text x="291" y="52" textAnchor="middle">POSTGRES</text>
        <text x="291" y="66" textAnchor="middle" className="diagram-small">PostGIS</text>
        <rect x="17" y="124" width="76" height="43" rx="7" />
        <text x="55" y="142" textAnchor="middle">REDIS</text>
        <text x="55" y="156" textAnchor="middle" className="diagram-small">live location</text>
        <rect x="136" y="163" width="78" height="43" rx="7" />
        <text x="175" y="181" textAnchor="middle">WORKERS</text>
        <text x="175" y="195" textAnchor="middle" className="diagram-small">Go routines</text>
        <rect x="244" y="124" width="94" height="43" rx="7" />
        <text x="291" y="142" textAnchor="middle">PROMETHEUS</text>
        <text x="291" y="156" textAnchor="middle" className="diagram-small">monitoring</text>
      </g>
      <circle cx="136" cy="84" r="3" fill="var(--green)" />
      <circle cx="175" cy="130" r="3" fill="var(--cyan)" />
    </svg>
  );
}
