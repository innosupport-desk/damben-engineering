function Bed({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <g stroke="rgba(255,255,255,.55)" strokeWidth="1.5" fill="none">
      <rect x={x} y={y} width={w} height={h} rx="3" />
      <rect x={x} y={y} width={w} height={h * 0.28} rx="2" />
      <line x1={x + w * 0.5} y1={y} x2={x + w * 0.5} y2={y + h * 0.28} />
    </g>
  );
}

function Wardrobe({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <g stroke="rgba(227,197,127,.8)" strokeWidth="1.3" fill="none">
      <rect x={x} y={y} width={w} height={h} />
      <line x1={x} y1={y} x2={x + w} y2={y + h} />
      <line x1={x + w} y1={y} x2={x} y2={y + h} />
    </g>
  );
}

function Bath({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <g stroke="rgba(255,255,255,.55)" strokeWidth="1.3" fill="none">
      <rect x={x} y={y} width={w} height={h} rx="2" />
      <circle cx={x + w * 0.28} cy={y + h * 0.3} r={Math.min(w, h) * 0.16} />
      <rect
        x={x + w * 0.55}
        y={y + h * 0.15}
        width={w * 0.32}
        height={h * 0.28}
        rx="2"
      />
    </g>
  );
}

function Sofa({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <g stroke="rgba(255,255,255,.5)" strokeWidth="1.5" fill="none">
      <rect x={x} y={y} width={w} height={h} rx="4" />
      <rect x={x + w * 0.16} y={y + h * 0.55} width={w * 0.68} height={h * 0.32} rx="3" />
    </g>
  );
}

function DiningSet({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <g stroke="rgba(255,255,255,.5)" strokeWidth="1.5" fill="none">
      <rect x={x} y={y} width={w} height={h} rx="2" />
      <circle cx={x + w * 0.25} cy={y + h * 0.22} r="3" />
      <circle cx={x + w * 0.75} cy={y + h * 0.22} r="3" />
      <circle cx={x + w * 0.25} cy={y + h * 0.78} r="3" />
      <circle cx={x + w * 0.75} cy={y + h * 0.78} r="3" />
    </g>
  );
}

function FourBedApt() {
  const mono = "var(--font-plex-mono), monospace";
  return (
    <svg
      viewBox="0 0 540 460"
      className="w-full h-auto"
      role="img"
      aria-label="Schematic floor plan of the Modern 4-Bedroom Apartment"
    >
      <rect width="540" height="460" fill="#0B1F35" />

      {/* Outer walls */}
      <rect
        x="18"
        y="18"
        width="504"
        height="352"
        fill="none"
        stroke="rgba(255,255,255,.9)"
        strokeWidth="4"
      />

      {/* Bedroom row */}
      <Bed x={26} y={26} w={130} h={110} />
      <Bed x={168} y={26} w={110} h={110} />
      <Bed x={290} y={26} w={110} h={100} />
      <Bed x={412} y={26} w={102} h={100} />

      {/* Interior partitions between bedrooms */}
      <g stroke="rgba(255,255,255,.35)" strokeWidth="2">
        <line x1="160" y1="18" x2="160" y2="150" />
        <line x1="282" y1="18" x2="282" y2="150" />
        <line x1="404" y1="18" x2="404" y2="150" />
      </g>

      {/* Utility strip: ensuite / wardrobes / bath 2 */}
      <Bath x={26} y={150} w={70} h={40} />
      <Wardrobe x={100} y={150} w={44} h={40} />
      <Wardrobe x={286} y={150} w={40} h={40} />
      <Bath x={330} y={150} w={54} h={40} />
      <Wardrobe x={408} y={150} w={40} h={40} />

      <line
        x1="18"
        y1="200"
        x2="522"
        y2="200"
        stroke="rgba(255,255,255,.35)"
        strokeWidth="2"
      />

      {/* Hallway */}
      <line
        x1="18"
        y1="224"
        x2="522"
        y2="224"
        stroke="rgba(227,197,127,.5)"
        strokeWidth="1.5"
        strokeDasharray="6 5"
      />
      <text x="240" y="216" fontFamily={mono} fontSize="9" fill="#E3C57F" letterSpacing="1">
        ENTRY HALLWAY
      </text>

      {/* Living + Dining */}
      <g stroke="rgba(255,255,255,.5)" strokeWidth="1.5" fill="none">
        <rect x={26} y={248} width={90} height={70} rx="4" />
        <rect x={40} y={295} width={62} height={18} rx="3" />
        <circle cx={112} cy={258} r="6" fill="none" />
        <rect x={124} y={248} width={80} height={70} rx="2" />
        <rect x={140} y={266} width={48} height={30} rx="2" />
        <circle cx={148} cy={262} r="3" />
        <circle cx={180} cy={262} r="3" />
        <circle cx={148} cy={300} r="3" />
        <circle cx={180} cy={300} r="3" />
      </g>
      <line x1="220" y1="230" x2="220" y2="370" stroke="rgba(255,255,255,.35)" strokeWidth="2" />

      {/* Kitchen / laundry / bath 3 */}
      <g stroke="rgba(255,255,255,.5)" strokeWidth="1.5" fill="none">
        <rect x={236} y={248} width={150} height={62} rx="2" />
        <path d="M244 256h60M244 264h60" />
        <rect x={318} y={254} width={26} height={20} rx="2" />
      </g>
      <line x1="392" y1="230" x2="392" y2="370" stroke="rgba(255,255,255,.35)" strokeWidth="2" />
      <g stroke="rgba(255,255,255,.5)" strokeWidth="1.3" fill="none">
        <rect x={400} y={248} width={54} height={44} rx="2" />
        <circle cx={427} cy={270} r="12" />
      </g>
      <Bath x={462} y={248} w={52} h={62} />

      {/* Balcony */}
      <rect
        x="26"
        y="378"
        width="196"
        height="46"
        fill="none"
        stroke="rgba(199,154,59,.85)"
        strokeWidth="1.5"
      />
      <g stroke="rgba(199,154,59,.5)" strokeWidth="1">
        {Array.from({ length: 12 }).map((_, i) => (
          <line key={i} x1={30 + i * 17} y1="380" x2={30 + i * 17 - 18} y2="422" />
        ))}
      </g>

      {/* Labels */}
      <g fontFamily={mono} fontSize="8.5" fill="#fff" opacity="0.9">
        <text x={30} y={46}>BEDROOM 1</text>
        <text x={30} y={56} fill="#E3C57F">MASTER</text>
        <text x={172} y={46}>BEDROOM 2</text>
        <text x={294} y={46}>BEDROOM 3</text>
        <text x={416} y={46}>BEDROOM 4</text>
        <text x={30} y={244}>LIVING</text>
        <text x={128} y={244}>DINING</text>
        <text x={240} y={244}>KITCHEN</text>
        <text x={402} y={244}>LAUNDRY</text>
        <text x={460} y={244}>BATH 3</text>
        <text x={30} y={397} fill="#E3C57F">BALCONY</text>
      </g>

      <text x="18" y="450" fontFamily={mono} fontSize="9" fill="rgba(255,255,255,.5)">
        Illustrative layout — see specification table for exact room dimensions.
      </text>
    </svg>
  );
}

function ThreeBedApt() {
  const mono = "var(--font-plex-mono), monospace";
  return (
    <svg
      viewBox="0 0 540 440"
      className="w-full h-auto"
      role="img"
      aria-label="Schematic floor plan of the Modern 3-Bedroom Apartment"
    >
      <rect width="540" height="440" fill="#0B1F35" />

      {/* Outer walls */}
      <rect
        x="18"
        y="18"
        width="504"
        height="384"
        fill="none"
        stroke="rgba(255,255,255,.9)"
        strokeWidth="4"
      />

      {/* Top row: balcony / kitchen / master suite */}
      <rect
        x={20}
        y={20}
        width={120}
        height={150}
        fill="none"
        stroke="rgba(199,154,59,.85)"
        strokeWidth="1.5"
      />
      <g stroke="rgba(199,154,59,.5)" strokeWidth="1">
        {Array.from({ length: 8 }).map((_, i) => (
          <line key={i} x1={22 + i * 17} y1="22" x2={22 + i * 17 - 18} y2="168" />
        ))}
      </g>

      <g stroke="rgba(255,255,255,.5)" strokeWidth="1.5" fill="none">
        <rect x={140} y={20} width={120} height={150} />
        <path d="M150 30h60M150 38h60" />
        <rect x={150} y={100} width={30} height={22} rx="2" />
      </g>

      <Bed x={268} y={26} w={150} h={110} />
      <Wardrobe x={430} y={26} w={80} h={60} />
      <Bath x={430} y={94} w={80} h={42} />

      <g stroke="rgba(255,255,255,.35)" strokeWidth="2">
        <line x1="140" y1="18" x2="140" y2="170" />
        <line x1="260" y1="18" x2="260" y2="170" />
        <line x1="420" y1="18" x2="420" y2="170" />
      </g>
      <line x1="18" y1="190" x2="522" y2="190" stroke="rgba(255,255,255,.35)" strokeWidth="2" />

      {/* Living + Dining, open plan */}
      <Sofa x={26} y={210} w={130} h={90} />
      <DiningSet x={166} y={210} w={110} h={80} />

      {/* Central hallway */}
      <line
        x1="292"
        y1="190"
        x2="292"
        y2="402"
        stroke="rgba(227,197,127,.5)"
        strokeWidth="1.5"
        strokeDasharray="6 5"
      />
      <line x1="278" y1="190" x2="278" y2="402" stroke="rgba(255,255,255,.35)" strokeWidth="2" />
      <line x1="322" y1="190" x2="322" y2="402" stroke="rgba(255,255,255,.35)" strokeWidth="2" />

      {/* Bedroom 2 + Bathroom 2 */}
      <Bed x={330} y={198} w={90} h={100} />
      <Bath x={330} y={306} w={90} h={62} />

      {/* Bedroom 3 + Wardrobe */}
      <Bed x={428} y={198} w={84} h={100} />
      <Wardrobe x={428} y={306} w={84} h={62} />

      <line x1="420" y1="190" x2="420" y2="402" stroke="rgba(255,255,255,.35)" strokeWidth="2" />

      {/* Entry */}
      <path
        d="M270 402v20M270 422h44M314 422v-20"
        stroke="rgba(255,255,255,.6)"
        strokeWidth="2"
        fill="none"
      />

      {/* Labels */}
      <g fontFamily={mono} fontSize="8.5" fill="#fff" opacity="0.9">
        <text x={26} y={38} fill="#E3C57F">BALCONY</text>
        <text x={148} y={38}>KITCHEN</text>
        <text x={272} y={44}>BEDROOM 1</text>
        <text x={272} y={54} fill="#E3C57F">MASTER</text>
        <text x={434} y={44}>WARDROBE</text>
        <text x={434} y={112}>ENSUITE</text>
        <text x={30} y={230}>LIVING</text>
        <text x={170} y={230}>DINING</text>
        <text x={334} y={216}>BEDROOM 2</text>
        <text x={334} y={324}>BATH 2</text>
        <text x={432} y={216}>BEDROOM 3</text>
        <text x={432} y={324}>WARDROBE</text>
        <text x="284" y="216" fontSize="7.5" fill="#E3C57F">HALLWAY</text>
      </g>

      <text x="18" y="432" fontFamily={mono} fontSize="9" fill="rgba(255,255,255,.5)">
        Illustrative layout — see specification table for exact room dimensions.
      </text>
    </svg>
  );
}

export default function FloorPlanArt({ id }: { id: string }) {
  if (id === "modern-4bed-135") return <FourBedApt />;
  if (id === "modern-3bed-95") return <ThreeBedApt />;
  return null;
}
