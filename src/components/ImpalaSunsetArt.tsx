interface ImpalaSunsetArtProps {
  className?: string;
  compact?: boolean;
}

export function ImpalaSunsetArt({
  className = "w-full h-auto",
  compact = false,
}: ImpalaSunsetArtProps) {
  return (
    <svg
      viewBox="0 0 800 320"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Chevrolet Impala de 1967 alejándose por una carretera hacia el atardecer de Kansas"
    >
      <defs>
        <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0f0a09" />
          <stop offset="32%" stopColor="#3b1210" />
          <stop offset="65%" stopColor="#9a2c14" />
          <stop offset="88%" stopColor="#d97706" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>

        <radialGradient id="sunGlow" cx="50%" cy="62%" r="36%">
          <stop offset="0%" stopColor="#fef3c7" stopOpacity="0.95" />
          <stop offset="22%" stopColor="#fbbf24" stopOpacity="0.72" />
          <stop offset="55%" stopColor="#d97706" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#991b1b" stopOpacity="0" />
        </radialGradient>

        <linearGradient id="asphaltGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#271914" />
          <stop offset="35%" stopColor="#171210" />
          <stop offset="100%" stopColor="#090807" />
        </linearGradient>

        <radialGradient id="tailGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ff4d4d" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#dc2626" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#991b1b" stopOpacity="0" />
        </radialGradient>

        <linearGradient id="groundGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1f1410" />
          <stop offset="100%" stopColor="#0b0908" />
        </linearGradient>

        <linearGradient id="windshieldGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#1c1411" stopOpacity="0.95" />
        </linearGradient>
      </defs>

      {/* Sky */}
      <rect width="800" height="202" fill="url(#skyGrad)" />
      <rect width="800" height="220" fill="url(#sunGlow)" />

      {/* Subtle stars in upper night sky */}
      <g fill="#fef3c7" opacity="0.55">
        <circle cx="92" cy="28" r="1.1" />
        <circle cx="164" cy="48" r="0.9" />
        <circle cx="242" cy="22" r="1.3" />
        <circle cx="315" cy="42" r="0.8" />
        <circle cx="496" cy="26" r="1.2" />
        <circle cx="574" cy="46" r="0.9" />
        <circle cx="652" cy="19" r="1.3" />
        <circle cx="718" cy="44" r="1" />
        <circle cx="128" cy="76" r="0.8" />
        <circle cx="690" cy="74" r="0.8" />
      </g>

      {/* Faint Anti-Possession Sigil etched into the sunset sky */}
      <g
        transform="translate(400, 96) scale(0.95)"
        fill="none"
        stroke="#fef3c7"
        strokeWidth="1.6"
        opacity="0.16"
      >
        <circle cx="0" cy="0" r="68" />
        <polygon points="0,-58 16,-16 58,-12 24,14 34,56 0,32 -34,56 -24,14 -58,-12 -16,-16" />
        <line x1="0" y1="-82" x2="0" y2="-68" />
        <line x1="0" y1="68" x2="0" y2="82" />
        <line x1="-82" y1="0" x2="-68" y2="0" />
        <line x1="68" y1="0" x2="82" y2="0" />
      </g>

      {/* Sun disk */}
      <circle cx="400" cy="192" r="56" fill="#fef3c7" opacity="0.22" />
      <circle cx="400" cy="195" r="38" fill="#fbbf24" opacity="0.88" />

      {/* Distant Kansas hills */}
      <path
        d="M0 198 Q110 166 240 186 T480 184 T680 170 L800 188 L800 205 L0 205 Z"
        fill="#1a0d0b"
      />

      {/* Desert / Plains Ground */}
      <rect y="198" width="800" height="122" fill="url(#groundGrad)" />

      {/* Subtle horizon sheen */}
      <line
        x1="0"
        y1="198"
        x2="800"
        y2="198"
        stroke="#f59e0b"
        strokeOpacity="0.45"
        strokeWidth="1.5"
      />

      {/* Perspective Highway */}
      <polygon points="368,198 432,198 710,320 90,320" fill="url(#asphaltGrad)" />

      {/* Shoulder lines */}
      <line
        x1="372"
        y1="198"
        x2="112"
        y2="320"
        stroke="#a88952"
        strokeOpacity="0.45"
        strokeWidth="2"
      />
      <line
        x1="428"
        y1="198"
        x2="688"
        y2="320"
        stroke="#a88952"
        strokeOpacity="0.45"
        strokeWidth="2"
      />

      {/* Animated Center Dashed Line */}
      <line
        x1="400"
        y1="320"
        x2="400"
        y2="198"
        stroke="#fbbf24"
        strokeWidth="4"
        strokeDasharray="18 22"
        strokeLinecap="round"
        className="animate-road-dash"
        opacity="0.85"
      />

      {/* Roadside Utility Poles (left & right receding perspective) */}
      <g stroke="#0e0a09" strokeWidth="2.5" strokeLinecap="round" opacity="0.85">
        {/* Left poles */}
        <line x1="120" y1="242" x2="120" y2="116" strokeWidth="4" />
        <line x1="94" y1="128" x2="146" y2="128" strokeWidth="2.5" />
        <line x1="252" y1="216" x2="252" y2="152" strokeWidth="2.5" />
        <line x1="238" y1="158" x2="266" y2="158" strokeWidth="1.6" />
        <line x1="322" y1="205" x2="322" y2="174" strokeWidth="1.5" />

        {/* Right poles */}
        <line x1="680" y1="242" x2="680" y2="116" strokeWidth="4" />
        <line x1="654" y1="128" x2="706" y2="128" strokeWidth="2.5" />
        <line x1="548" y1="216" x2="548" y2="152" strokeWidth="2.5" />
        <line x1="534" y1="158" x2="562" y2="158" strokeWidth="1.6" />
        <line x1="478" y1="205" x2="478" y2="174" strokeWidth="1.5" />
      </g>

      {/* Power lines */}
      <g fill="none" stroke="#180d0b" strokeWidth="1" opacity="0.65">
        <path d="M94 128 Q170 156 238 158 Q282 170 322 175" />
        <path d="M706 128 Q630 156 562 158 Q518 170 478 175" />
      </g>

      {/* 1967 Chevrolet Impala Rear Silhouette */}
      <g className="animate-impala-cruise">
        {/* Ground shadow & red taillight reflection on asphalt */}
        <ellipse cx="400" cy="276" rx="108" ry="12" fill="#000000" opacity="0.82" />
        <ellipse cx="332" cy="283" rx="34" ry="8" fill="#dc2626" opacity="0.28" />
        <ellipse cx="468" cy="283" rx="34" ry="8" fill="#dc2626" opacity="0.28" />

        {/* Tires */}
        <rect x="309" y="256" width="26" height="22" rx="4" fill="#050505" />
        <rect x="465" y="256" width="26" height="22" rx="4" fill="#050505" />

        {/* Roof & Pillars */}
        <path
          d="M342 216 L354 198 Q400 193 446 198 L458 216 Z"
          fill="#0a0908"
          stroke="#2c2420"
          strokeWidth="1"
        />
        {/* Rear Windshield with Sunset Glint */}
        <path
          d="M352 214 L360 202 Q400 198 440 202 L448 214 Z"
          fill="url(#windshieldGrad)"
        />
        {/* Fastback deck highlight */}
        <path
          d="M332 219 Q400 212 468 219"
          stroke="#d97706"
          strokeOpacity="0.45"
          strokeWidth="1.5"
          fill="none"
        />

        {/* Side mirrors */}
        <rect x="331" y="213" width="9" height="4" rx="1" fill="#0a0908" />
        <rect x="460" y="213" width="9" height="4" rx="1" fill="#0a0908" />

        {/* Main Muscular Rear Body */}
        <path
          d="M300 232 Q304 219 332 217 L468 217 Q496 219 500 232 L502 256 L298 256 Z"
          fill="#0b0909"
          stroke="#3b2f28"
          strokeWidth="1.2"
        />

        {/* Trunk crease */}
        <path
          d="M334 228 L466 228"
          stroke="#a88952"
          strokeOpacity="0.28"
          strokeWidth="1"
        />

        {/* Chrome Rear Bumper */}
        <path
          d="M296 251 L504 251 L500 264 L300 264 Z"
          fill="#262220"
          stroke="#a88952"
          strokeOpacity="0.55"
          strokeWidth="1.2"
        />
        <line
          x1="304"
          y1="254"
          x2="496"
          y2="254"
          stroke="#f3ece1"
          strokeOpacity="0.35"
          strokeWidth="1.2"
        />

        {/* Taillight glow halos */}
        <ellipse cx="332" cy="240" rx="34" ry="18" fill="url(#tailGlow)" />
        <ellipse cx="468" cy="240" rx="34" ry="18" fill="url(#tailGlow)" />

        {/* Iconic Triple Crimson Taillights (Left & Right) */}
        <g fill="#ff3b3b">
          <rect x="307" y="236" width="14" height="7" rx="1.5" />
          <rect x="325" y="236" width="14" height="7" rx="1.5" />
          <rect x="343" y="236" width="14" height="7" rx="1.5" />

          <rect x="443" y="236" width="14" height="7" rx="1.5" />
          <rect x="461" y="236" width="14" height="7" rx="1.5" />
          <rect x="479" y="236" width="14" height="7" rx="1.5" />
        </g>

        {/* Bright inner taillight cores */}
        <g fill="#fecaca" opacity="0.85">
          <rect x="310" y="238" width="8" height="2.5" rx="1" />
          <rect x="328" y="238" width="8" height="2.5" rx="1" />
          <rect x="346" y="238" width="8" height="2.5" rx="1" />

          <rect x="446" y="238" width="8" height="2.5" rx="1" />
          <rect x="464" y="238" width="8" height="2.5" rx="1" />
          <rect x="482" y="238" width="8" height="2.5" rx="1" />
        </g>

        {/* Iconic License Plate KAZ 2Y5 */}
        <rect
          x="375"
          y="247"
          width="50"
          height="17"
          rx="2"
          fill="#e8dcc4"
          stroke="#1f1a16"
          strokeWidth="1.2"
        />
        <text
          x="400"
          y="259"
          textAnchor="middle"
          fontFamily="monospace"
          fontSize="9.5"
          fontWeight="bold"
          fill="#1f1a16"
          letterSpacing="0.5"
        >
          KAZ 2Y5
        </text>
      </g>

      {/* Atmospheric corner vignette */}
      {!compact && (
        <rect
          width="800"
          height="320"
          fill="none"
          stroke="#0d0c0b"
          strokeWidth="18"
          opacity="0.45"
        />
      )}
    </svg>
  );
}
