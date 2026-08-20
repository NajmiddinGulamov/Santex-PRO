export const ProductSVG = ({ id, className = "w-full h-full" }) => {
  // Common styles
  const strokeColor = "var(--accent, #f97316)";
  const baseColor = "var(--text-h, #0f172a)";
  const gridColor = "var(--border, #e5e4e7)";

  switch (id) {
    case "p1": // Oshxona Krani (Flex)
      return (
        <svg
          viewBox="0 0 200 200"
          className={className}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle
            cx="100"
            cy="100"
            r="80"
            fill="url(#grad-blue)"
            opacity="0.1"
          />
          <path
            d="M70 170 H130 M100 170 V130"
            stroke={baseColor}
            strokeWidth="8"
            strokeLinecap="round"
          />
          <path
            d="M100 130 V90 C100 60 120 40 140 40 C150 40 155 45 155 55 V70"
            stroke={baseColor}
            strokeWidth="8"
            strokeLinecap="round"
          />
          <path
            d="M155 70 V80"
            stroke={strokeColor}
            strokeWidth="10"
            strokeLinecap="round"
          />
          <path
            d="M155 83 V88"
            stroke="#38bdf8"
            strokeWidth="4"
            strokeLinecap="round"
            opacity="0.8"
          />
          <path
            d="M152 95 L145 120 M158 95 L165 120"
            stroke="#38bdf8"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.6"
          />
          {/* Controls */}
          <circle cx="100" cy="130" r="7" fill={strokeColor} />
          <path
            d="M100 130 L90 120"
            stroke={strokeColor}
            strokeWidth="4"
            strokeLinecap="round"
          />
          <defs>
            <linearGradient id="grad-blue" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2563eb" />
              <stop offset="100%" stopColor="#38bdf8" />
            </linearGradient>
          </defs>
        </svg>
      );

    case "p2": // Termostatik Dush Smesiteli
      return (
        <svg
          viewBox="0 0 200 200"
          className={className}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle
            cx="100"
            cy="100"
            r="80"
            fill="url(#grad-blue)"
            opacity="0.1"
          />
          {/* Back connectors */}
          <rect x="60" y="80" width="15" height="40" rx="3" fill={gridColor} />
          <rect x="125" y="80" width="15" height="40" rx="3" fill={gridColor} />
          <path d="M67 100 H132" stroke={baseColor} strokeWidth="8" />
          {/* Main body */}
          <rect x="50" y="88" width="100" height="24" rx="6" fill={baseColor} />
          {/* Left knob */}
          <rect
            x="36"
            y="85"
            width="14"
            height="30"
            rx="3"
            fill={strokeColor}
          />
          <line
            x1="43"
            y1="85"
            x2="43"
            y2="115"
            stroke="#fff"
            strokeWidth="2"
          />
          {/* Right knob */}
          <rect
            x="150"
            y="85"
            width="14"
            height="30"
            rx="3"
            fill="var(--accent)"
          />
          <line
            x1="157"
            y1="85"
            x2="157"
            y2="115"
            stroke="#fff"
            strokeWidth="2"
          />
          {/* Bottom connection */}
          <path d="M100 112 V130" stroke={baseColor} strokeWidth="10" />
          <path d="M90 130 H110 L105 145 H95 Z" fill={strokeColor} />
          <defs>
            <linearGradient id="grad-blue" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2563eb" />
              <stop offset="100%" stopColor="#38bdf8" />
            </linearGradient>
          </defs>
        </svg>
      );

    case "p3": // Osma Unitaz
      return (
        <svg
          viewBox="0 0 200 200"
          className={className}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle
            cx="100"
            cy="100"
            r="80"
            fill="url(#grad-blue)"
            opacity="0.1"
          />
          {/* Wall line */}
          <line
            x1="50"
            y1="30"
            x2="50"
            y2="170"
            stroke={gridColor}
            strokeWidth="4"
            strokeDasharray="6 6"
          />
          {/* Flush Plate (Mock) */}
          <rect x="65" y="45" width="30" height="20" rx="2" fill={gridColor} />
          <circle cx="75" cy="55" r="4" fill={strokeColor} />
          <circle cx="85" cy="55" r="3" fill={baseColor} />
          {/* Toilet Bowl */}
          <path
            d="M50 80 H140 C140 120 120 145 100 145 C80 145 50 140 50 120 Z"
            fill={baseColor}
            opacity="0.8"
          />
          <path
            d="M50 80 C50 80 70 75 100 75 C130 75 140 80 140 80 C145 82 145 88 140 90 C130 92 100 95 50 90 Z"
            fill={baseColor}
          />
          {/* Lid cover */}
          <path
            d="M50 78 H135 C138 78 140 76 138 74 C132 70 110 68 95 68 C80 68 55 70 52 74 C50 76 50 78 50 78 Z"
            fill={strokeColor}
          />
          {/* Wall mount bolts */}
          <circle cx="58" cy="110" r="4" fill={strokeColor} />
          <defs>
            <linearGradient id="grad-blue" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2563eb" />
              <stop offset="100%" stopColor="#38bdf8" />
            </linearGradient>
          </defs>
        </svg>
      );

    case "p4": // Mramorli Rakovina
      return (
        <svg
          viewBox="0 0 200 200"
          className={className}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle
            cx="100"
            cy="100"
            r="80"
            fill="url(#grad-blue)"
            opacity="0.1"
          />
          {/* Countertop */}
          <rect x="40" y="130" width="120" height="15" fill={gridColor} />
          {/* Bowl */}
          <path
            d="M50 90 C50 90 55 125 100 125 C145 125 150 90 150 90 H50 Z"
            fill={baseColor}
          />
          <ellipse
            cx="100"
            cy="90"
            rx="50"
            ry="12"
            fill="url(#grad-marble)"
            stroke={strokeColor}
            strokeWidth="3"
          />
          {/* Drain hole */}
          <ellipse cx="100" cy="90" rx="8" ry="2" fill={baseColor} />
          {/* Water reflection lines */}
          <path
            d="M60 90 C80 92 120 92 140 90"
            stroke="#fff"
            strokeWidth="1.5"
            opacity="0.4"
          />
          <defs>
            <linearGradient id="grad-blue" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2563eb" />
              <stop offset="100%" stopColor="#38bdf8" />
            </linearGradient>
            <linearGradient
              id="grad-marble"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#f8fafc" />
              <stop offset="50%" stopColor="#e2e8f0" />
              <stop offset="100%" stopColor="#cbd5e1" />
            </linearGradient>
          </defs>
        </svg>
      );

    case "p5": // Tropik Dush Panel
      return (
        <svg
          viewBox="0 0 200 200"
          className={className}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle
            cx="100"
            cy="100"
            r="80"
            fill="url(#grad-blue)"
            opacity="0.1"
          />
          {/* Panel Base */}
          <rect x="85" y="30" width="30" height="140" rx="5" fill={baseColor} />
          {/* Shower Head Top */}
          <path
            d="M85 35 C85 35 85 22 100 22 C115 22 115 35 115 35 Z"
            fill={strokeColor}
          />
          <rect x="75" y="35" width="50" height="8" rx="2" fill={strokeColor} />
          {/* Shower sprays */}
          <path
            d="M80 47 L75 65 M90 47 L88 65 M100 47 V65 M110 47 L112 65 M120 47 L125 65"
            stroke="#38bdf8"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.7"
          />
          {/* Display screen */}
          <rect x="91" y="60" width="18" height="15" rx="2" fill="#0284c7" />
          <text
            x="100"
            y="71"
            fontSize="9"
            fill="#fff"
            textAnchor="middle"
            fontWeight="bold"
          >
            38°
          </text>
          {/* Body jets */}
          <circle cx="100" cy="95" r="4" fill={gridColor} />
          <circle cx="100" cy="115" r="4" fill={gridColor} />
          {/* Knobs */}
          <circle cx="100" cy="140" r="6" fill={strokeColor} />
          <line
            x1="100"
            y1="140"
            x2="100"
            y2="132"
            stroke="#fff"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <defs>
            <linearGradient id="grad-blue" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2563eb" />
              <stop offset="100%" stopColor="#38bdf8" />
            </linearGradient>
          </defs>
        </svg>
      );

    case "p6": // Dush Kabina
      return (
        <svg
          viewBox="0 0 200 200"
          className={className}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle
            cx="100"
            cy="100"
            r="80"
            fill="url(#grad-blue)"
            opacity="0.1"
          />
          {/* Base poddon */}
          <path
            d="M50 150 H150 V160 C150 162 148 164 145 164 H55 C52 164 50 162 50 160 Z"
            fill={gridColor}
          />
          {/* Frame */}
          <rect
            x="52"
            y="35"
            width="96"
            height="115"
            stroke={baseColor}
            strokeWidth="4"
          />
          <line
            x1="100"
            y1="35"
            x2="100"
            y2="150"
            stroke={baseColor}
            strokeWidth="3"
          />
          {/* Glass panels (with opacity/tint) */}
          <rect
            x="54"
            y="37"
            width="44"
            height="111"
            fill="#38bdf8"
            opacity="0.15"
          />
          <rect
            x="102"
            y="37"
            width="44"
            height="111"
            fill="#38bdf8"
            opacity="0.15"
          />
          {/* Door Handles */}
          <rect x="94" y="80" width="3" height="20" rx="1" fill={strokeColor} />
          <rect
            x="103"
            y="80"
            width="3"
            height="20"
            rx="1"
            fill={strokeColor}
          />
          {/* Shower head outline inside */}
          <path
            d="M75 55 Q75 45 85 45 H100"
            stroke={baseColor}
            strokeWidth="2"
            opacity="0.3"
          />
          <path
            d="M70 55 H80"
            stroke={baseColor}
            strokeWidth="3"
            opacity="0.3"
          />
          <defs>
            <linearGradient id="grad-blue" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2563eb" />
              <stop offset="100%" stopColor="#38bdf8" />
            </linearGradient>
          </defs>
        </svg>
      );

    case "p7": // PPR Quvurlar
      return (
        <svg
          viewBox="0 0 200 200"
          className={className}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle
            cx="100"
            cy="100"
            r="80"
            fill="url(#grad-blue)"
            opacity="0.1"
          />
          {/* Pipe 1 */}
          <rect x="40" y="55" width="120" height="20" rx="4" fill={baseColor} />
          <rect x="40" y="63" width="120" height="4" fill={strokeColor} />{" "}
          {/* Red indicator line */}
          <ellipse cx="160" cy="65" rx="4" ry="10" fill={strokeColor} />
          <ellipse cx="40" cy="65" rx="4" ry="10" fill={baseColor} />
          {/* Pipe 2 */}
          <rect x="40" y="90" width="120" height="20" rx="4" fill={baseColor} />
          <rect x="40" y="98" width="120" height="4" fill="#38bdf8" />{" "}
          {/* Blue indicator line */}
          <ellipse cx="160" cy="100" rx="4" ry="10" fill="#38bdf8" />
          <ellipse cx="40" cy="100" rx="4" ry="10" fill={baseColor} />
          {/* Pipe 3 */}
          <rect
            x="40"
            y="125"
            width="120"
            height="20"
            rx="4"
            fill={baseColor}
          />
          <rect x="40" y="133" width="120" height="4" fill="#10b981" />
          <ellipse cx="160" cy="135" rx="4" ry="10" fill="#10b981" />
          <ellipse cx="40" cy="135" rx="4" ry="10" fill={baseColor} />
          <defs>
            <linearGradient id="grad-blue" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2563eb" />
              <stop offset="100%" stopColor="#38bdf8" />
            </linearGradient>
          </defs>
        </svg>
      );

    case "p8": // Latun Fiting To'plami
      return (
        <svg
          viewBox="0 0 200 200"
          className={className}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle
            cx="100"
            cy="100"
            r="80"
            fill="url(#grad-blue)"
            opacity="0.1"
          />
          {/* Brass color gradient */}
          <defs>
            <linearGradient id="grad-brass" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fbbf24" />
              <stop offset="50%" stopColor="#d97706" />
              <stop offset="100%" stopColor="#b45309" />
            </linearGradient>
            <linearGradient id="grad-blue" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2563eb" />
              <stop offset="100%" stopColor="#38bdf8" />
            </linearGradient>
          </defs>
          {/* Elbow fitting */}
          <path
            d="M70 120 V80 C70 65 85 50 100 50 H140 V75 H110 C105 75 95 85 95 90 V120 H70 Z"
            fill="url(#grad-brass)"
            stroke={baseColor}
            strokeWidth="3"
          />
          {/* Ribs on ends */}
          <rect
            x="65"
            y="120"
            width="35"
            height="10"
            rx="1"
            fill="url(#grad-brass)"
            stroke={baseColor}
            strokeWidth="2"
          />
          <rect
            x="135"
            y="45"
            width="10"
            height="35"
            rx="1"
            fill="url(#grad-brass)"
            stroke={baseColor}
            strokeWidth="2"
          />
          {/* Center hex block */}
          <polygon
            points="90,75 110,60 120,75 110,90 90,90"
            fill="url(#grad-brass)"
            stroke={baseColor}
            strokeWidth="2"
          />
        </svg>
      );

    case "p9": // Ikki Konturli Gaz Koteli
      return (
        <svg
          viewBox="0 0 200 200"
          className={className}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle
            cx="100"
            cy="100"
            r="80"
            fill="url(#grad-blue)"
            opacity="0.1"
          />
          {/* Boiler Casing */}
          <rect
            x="60"
            y="30"
            width="80"
            height="135"
            rx="6"
            fill={gridColor}
            stroke={baseColor}
            strokeWidth="4"
          />
          <rect
            x="60"
            y="30"
            width="80"
            height="135"
            fill="var(--bg)"
            opacity="0.9"
          />
          {/* Control Panel Area */}
          <rect x="68" y="120" width="64" height="35" rx="3" fill={baseColor} />
          {/* Digital Screen */}
          <rect x="88" y="125" width="24" height="12" rx="1" fill="#10b981" />
          <text
            x="100"
            y="134"
            fontSize="8"
            fill="#fff"
            textAnchor="middle"
            fontWeight="bold"
          >
            65°C
          </text>
          {/* Knobs */}
          <circle cx="78" cy="138" r="4" fill={strokeColor} />
          <circle cx="122" cy="138" r="4" fill={strokeColor} />
          {/* Flue pipe on top */}
          <rect x="90" y="15" width="20" height="15" fill={baseColor} />
          <rect x="85" y="12" width="30" height="4" fill={strokeColor} />
          {/* Connectors below */}
          <rect x="72" y="165" width="8" height="8" fill="#ef4444" />
          <rect x="87" y="165" width="8" height="8" fill="#3b82f6" />
          <rect x="105" y="165" width="8" height="8" fill="#ef4444" />
          <rect x="120" y="165" width="8" height="8" fill="#3b82f6" />
          <defs>
            <linearGradient id="grad-blue" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2563eb" />
              <stop offset="100%" stopColor="#38bdf8" />
            </linearGradient>
          </defs>
        </svg>
      );

    case "p10": // Radiator (Isitish radiatori)
      return (
        <svg
          viewBox="0 0 200 200"
          className={className}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle
            cx="100"
            cy="100"
            r="80"
            fill="url(#grad-blue)"
            opacity="0.1"
          />
          {/* Horizontal pipes back */}
          <rect x="45" y="55" width="110" height="8" fill={gridColor} />
          <rect x="45" y="137" width="110" height="8" fill={gridColor} />
          {/* Radiator Sections (Vertical pillars) */}
          <rect x="52" y="45" width="12" height="110" rx="3" fill={baseColor} />
          <rect x="68" y="45" width="12" height="110" rx="3" fill={baseColor} />
          <rect x="84" y="45" width="12" height="110" rx="3" fill={baseColor} />
          <rect
            x="100"
            y="45"
            width="12"
            height="110"
            rx="3"
            fill={baseColor}
          />
          <rect
            x="116"
            y="45"
            width="12"
            height="110"
            rx="3"
            fill={baseColor}
          />
          <rect
            x="132"
            y="45"
            width="12"
            height="110"
            rx="3"
            fill={baseColor}
          />
          {/* Highlights to give 3D effect */}
          <rect
            x="56"
            y="47"
            width="4"
            height="106"
            rx="1"
            fill="#fff"
            opacity="0.15"
          />
          <rect
            x="72"
            y="47"
            width="4"
            height="106"
            rx="1"
            fill="#fff"
            opacity="0.15"
          />
          <rect
            x="88"
            y="47"
            width="4"
            height="106"
            rx="1"
            fill="#fff"
            opacity="0.15"
          />
          <rect
            x="104"
            y="47"
            width="4"
            height="106"
            rx="1"
            fill="#fff"
            opacity="0.15"
          />
          <rect
            x="120"
            y="47"
            width="4"
            height="106"
            rx="1"
            fill="#fff"
            opacity="0.15"
          />
          <rect
            x="136"
            y="47"
            width="4"
            height="106"
            rx="1"
            fill="#fff"
            opacity="0.15"
          />
          {/* Control Valve */}
          <rect
            x="144"
            y="52"
            width="14"
            height="14"
            rx="2"
            fill={strokeColor}
          />
          <circle cx="151" cy="59" r="4" fill="#fff" />
          <defs>
            <linearGradient id="grad-blue" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2563eb" />
              <stop offset="100%" stopColor="#38bdf8" />
            </linearGradient>
          </defs>
        </svg>
      );

    default:
      return (
        <svg
          viewBox="0 0 200 200"
          className={className}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="100" cy="100" r="80" fill={gridColor} opacity="0.2" />
          <path d="M80 80 H120 V120 H80 Z" stroke={baseColor} strokeWidth="4" />
        </svg>
      );
  }
};
