import { SchematicType } from '../types/store';

interface PartSchematicArtProps {
  type: SchematicType;
  sku: string;
}

export function PartSchematicArt({ type, sku }: PartSchematicArtProps) {
  return (
    <div className="relative w-full h-full bg-[#E1E5E8] flex items-center justify-center overflow-hidden select-none">
      {/* Subtle architectural drafting grid */}
      <svg
        className="absolute inset-0 w-full h-full opacity-35"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id={`grid-${sku}`}
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              stroke="#8B94A3"
              strokeWidth="0.6"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#grid-${sku})`} />
      </svg>

      {/* Corner calibration ticks */}
      <span className="absolute top-3 left-3 text-[10px] font-mono tracking-wider text-[#525866] tabular-nums">
        CAD / {sku}
      </span>
      <span className="absolute bottom-3 right-3 text-[10px] font-mono tracking-wider text-[#525866]">
        SPEC SHEET
      </span>

      {/* Precision mechanical vector drawing */}
      <svg
        viewBox="0 0 320 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 w-[86%] h-[86%]"
        aria-hidden="true"
      >
        {type === 'exhaust_header' && (
          <g stroke="#1C2026" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            {/* Flange plate */}
            <rect x="44" y="42" width="18" height="136" rx="2" fill="#CFD4D9" />
            <circle cx="53" cy="60" r="5" fill="#E1E5E8" />
            <circle cx="53" cy="93" r="5" fill="#E1E5E8" />
            <circle cx="53" cy="127" r="5" fill="#E1E5E8" />
            <circle cx="53" cy="160" r="5" fill="#E1E5E8" />
            {/* 4 equal-length mandrel primary runners */}
            <path d="M62 60 C120 60, 138 66, 174 102 C192 120, 212 124, 244 124" strokeWidth="11" stroke="#AEB6BF" />
            <path d="M62 60 C120 60, 138 66, 174 102 C192 120, 212 124, 244 124" strokeWidth="2" />
            <path d="M62 93 C112 93, 132 98, 168 118 C186 128, 210 132, 244 132" strokeWidth="11" stroke="#BDC4CC" />
            <path d="M62 93 C112 93, 132 98, 168 118 C186 128, 210 132, 244 132" strokeWidth="2" />
            <path d="M62 127 C110 127, 136 134, 174 138 C194 140, 212 140, 244 140" strokeWidth="11" stroke="#B6BEC7" />
            <path d="M62 127 C110 127, 136 134, 174 138 C194 140, 212 140, 244 140" strokeWidth="2" />
            <path d="M62 160 C118 160, 146 164, 184 152 C202 147, 218 148, 244 148" strokeWidth="11" stroke="#C5CCD3" />
            <path d="M62 160 C118 160, 146 164, 184 152 C202 147, 218 148, 244 148" strokeWidth="2" />
            {/* Merge collector */}
            <path d="M236 116 L278 122 L278 152 L236 158 Z" fill="#CFD4D9" />
            <rect x="278" y="114" width="10" height="46" rx="1.5" fill="#C83E2B" stroke="#1C2026" />
            {/* Dimension marker */}
            <line x1="44" y1="196" x2="288" y2="196" stroke="#C83E2B" strokeWidth="1" strokeDasharray="3 3" />
            <text x="166" y="191" textAnchor="middle" fill="#525866" stroke="none" fontSize="9" fontFamily="IBM Plex Mono, monospace">
              1.75&quot; OD · T-304 STAINLESS
            </text>
          </g>
        )}

        {type === 'radiator' && (
          <g stroke="#1C2026" strokeWidth="2" strokeLinejoin="round">
            {/* Left & Right TIG welded end tanks */}
            <rect x="50" y="46" width="28" height="126" rx="3" fill="#C5CCD3" />
            <rect x="242" y="46" width="28" height="126" rx="3" fill="#C5CCD3" />
            {/* Filler neck & billet cap */}
            <rect x="56" y="34" width="16" height="12" fill="#C83E2B" />
            <rect x="52" y="30" width="24" height="5" rx="1" fill="#C83E2B" />
            {/* Inlet / outlet ports */}
            <rect x="30" y="66" width="20" height="16" rx="2" fill="#AEB6BF" />
            <rect x="270" y="140" width="20" height="18" rx="2" fill="#AEB6BF" />
            {/* Core housing */}
            <rect x="78" y="54" width="164" height="110" fill="#D5DBE0" />
            {/* Louvered horizontal cooling tubes */}
            {Array.from({ length: 13 }).map((_, idx) => (
              <line
                key={idx}
                x1="78"
                y1={62 + idx * 8}
                x2="242"
                y2={62 + idx * 8}
                stroke={idx % 2 === 0 ? '#5C6470' : '#8A93A2'}
                strokeWidth="1.2"
              />
            ))}
            {/* Vertical reinforcement brackets */}
            <line x1="120" y1="54" x2="120" y2="164" stroke="#1C2026" strokeWidth="1" strokeDasharray="4 4" opacity="0.4" />
            <line x1="200" y1="54" x2="200" y2="164" stroke="#1C2026" strokeWidth="1" strokeDasharray="4 4" opacity="0.4" />
            {/* Drain petcock */}
            <rect x="252" y="172" width="8" height="10" fill="#C83E2B" />
            <text x="160" y="196" textAnchor="middle" fill="#525866" stroke="none" fontSize="9" fontFamily="IBM Plex Mono, monospace">
              52 MM DUAL-ROW CROSSFLOW
            </text>
          </g>
        )}

        {type === 'control_arm' && (
          <g stroke="#1C2026" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            {/* Main forged wishbone arms */}
            <path
              d="M72 62 C110 66, 152 94, 224 102 C238 104, 246 112, 246 120 C246 128, 238 136, 224 138 C152 146, 110 162, 72 164 L72 142 C104 138, 134 128, 162 120 C134 112, 104 94, 72 86 Z"
              fill="#B9C1CA"
            />
            {/* Forging weight pocket */}
            <path
              d="M110 100 C130 106, 148 112, 166 120 C148 128, 130 132, 110 136 C100 128, 100 110, 110 100 Z"
              fill="#E1E5E8"
              strokeWidth="1.5"
            />
            {/* Left upper/lower polyurethane bushing barrels */}
            <rect x="52" y="52" width="28" height="40" rx="5" fill="#2A2F38" />
            <rect x="52" y="134" width="28" height="40" rx="5" fill="#2A2F38" />
            <rect x="61" y="46" width="10" height="52" rx="1" fill="#C83E2B" />
            <rect x="61" y="128" width="10" height="52" rx="1" fill="#C83E2B" />
            {/* Heavy-duty ball joint housing */}
            <circle cx="228" cy="120" r="22" fill="#CFD4D9" />
            <circle cx="228" cy="120" r="12" fill="#2A2F38" />
            <circle cx="228" cy="120" r="4" fill="#C83E2B" stroke="none" />
            {/* Center axis line */}
            <line x1="40" y1="120" x2="278" y2="120" stroke="#C83E2B" strokeWidth="1" strokeDasharray="5 4" opacity="0.6" />
            <text x="160" y="198" textAnchor="middle" fill="#525866" stroke="none" fontSize="9" fontFamily="IBM Plex Mono, monospace">
              4130 FORGED CHROMOLY · 88A POLY
            </text>
          </g>
        )}

        {type === 'alternator' && (
          <g stroke="#1C2026" strokeWidth="2.2" strokeLinejoin="round">
            {/* Outer die-cast aluminum shell */}
            <circle cx="152" cy="108" r="64" fill="#C6CDD4" />
            <circle cx="152" cy="108" r="52" fill="#DDE1E5" strokeWidth="1.4" />
            {/* Cooling vent slots */}
            {Array.from({ length: 12 }).map((_, i) => {
              const angle = (i * 30 * Math.PI) / 180;
              const x1 = 152 + Math.cos(angle) * 28;
              const y1 = 108 + Math.sin(angle) * 28;
              const x2 = 152 + Math.cos(angle) * 46;
              const y2 = 108 + Math.sin(angle) * 46;
              return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#2A2F38" strokeWidth="3.2" strokeLinecap="round" />;
            })}
            {/* Center shaft & copper stator ring */}
            <circle cx="152" cy="108" r="22" fill="#C83E2B" opacity="0.9" />
            <circle cx="152" cy="108" r="14" fill="#2A2F38" />
            <circle cx="152" cy="108" r="6" fill="#E1E5E8" />
            {/* Mounting ears */}
            <path d="M108 58 L92 42 L114 34 L126 50" fill="#B9C1CA" />
            <circle cx="106" cy="45" r="5" fill="#E1E5E8" />
            <path d="M188 158 L204 172 L222 160 L206 144" fill="#B9C1CA" />
            <circle cx="206" cy="158" r="5" fill="#E1E5E8" />
            {/* Rear voltage regulator terminal block */}
            <rect x="214" y="88" width="22" height="40" rx="2" fill="#2A2F38" />
            <circle cx="225" cy="100" r="3" fill="#C83E2B" stroke="none" />
            <circle cx="225" cy="116" r="3" fill="#CFD4D9" stroke="none" />
            <text x="160" y="198" textAnchor="middle" fill="#525866" stroke="none" fontSize="9" fontFamily="IBM Plex Mono, monospace">
              220A PEAK · 6-PHASE HAIRPIN
            </text>
          </g>
        )}

        {type === 'led_headlight' && (
          <g stroke="#1C2026" strokeWidth="2.2" strokeLinejoin="round">
            {/* Headlight housing silhouette */}
            <path
              d="M48 80 L108 56 L262 66 C272 67, 278 76, 276 88 L266 148 C264 158, 256 164, 244 164 L68 158 C54 158, 44 148, 44 134 L44 92 C44 86, 46 82, 48 80 Z"
              fill="#1E232B"
            />
            {/* Signature DRL bar */}
            <path
              d="M58 142 L252 148 L256 138 L62 132 Z"
              fill="#F4F5F6"
              stroke="none"
            />
            {/* Dual Bi-LED glass projector pods */}
            <circle cx="116" cy="104" r="24" fill="#2D3440" stroke="#9AA3B0" strokeWidth="2" />
            <circle cx="116" cy="104" r="14" fill="#D5DEE8" stroke="#1C2026" strokeWidth="1.5" />
            <circle cx="116" cy="104" r="5" fill="#C83E2B" stroke="none" />
            <circle cx="192" cy="108" r="28" fill="#2D3440" stroke="#9AA3B0" strokeWidth="2" />
            <circle cx="192" cy="108" r="17" fill="#D5DEE8" stroke="#1C2026" strokeWidth="1.5" />
            <circle cx="192" cy="108" r="6" fill="#FFFFFF" stroke="none" />
            {/* Side amber/copper reflector marker */}
            <path d="M244 76 L266 78 L260 124 L238 122 Z" fill="#C83E2B" opacity="0.85" />
            {/* Horizontal cutoff dashed reference */}
            <line x1="36" y1="108" x2="284" y2="108" stroke="#C83E2B" strokeWidth="1" strokeDasharray="4 4" opacity="0.55" />
            <text x="160" y="196" textAnchor="middle" fill="#525866" stroke="none" fontSize="9" fontFamily="IBM Plex Mono, monospace">
              5800K BI-LED · DOT FMVSS-108
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}
