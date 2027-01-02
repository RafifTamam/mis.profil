import {
  ArrowUpRight,
  Database,
  FileCode2,
  Github,
  Globe,
  Layers,
  Linkedin,
  Mail,
  Workflow,
} from 'lucide-react';

const ACTION_ICONS = {
  github: Github,
  linkedin: Linkedin,
  email: Mail,
};

const INTEREST_ICONS = {
  systems: Layers,
  web: Globe,
  analysis: Workflow,
  database: Database,
};

const TECH_DOT_COLORS = {
  TypeScript: '#3178C6',
  JavaScript: '#F7DF1E',
  Rust: '#F74C00',
  HTML: '#E34F26',
  CSS: '#38BDF8',
};

// Pixel stars [x, y, size, color, opacity]
const PIXEL_STARS = [
  [36, 28, 2, '#faf5ff', 0.8],
  [84, 52, 2, '#e9d5ff', 0.65],
  [126, 24, 3, '#f5d0fe', 0.85],
  [178, 42, 2, '#ffffff', 0.6],
  [214, 18, 2, '#e9d5ff', 0.7],
  [262, 54, 2, '#fde68a', 0.75],
  [310, 26, 2, '#faf5ff', 0.55],
  [366, 36, 2, '#e9d5ff', 0.5],
  [428, 20, 2, '#f5d0fe', 0.6],
  [496, 30, 2, '#ffffff', 0.55],
  [544, 18, 3, '#e9d5ff', 0.75],
  [596, 46, 2, '#fde68a', 0.8],
  [642, 24, 2, '#faf5ff', 0.7],
  [674, 56, 2, '#f5d0fe', 0.65],
  [818, 30, 3, '#faf5ff', 0.85],
  [846, 62, 2, '#fde68a', 0.75],
  [828, 96, 2, '#e9d5ff', 0.6],
  [62, 108, 2, '#e9d5ff', 0.5],
  [156, 98, 2, '#f5d0fe', 0.55],
  [618, 128, 2, '#e9d5ff', 0.45],
  [712, 134, 2, '#fde68a', 0.55],
  [856, 148, 2, '#faf5ff', 0.5],
];

// Distant pixel buildings [x, y, width, height]
const FAR_BUILDINGS = [
  [0, 206, 44, 134],
  [42, 224, 38, 116],
  [78, 192, 52, 148],
  [128, 232, 46, 108],
  [172, 214, 42, 126],
  [212, 244, 58, 96],
  [268, 230, 48, 110],
  [314, 250, 56, 90],
  [368, 238, 44, 102],
  [410, 254, 62, 86],
  [470, 236, 48, 104],
  [516, 248, 54, 92],
  [568, 226, 46, 114],
  [612, 238, 50, 102],
  [660, 204, 48, 136],
  [706, 222, 44, 118],
  [748, 186, 56, 154],
  [802, 216, 42, 124],
  [842, 198, 38, 142],
];

// Foreground pixel cityscape [x, y, width, height, shade]
const FOREGROUND_BUILDINGS = [
  [0, 222, 54, 118, '#0f081b'],
  [50, 194, 48, 146, '#140b24'],
  [94, 238, 46, 102, '#0d0718'],
  [136, 212, 56, 128, '#130a22'],
  [188, 252, 52, 88, '#0f081b'],
  [236, 266, 56, 74, '#140b24'],
  [288, 256, 48, 84, '#0d0718'],
  [332, 272, 62, 68, '#120920'],
  [390, 262, 50, 78, '#0e071a'],
  [436, 276, 58, 64, '#140b24'],
  [490, 260, 52, 80, '#0d0718'],
  [538, 270, 56, 70, '#130a22'],
  [590, 248, 52, 92, '#0f081b'],
  [638, 224, 54, 116, '#140b24'],
  [688, 246, 46, 94, '#0d0718'],
  [730, 202, 58, 138, '#130a22'],
  [784, 230, 50, 110, '#0f081b'],
  [830, 188, 50, 152, '#140b24'],
];

// Lit pixel windows [x, y, w, h, color, opacity]
const CITY_WINDOWS = [
  // Far-left buildings
  [10, 234, 6, 6, '#e9d5ff', 0.72],
  [22, 234, 6, 6, '#fde68a', 0.85],
  [10, 248, 6, 6, '#c084fc', 0.55],
  [34, 248, 6, 6, '#fde68a', 0.75],
  [22, 262, 6, 6, '#e9d5ff', 0.65],
  [10, 276, 6, 6, '#fde68a', 0.8],
  [34, 290, 6, 6, '#c084fc', 0.5],

  // Tall left tower (x:50..98, y:194)
  [60, 206, 6, 6, '#fde68a', 0.9],
  [72, 206, 6, 6, '#e9d5ff', 0.75],
  [84, 206, 6, 6, '#fde68a', 0.82],
  [60, 220, 6, 6, '#c084fc', 0.65],
  [84, 220, 6, 6, '#fde68a', 0.88],
  [72, 234, 6, 6, '#f5d0fe', 0.7],
  [60, 248, 6, 6, '#fde68a', 0.8],
  [72, 248, 6, 6, '#c084fc', 0.55],
  [84, 262, 6, 6, '#e9d5ff', 0.72],
  [60, 276, 6, 6, '#fde68a', 0.75],
  [72, 290, 6, 6, '#c084fc', 0.6],

  // Mid-left cluster (x:94..240)
  [104, 250, 5, 5, '#c084fc', 0.65],
  [116, 250, 5, 5, '#fde68a', 0.8],
  [104, 264, 5, 5, '#e9d5ff', 0.55],
  [124, 278, 5, 5, '#fde68a', 0.75],

  [146, 224, 6, 6, '#e9d5ff', 0.78],
  [158, 224, 6, 6, '#fde68a', 0.85],
  [170, 224, 6, 6, '#c084fc', 0.6],
  [146, 238, 6, 6, '#fde68a', 0.82],
  [170, 238, 6, 6, '#f5d0fe', 0.72],
  [158, 252, 6, 6, '#e9d5ff', 0.68],
  [146, 266, 6, 6, '#c084fc', 0.58],
  [170, 266, 6, 6, '#fde68a', 0.85],
  [158, 280, 6, 6, '#fde68a', 0.75],

  [198, 264, 5, 5, '#fde68a', 0.8],
  [210, 264, 5, 5, '#c084fc', 0.6],
  [222, 276, 5, 5, '#e9d5ff', 0.7],
  [198, 288, 5, 5, '#fde68a', 0.72],

  // Center low-rise skyline (x:236..642)
  [248, 278, 5, 5, '#e9d5ff', 0.68],
  [260, 278, 5, 5, '#fde68a', 0.82],
  [272, 290, 5, 5, '#c084fc', 0.58],
  [248, 294, 5, 5, '#fde68a', 0.7],

  [298, 268, 5, 5, '#fde68a', 0.84],
  [310, 268, 5, 5, '#c084fc', 0.65],
  [322, 280, 5, 5, '#e9d5ff', 0.72],
  [298, 292, 5, 5, '#f5d0fe', 0.62],

  [344, 284, 5, 5, '#c084fc', 0.68],
  [356, 284, 5, 5, '#fde68a', 0.8],
  [370, 284, 5, 5, '#e9d5ff', 0.62],
  [356, 296, 5, 5, '#fde68a', 0.72],

  [400, 274, 5, 5, '#fde68a', 0.85],
  [414, 274, 5, 5, '#e9d5ff', 0.7],
  [426, 286, 5, 5, '#c084fc', 0.6],
  [400, 296, 5, 5, '#fde68a', 0.75],

  [448, 288, 5, 5, '#e9d5ff', 0.68],
  [462, 288, 5, 5, '#fde68a', 0.82],
  [476, 288, 5, 5, '#c084fc', 0.55],
  [462, 300, 5, 5, '#f5d0fe', 0.65],

  [502, 272, 5, 5, '#fde68a', 0.84],
  [514, 272, 5, 5, '#c084fc', 0.64],
  [526, 284, 5, 5, '#e9d5ff', 0.72],
  [502, 296, 5, 5, '#fde68a', 0.75],

  [550, 282, 5, 5, '#c084fc', 0.66],
  [562, 282, 5, 5, '#fde68a', 0.82],
  [576, 294, 5, 5, '#e9d5ff', 0.64],
  [550, 296, 5, 5, '#fde68a', 0.74],

  [602, 260, 5, 5, '#fde68a', 0.86],
  [614, 260, 5, 5, '#e9d5ff', 0.72],
  [626, 272, 5, 5, '#c084fc', 0.65],
  [602, 284, 5, 5, '#fde68a', 0.78],

  // Tall right skyline cluster (x:638..880)
  [648, 236, 6, 6, '#e9d5ff', 0.76],
  [660, 236, 6, 6, '#fde68a', 0.88],
  [672, 236, 6, 6, '#c084fc', 0.62],
  [648, 250, 6, 6, '#fde68a', 0.82],
  [672, 250, 6, 6, '#f5d0fe', 0.72],
  [660, 264, 6, 6, '#c084fc', 0.6],
  [648, 278, 6, 6, '#e9d5ff', 0.7],
  [672, 278, 6, 6, '#fde68a', 0.8],

  [698, 258, 5, 5, '#c084fc', 0.66],
  [710, 258, 5, 5, '#fde68a', 0.82],
  [710, 272, 5, 5, '#e9d5ff', 0.68],
  [698, 286, 5, 5, '#fde68a', 0.76],

  // Tall moonlit tower (x:730..788, y:202)
  [740, 214, 6, 6, '#fde68a', 0.92],
  [752, 214, 6, 6, '#e9d5ff', 0.8],
  [764, 214, 6, 6, '#fde68a', 0.86],
  [776, 214, 6, 6, '#c084fc', 0.65],
  [740, 228, 6, 6, '#c084fc', 0.68],
  [764, 228, 6, 6, '#fde68a', 0.88],
  [752, 242, 6, 6, '#f5d0fe', 0.74],
  [776, 242, 6, 6, '#fde68a', 0.82],
  [740, 256, 6, 6, '#fde68a', 0.84],
  [764, 256, 6, 6, '#e9d5ff', 0.72],
  [752, 270, 6, 6, '#c084fc', 0.62],
  [776, 270, 6, 6, '#fde68a', 0.8],
  [740, 284, 6, 6, '#e9d5ff', 0.68],

  // Far-right towers (x:784..880)
  [794, 242, 5, 5, '#e9d5ff', 0.72],
  [806, 242, 5, 5, '#fde68a', 0.84],
  [818, 256, 5, 5, '#c084fc', 0.64],
  [794, 270, 5, 5, '#fde68a', 0.78],

  [840, 200, 6, 6, '#fde68a', 0.9],
  [852, 200, 6, 6, '#e9d5ff', 0.78],
  [864, 200, 6, 6, '#fde68a', 0.85],
  [840, 214, 6, 6, '#c084fc', 0.66],
  [864, 214, 6, 6, '#f5d0fe', 0.75],
  [852, 228, 6, 6, '#fde68a', 0.86],
  [840, 242, 6, 6, '#e9d5ff', 0.72],
  [864, 242, 6, 6, '#fde68a', 0.82],
  [852, 256, 6, 6, '#c084fc', 0.64],
  [840, 270, 6, 6, '#fde68a', 0.8],
  [864, 284, 6, 6, '#e9d5ff', 0.7],
];

function LofiPixelNightscape() {
  return (
    <svg
      viewBox="0 0 880 340"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none select-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    >
      <defs>
        {/* Lofi night sky gradient: deep midnight purple to warm magenta-lavender horizon */}
        <linearGradient id="lofiSkyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#0e071a" />
          <stop offset="34%" stopColor="#1e1038" />
          <stop offset="66%" stopColor="#3c1b63" />
          <stop offset="88%" stopColor="#6a2c85" />
          <stop offset="100%" stopColor="#8d3f9c" />
        </linearGradient>

        {/* Full Moon radial glow */}
        <radialGradient id="lofiMoonAura" cx="762" cy="70" r="148" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#f5ecff" stopOpacity="0.46" />
          <stop offset="32%" stopColor="#c084fc" stopOpacity="0.22" />
          <stop offset="68%" stopColor="#a855f7" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#1e1038" stopOpacity="0" />
        </radialGradient>

        {/* Soft magenta-lavender horizon mist between distant and foreground skyline */}
        <linearGradient id="lofiHorizonMist" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#d946ef" stopOpacity="0" />
          <stop offset="55%" stopColor="#c084fc" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#120920" stopOpacity="0.25" />
        </linearGradient>

        {/* Moon disc gradient */}
        <radialGradient id="lofiMoonDisc" cx="42%" cy="38%" r="65%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="65%" stopColor="#f5ecff" />
          <stop offset="100%" stopColor="#d8b4fe" />
        </radialGradient>
      </defs>

      {/* Night Sky Canvas */}
      <rect width="880" height="340" fill="url(#lofiSkyGrad)" />
      <rect width="880" height="340" fill="url(#lofiMoonAura)" />

      {/* Pixel Stars */}
      <g shapeRendering="crispEdges">
        {PIXEL_STARS.map(([x, y, size, color, opacity], idx) => (
          <rect
            key={idx}
            x={x}
            y={y}
            width={size}
            height={size}
            fill={color}
            opacity={opacity}
          />
        ))}

        {/* Pixel 5-point plus sparkles */}
        <g fill="#faf5ff" opacity="0.88">
          <rect x="698" y="34" width="2" height="6" />
          <rect x="696" y="36" width="6" height="2" />

          <rect x="196" y="66" width="2" height="6" />
          <rect x="194" y="68" width="6" height="2" />

          <rect x="836" y="114" width="2" height="6" fill="#fde68a" />
          <rect x="834" y="116" width="6" height="2" fill="#fde68a" />
        </g>
      </g>

      {/* Glowing Full Moon (Upper Right) */}
      <circle cx="762" cy="70" r="46" fill="#e9d5ff" opacity="0.11" />
      <circle cx="762" cy="70" r="34" fill="#f3e8ff" opacity="0.18" />
      <circle cx="762" cy="70" r="26" fill="url(#lofiMoonDisc)" />
      {/* Subtle pixel moon craters */}
      <g shapeRendering="crispEdges" fill="#c084fc" opacity="0.28">
        <rect x="748" y="58" width="6" height="4" />
        <rect x="768" y="62" width="8" height="6" />
        <rect x="754" y="74" width="10" height="4" />
        <rect x="772" y="78" width="4" height="4" />
      </g>

      {/* Layered Pixel Clouds (Soft silhouettes hugging the moon & left sky) */}
      <g shapeRendering="crispEdges">
        {/* Upper-left drifting pixel cloud */}
        <g opacity="0.62">
          <rect x="54" y="72" width="116" height="8" fill="#2b144c" />
          <rect x="72" y="64" width="76" height="8" fill="#321857" />
          <rect x="92" y="58" width="40" height="6" fill="#3d1e68" />
          <rect x="96" y="58" width="32" height="2" fill="#7e3fa8" opacity="0.6" />
        </g>

        {/* Cloud overlapping lower edge of full moon (moonlit top rim) */}
        <g opacity="0.88">
          <rect x="646" y="96" width="166" height="10" fill="#241140" />
          <rect x="668" y="88" width="124" height="8" fill="#2f1752" />
          <rect x="706" y="82" width="62" height="6" fill="#3f206c" />
          {/* Moonlit lavender rim pixels */}
          <rect x="708" y="82" width="58" height="2" fill="#d8b4fe" opacity="0.72" />
          <rect x="676" y="88" width="32" height="2" fill="#c084fc" opacity="0.45" />
          <rect x="768" y="88" width="20" height="2" fill="#c084fc" opacity="0.55" />
        </g>

        {/* Lower-right layered cloud */}
        <g opacity="0.72">
          <rect x="742" y="124" width="132" height="10" fill="#200f39" />
          <rect x="764" y="116" width="88" height="8" fill="#2a154a" />
          <rect x="782" y="112" width="44" height="4" fill="#6b3596" opacity="0.65" />
        </g>

        {/* Mid-left atmospheric cloud */}
        <g opacity="0.48">
          <rect x="144" y="132" width="128" height="8" fill="#261244" />
          <rect x="168" y="126" width="76" height="6" fill="#35195e" />
        </g>
      </g>

      {/* Distant Pixel City Skyline (Full width 0 -> 880) */}
      <g shapeRendering="crispEdges">
        {FAR_BUILDINGS.map(([x, y, w, h], idx) => (
          <rect
            key={idx}
            x={x}
            y={y}
            width={w}
            height={h}
            fill="#241242"
            opacity="0.86"
          />
        ))}
        {/* Faint distant skyline lights */}
        <g fill="#c084fc" opacity="0.28">
          <rect x="90" y="202" width="4" height="4" />
          <rect x="104" y="202" width="4" height="4" />
          <rect x="90" y="214" width="4" height="4" />
          <rect x="184" y="224" width="4" height="4" />
          <rect x="196" y="224" width="4" height="4" />
          <rect x="672" y="214" width="4" height="4" />
          <rect x="686" y="214" width="4" height="4" />
          <rect x="762" y="196" width="4" height="4" />
          <rect x="776" y="196" width="4" height="4" />
          <rect x="762" y="208" width="4" height="4" />
        </g>
      </g>

      {/* Soft Horizon Mist */}
      <rect y="190" width="880" height="150" fill="url(#lofiHorizonMist)" />

      {/* Foreground Pixel City Skyline (Edge-to-Edge 0 -> 880) */}
      <g shapeRendering="crispEdges">
        {/* Rooftop antennas, stepped crowns & water towers */}
        <rect x="68" y="180" width="4" height="14" fill="#140b24" />
        <rect x="68" y="178" width="4" height="3" fill="#f472b6" opacity="0.9" />
        <rect x="150" y="202" width="24" height="10" fill="#130a22" />
        <rect x="656" y="214" width="18" height="10" fill="#140b24" />
        <rect x="756" y="184" width="4" height="18" fill="#130a22" />
        <rect x="756" y="182" width="4" height="3" fill="#f472b6" opacity="0.95" />
        <rect x="844" y="178" width="22" height="10" fill="#140b24" />
        <rect x="854" y="168" width="3" height="10" fill="#140b24" />
        <rect x="854" y="166" width="3" height="3" fill="#c084fc" opacity="0.9" />

        {/* Main building blocks */}
        {FOREGROUND_BUILDINGS.map(([x, y, w, h, fill], idx) => (
          <rect key={idx} x={x} y={y} width={w} height={h} fill={fill} />
        ))}

        {/* Subtle moonlight edge highlight along select building roofs */}
        <g fill="#c084fc" opacity="0.22">
          <rect x="50" y="194" width="48" height="2" />
          <rect x="136" y="212" width="56" height="2" />
          <rect x="638" y="224" width="54" height="2" />
          <rect x="730" y="202" width="58" height="2" />
          <rect x="830" y="188" width="50" height="2" />
        </g>

        {/* Glowing Pixel Windows (Pastel Purple & Warm Yellow) */}
        {CITY_WINDOWS.map(([x, y, w, h, fill, opacity], idx) => (
          <rect
            key={idx}
            x={x}
            y={y}
            width={w}
            height={h}
            fill={fill}
            opacity={opacity}
          />
        ))}
      </g>
    </svg>
  );
}

export default function HeroBanner({ hero, profile }) {
  const formattedSubtitle = (hero?.subtitle || '').replace(
    /\s+(at|di)\s+/i,
    ' • '
  );

  return (
    <section
      id="overview"
      aria-label={hero?.name || 'Overview'}
      className="scroll-mt-20 rounded-xl border border-[#262b36] bg-[#13161f] overflow-hidden"
    >
      {/* Top GitHub README Header Bar */}
      <div className="flex items-center justify-between gap-2 border-b border-[#262b36] bg-[#161b22]/75 px-4 sm:px-6 py-2.5">
        <div className="min-w-0 inline-flex items-center gap-2 font-mono text-xs text-[#8b949e]">
          <FileCode2
            className="h-3.5 w-3.5 shrink-0 text-[#c084fc]"
            aria-hidden="true"
          />
          <span className="truncate">
            {profile?.username || 'RafifTamam'}{' '}
            <span className="text-[#8b949e]/60">/</span>{' '}
            <span className="text-[#f0f6fc]/90">README.md</span>
          </span>
        </div>

        <span
          className="h-2 w-2 shrink-0 rounded-full bg-[#a855f7]/80 shadow-[0_0_8px_rgba(168,85,247,0.8)]"
          aria-hidden="true"
        />
      </div>

      {/* Main Banner & Centered Split Badges Body */}
      <div className="p-4 sm:p-6 space-y-4">
        {/* Lofi Pixel Nightscape Banner */}
        <div className="relative overflow-hidden rounded-xl border border-[#a855f7]/30 bg-[#140b24] px-4 py-8 sm:px-8 sm:py-10">
          <LofiPixelNightscape />

          {/* Protective soft radial & vertical scrim for crisp centered text readability */}
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_44%,rgba(12,8,24,0.78)_0%,rgba(16,10,30,0.52)_55%,rgba(16,10,30,0.16)_100%)]"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center text-center">
            {/* Row 1: Monospace terminal greeting with blinking cursor */}
            <p className="inline-flex items-center gap-1.5 rounded-full border border-[#a855f7]/30 bg-[#0d1117]/65 px-3 py-0.5 font-mono text-xs sm:text-[13px] font-medium text-[#d8b4fe] backdrop-blur-sm">
              <span>{hero?.terminalPrompt}</span>
              <span
                className="inline-block h-3.5 w-1.5 rounded-[1px] bg-[#c084fc] animate-terminal-blink"
                aria-hidden="true"
              />
            </p>

            {/* Row 2: Name with subtle vertical purple accent bar */}
            <div className="mt-3.5 inline-flex items-center justify-center gap-2.5 sm:gap-3">
              <span
                className="h-7 sm:h-9 w-1 shrink-0 rounded-full bg-gradient-to-b from-[#e9d5ff] via-[#a855f7] to-[#7e22ce] shadow-[0_0_12px_rgba(168,85,247,0.85)]"
                aria-hidden="true"
              />
              <h2 className="text-xl sm:text-3xl lg:text-[34px] font-bold uppercase tracking-[0.05em] text-[#f0f6fc] leading-tight drop-shadow-[0_2px_10px_rgba(13,17,23,0.85)]">
                {hero?.name}
              </h2>
            </div>

            {/* Row 3: Major & University Subtitle */}
            <p className="mt-2 font-mono text-[11px] sm:text-xs font-medium uppercase tracking-[0.12em] text-[#e9d5ff]/95 drop-shadow-[0_1px_6px_rgba(13,17,23,0.9)]">
              {formattedSubtitle}
            </p>

            {/* Row 4: Focus Area Pills with lucide-react icons */}
            {hero?.interestPills?.length > 0 && (
              <div
                role="list"
                aria-label={hero?.interestPillsLabel || 'Focus areas'}
                className="mt-5 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2"
              >
                {hero.interestPills.map((pill) => {
                  const pillObj =
                    typeof pill === 'string'
                      ? { id: pill, label: pill }
                      : pill;
                  const Icon = INTEREST_ICONS[pillObj.id] || Layers;

                  return (
                    <span
                      key={pillObj.id}
                      role="listitem"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#a855f7]/40 bg-[#0d1117]/75 backdrop-blur-sm px-2.5 py-1 text-[11px] font-medium text-[#f0f6fc]/95 transition-colors duration-150 hover:border-[#c084fc]/70 hover:bg-[#161b22]/85"
                    >
                      <Icon
                        className="h-3 w-3 shrink-0 text-[#c084fc]"
                        aria-hidden="true"
                      />
                      <span>{pillObj.label}</span>
                    </span>
                  );
                })}
              </div>
            )}

            {/* Row 5: Core Languages / Tech Chips Used in Projects */}
            {hero?.techPills?.length > 0 && (
              <div
                role="list"
                aria-label={
                  hero?.techPillsLabel ||
                  'Technologies used across projects and explorations'
                }
                title={hero?.techPillsLabel}
                className="mt-2 flex flex-wrap items-center justify-center gap-1.5"
              >
                {hero.techPills.map((tech) => {
                  const pillTitle = hero?.techPillTitleSuffix
                    ? `${tech} — ${hero.techPillTitleSuffix}`
                    : tech;

                  return (
                    <span
                      key={tech}
                      role="listitem"
                      title={pillTitle}
                      aria-label={pillTitle}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#262b36]/90 bg-[#0d1117]/80 backdrop-blur-sm px-2.5 py-0.5 font-mono text-[11px] text-[#d8b4fe] transition-colors duration-150 hover:border-[#a855f7]/60"
                    >
                      <span
                        className="h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{
                          backgroundColor: TECH_DOT_COLORS[tech] || '#c084fc',
                        }}
                        aria-hidden="true"
                      />
                      <span>{tech}</span>
                    </span>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Center-Aligned Two-Tone Shields.io-Style Badges (2 Organized Rows) */}
        <div className="space-y-2 pt-0.5">
          {/* Row 1: Metadata badges (focus, campus, status) */}
          {hero?.splitBadges?.length > 0 && (
            <div className="flex flex-wrap items-center justify-center gap-2">
              {hero.splitBadges.map((badge) => (
                <span
                  key={badge.label}
                  className="max-w-full inline-flex items-center overflow-hidden rounded-md border border-[#262b36] font-mono text-[11px] leading-none"
                >
                  <span className="shrink-0 bg-[#161b22] px-2.5 py-1.5 text-[#8b949e]">
                    {badge.label}
                  </span>
                  <span className="min-w-0 truncate border-l border-[#a855f7]/35 bg-[#a855f7]/15 px-2.5 py-1.5 font-medium text-[#d8b4fe]">
                    {badge.value}
                  </span>
                </span>
              ))}
            </div>
          )}

          {/* Row 2: Quick-action profile badges (github, linkedin, email) */}
          {profile?.professionalLinks?.length > 0 && (
            <div className="flex flex-wrap items-center justify-center gap-2">
              {profile.professionalLinks.map((link) => {
                const Icon = ACTION_ICONS[link.id];
                const isExternal = /^https?:\/\//i.test(link.url);

                return (
                  <a
                    key={link.id}
                    href={link.url}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    className="group max-w-full inline-flex items-center overflow-hidden rounded-md border border-[#262b36] hover:border-[#a855f7]/60 font-mono text-[11px] leading-none transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a855f7] focus-visible:ring-offset-2 focus-visible:ring-offset-[#13161f]"
                  >
                    <span className="shrink-0 inline-flex items-center gap-1.5 bg-[#161b22] px-2.5 py-1.5 text-[#8b949e] group-hover:text-[#f0f6fc] transition-colors duration-150">
                      {Icon && (
                        <Icon className="h-3 w-3 shrink-0" aria-hidden="true" />
                      )}
                      <span>{link.label.toLowerCase()}</span>
                    </span>
                    <span className="min-w-0 inline-flex items-center gap-1 border-l border-[#a855f7]/35 bg-[#2d1b4e]/80 group-hover:bg-[#a855f7]/30 px-2.5 py-1.5 font-medium text-[#e9d5ff] transition-colors duration-150">
                      <span className="max-w-[165px] sm:max-w-[210px] truncate">
                        {link.handle}
                      </span>
                      <ArrowUpRight
                        className="h-3 w-3 shrink-0 text-[#c084fc]"
                        aria-hidden="true"
                      />
                    </span>
                  </a>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
