interface FacilitySchematicProps {
  type: 'changing' | 'lockers' | 'hydration' | 'parking';
}

export function FacilitySchematic({ type }: FacilitySchematicProps) {
  return (
    <div className="relative w-full h-full bg-[#111114] border border-zinc-800/80 overflow-hidden flex items-center justify-center p-6">
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {type === 'changing' && (
        <svg viewBox="0 0 360 220" className="relative z-10 w-full max-w-[320px] text-zinc-300" aria-hidden="true">
          <rect x="20" y="24" width="320" height="172" rx="4" fill="none" stroke="#3F3F46" strokeWidth="1.5" />
          <line x1="130" y1="24" x2="130" y2="196" stroke="#3F3F46" strokeWidth="1.5" />
          <line x1="240" y1="24" x2="240" y2="196" stroke="#3F3F46" strokeWidth="1.5" />
          <rect x="38" y="44" width="74" height="54" rx="2" fill="#18181B" stroke="#F97316" strokeWidth="1.2" />
          <rect x="38" y="114" width="74" height="62" rx="2" fill="#18181B" stroke="#52525B" strokeWidth="1" />
          <rect x="148" y="44" width="74" height="132" rx="2" fill="#18181B" stroke="#52525B" strokeWidth="1" />
          <circle cx="290" cy="80" r="24" fill="none" stroke="#F97316" strokeWidth="1.5" />
          <path d="M276 80h28M290 66v28" stroke="#F97316" strokeWidth="1" opacity="0.6" />
          <rect x="256" y="128" width="68" height="48" rx="2" fill="#18181B" stroke="#52525B" strokeWidth="1" />
          <text x="75" y="75" textAnchor="middle" fill="#F97316" fontSize="9" fontFamily="monospace">SHOWER 01</text>
          <text x="185" y="113" textAnchor="middle" fill="#A1A1AA" fontSize="9" fontFamily="monospace">GROOMING BAY</text>
          <text x="290" y="156" textAnchor="middle" fill="#A1A1AA" fontSize="9" fontFamily="monospace">BENCH SUITE</text>
        </svg>
      )}

      {type === 'lockers' && (
        <svg viewBox="0 0 360 220" className="relative z-10 w-full max-w-[320px]" aria-hidden="true">
          {[0, 1, 2, 3, 4].map((col) => {
            const x = 32 + col * 60;
            return (
              <g key={col}>
                <rect
                  x={x}
                  y="32"
                  width="52"
                  height="74"
                  rx="2"
                  fill="#18181B"
                  stroke={col === 2 ? '#F97316' : '#3F3F46'}
                  strokeWidth="1.3"
                />
                <rect
                  x={x}
                  y="114"
                  width="52"
                  height="74"
                  rx="2"
                  fill="#18181B"
                  stroke="#3F3F46"
                  strokeWidth="1.3"
                />
                <line x1={x + 12} y1="46" x2={x + 40} y2="46" stroke="#52525B" strokeWidth="2" />
                <line x1={x + 12} y1="53" x2={x + 40} y2="53" stroke="#52525B" strokeWidth="2" />
                <circle cx={x + 41} cy="72" r="3" fill={col === 2 ? '#F97316' : '#71717A'} />
                <circle cx={x + 41} cy="154" r="3" fill="#71717A" />
              </g>
            );
          })}
          <text x="180" y="208" textAnchor="middle" fill="#A1A1AA" fontSize="10" fontFamily="monospace">
            DIGITAL KEYPAD &amp; VENTILATED STEEL BAYS
          </text>
        </svg>
      )}

      {type === 'hydration' && (
        <svg viewBox="0 0 360 220" className="relative z-10 w-full max-w-[320px]" aria-hidden="true">
          <rect x="44" y="34" width="272" height="146" rx="4" fill="#18181B" stroke="#3F3F46" strokeWidth="1.5" />
          <rect x="70" y="54" width="90" height="106" rx="3" fill="#09090B" stroke="#F97316" strokeWidth="1.3" />
          <path
            d="M115 80 C115 80 96 105 96 118 C96 128.5 104.5 137 115 137 C125.5 137 134 128.5 134 118 C134 105 115 80 115 80 Z"
            fill="none"
            stroke="#F97316"
            strokeWidth="2"
          />
          <line x1="184" y1="68" x2="290" y2="68" stroke="#52525B" strokeWidth="1.5" />
          <line x1="184" y1="98" x2="270" y2="98" stroke="#52525B" strokeWidth="1.5" />
          <line x1="184" y1="128" x2="282" y2="128" stroke="#52525B" strokeWidth="1.5" />
          <text x="184" y="60" fill="#F4F4F5" fontSize="10" fontFamily="monospace">RO + UV CHILLED WATER</text>
          <text x="184" y="90" fill="#A1A1AA" fontSize="9" fontFamily="monospace">DUAL BOTTLE FILLERS</text>
          <text x="184" y="120" fill="#A1A1AA" fontSize="9" fontFamily="monospace">ELECTROLYTE REFILL BAR</text>
          <text x="180" y="202" textAnchor="middle" fill="#A1A1AA" fontSize="10" fontFamily="monospace">
            8°C CHILLED HYDRATION POINT
          </text>
        </svg>
      )}

      {type === 'parking' && (
        <svg viewBox="0 0 360 220" className="relative z-10 w-full max-w-[320px]" aria-hidden="true">
          <rect x="28" y="32" width="304" height="150" rx="4" fill="#18181B" stroke="#3F3F46" strokeWidth="1.5" />
          {[0, 1, 2, 3].map((slot) => {
            const x = 48 + slot * 68;
            return (
              <g key={slot}>
                <line x1={x} y1="32" x2={x} y2="112" stroke="#52525B" strokeWidth="1.5" strokeDasharray="4 4" />
                <rect
                  x={x + 10}
                  y="48"
                  width="44"
                  height="52"
                  rx="3"
                  fill="#09090B"
                  stroke={slot === 0 ? '#F97316' : '#3F3F46'}
                  strokeWidth="1.2"
                />
                <text
                  x={x + 32}
                  y="78"
                  textAnchor="middle"
                  fill={slot === 0 ? '#F97316' : '#A1A1AA'}
                  fontSize="11"
                  fontFamily="monospace"
                >
                  P{slot + 1}
                </text>
              </g>
            );
          })}
          <path d="M56 150h248" stroke="#F97316" strokeWidth="1.5" strokeDasharray="8 6" />
          <text x="180" y="204" textAnchor="middle" fill="#A1A1AA" fontSize="10" fontFamily="monospace">
            2-WHEELER &amp; CAR MEMBER PARKING BAYS
          </text>
        </svg>
      )}
    </div>
  );
}
