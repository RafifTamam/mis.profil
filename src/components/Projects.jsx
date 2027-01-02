import { useId } from 'react';
import { ArrowUpRight, ExternalLink, Eye, FolderGit2 } from 'lucide-react';

// Shared mini pixel stars for project thumbnails [x, y, size, color, opacity]
const THUMB_STARS = [
  [30, 22, 2, '#faf5ff', 0.7],
  [78, 36, 2, '#e9d5ff', 0.55],
  [118, 18, 2, '#fde68a', 0.7],
  [184, 16, 2, '#f5d0fe', 0.6],
  [272, 18, 2, '#faf5ff', 0.65],
  [324, 24, 2, '#e9d5ff', 0.6],
  [362, 16, 2, '#fde68a', 0.75],
  [456, 28, 2, '#faf5ff', 0.75],
  [446, 76, 2, '#e9d5ff', 0.55],
  [48, 86, 2, '#f5d0fe', 0.5],
  [92, 64, 2, '#faf5ff', 0.45],
  [384, 96, 2, '#e9d5ff', 0.5],
];

// Thin bottom pixel cityscape silhouette [x, y, w, h, fill]
const THUMB_CITY = [
  [0, 164, 30, 26, '#10081d'],
  [28, 156, 26, 34, '#150b26'],
  [52, 168, 28, 22, '#0d0718'],
  [78, 160, 32, 30, '#130a22'],
  [108, 172, 36, 18, '#0f081b'],
  [142, 166, 34, 24, '#140b24'],
  [174, 174, 40, 16, '#0d0718'],
  [212, 170, 44, 20, '#120920'],
  [254, 174, 38, 16, '#0e071a'],
  [290, 168, 36, 22, '#140b24'],
  [324, 162, 32, 28, '#0f081b'],
  [354, 170, 34, 20, '#130a22'],
  [386, 158, 32, 32, '#150b26'],
  [416, 166, 28, 24, '#0d0718'],
  [442, 154, 38, 36, '#140b24'],
];

// Tiny lit pixel windows on thumbnail skyline [x, y, fill, opacity]
const THUMB_WINDOWS = [
  [8, 172, '#fde68a', 0.85],
  [18, 178, '#e9d5ff', 0.65],
  [34, 164, '#fde68a', 0.9],
  [42, 164, '#c084fc', 0.7],
  [34, 174, '#e9d5ff', 0.75],
  [60, 176, '#fde68a', 0.75],
  [86, 168, '#c084fc', 0.75],
  [96, 168, '#fde68a', 0.85],
  [86, 178, '#fde68a', 0.7],
  [118, 178, '#e9d5ff', 0.65],
  [152, 174, '#fde68a', 0.8],
  [226, 178, '#c084fc', 0.65],
  [302, 176, '#fde68a', 0.78],
  [332, 170, '#e9d5ff', 0.75],
  [342, 178, '#fde68a', 0.82],
  [364, 178, '#c084fc', 0.7],
  [394, 166, '#fde68a', 0.9],
  [404, 166, '#e9d5ff', 0.75],
  [394, 176, '#c084fc', 0.65],
  [424, 174, '#fde68a', 0.8],
  [450, 162, '#fde68a', 0.9],
  [460, 162, '#e9d5ff', 0.75],
  [468, 170, '#fde68a', 0.85],
  [450, 174, '#c084fc', 0.7],
];

export function ProjectIllustration({ variant = 'violet-grid' }) {
  const rawId = useId();
  const uid = rawId.replace(/:/g, '');

  const skyGradId = `proj-sky-${uid}`;
  const moonAuraId = `proj-aura-${uid}`;
  const moonDiscId = `proj-moon-${uid}`;
  const posterGradId = `proj-poster-${uid}`;
  const progressGradId = `proj-prog-${uid}`;

  return (
    <svg
      viewBox="0 0 480 190"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none select-none h-full w-full"
      aria-hidden="true"
    >
      <defs>
        {/* Cohesive Lofi Pixel Nightscape sky gradient */}
        <linearGradient id={skyGradId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#0f071c" />
          <stop offset="42%" stopColor="#21113b" />
          <stop offset="78%" stopColor="#421c68" />
          <stop offset="100%" stopColor="#72308a" />
        </linearGradient>

        {/* Full moon radial glow */}
        <radialGradient
          id={moonAuraId}
          cx="416"
          cy="40"
          r="92"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#f5ecff" stopOpacity="0.4" />
          <stop offset="40%" stopColor="#c084fc" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#21113b" stopOpacity="0" />
        </radialGradient>

        <radialGradient id={moonDiscId} cx="42%" cy="38%" r="65%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="68%" stopColor="#f5ecff" />
          <stop offset="100%" stopColor="#d8b4fe" />
        </radialGradient>

        <linearGradient id={posterGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3b1b64" />
          <stop offset="55%" stopColor="#6b21a8" />
          <stop offset="100%" stopColor="#a855f7" />
        </linearGradient>

        <linearGradient id={progressGradId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#a855f7" />
          <stop offset="100%" stopColor="#e879f9" />
        </linearGradient>
      </defs>

      {/* Base Lofi Night Sky */}
      <rect width="480" height="190" fill={`url(#${skyGradId})`} />
      <rect width="480" height="190" fill={`url(#${moonAuraId})`} />

      {/* Crisp Pixel Stars */}
      <g shapeRendering="crispEdges">
        {THUMB_STARS.map(([x, y, size, fill, opacity], idx) => (
          <rect
            key={idx}
            x={x}
            y={y}
            width={size}
            height={size}
            fill={fill}
            opacity={opacity}
          />
        ))}
        {/* Pixel sparkle near moon */}
        <g fill="#faf5ff" opacity="0.82">
          <rect x="378" y="28" width="2" height="6" />
          <rect x="376" y="30" width="6" height="2" />
        </g>
      </g>

      {/* Glowing Full Moon & Stepped Pixel Cloud */}
      <circle cx="416" cy="40" r="24" fill="#e9d5ff" opacity="0.14" />
      <circle cx="416" cy="40" r="15" fill={`url(#${moonDiscId})`} />
      <g shapeRendering="crispEdges">
        <rect x="408" y="34" width="4" height="3" fill="#c084fc" opacity="0.28" />
        <rect x="418" y="40" width="5" height="3" fill="#c084fc" opacity="0.26" />
        {/* Cloud hugging moon rim */}
        <rect x="378" y="54" width="76" height="6" fill="#251242" opacity="0.82" />
        <rect x="392" y="49" width="48" height="5" fill="#321857" opacity="0.85" />
        <rect x="396" y="49" width="38" height="2" fill="#d8b4fe" opacity="0.55" />
      </g>

      {/* Subtle Perspective Horizon Grid */}
      <g stroke="#c084fc" strokeWidth="0.7" opacity="0.17">
        <line x1="0" y1="138" x2="480" y2="138" />
        <line x1="0" y1="150" x2="480" y2="150" />
        <line x1="0" y1="164" x2="480" y2="164" />
        <line x1="72" y1="130" x2="20" y2="190" />
        <line x1="156" y1="130" x2="128" y2="190" />
        <line x1="240" y1="130" x2="240" y2="190" />
        <line x1="324" y1="130" x2="352" y2="190" />
        <line x1="408" y1="130" x2="460" y2="190" />
      </g>

      {/* Thin Full-Width Pixel Cityscape Silhouette at Bottom */}
      <g shapeRendering="crispEdges">
        {THUMB_CITY.map(([x, y, w, h, fill], idx) => (
          <rect key={idx} x={x} y={y} width={w} height={h} fill={fill} />
        ))}
        {THUMB_WINDOWS.map(([x, y, fill, opacity], idx) => (
          <rect
            key={idx}
            x={x}
            y={y}
            width="4"
            height="4"
            fill={fill}
            opacity={opacity}
          />
        ))}
      </g>

      {/* PROJECT 01: Kerjakan-Yuk — Local-First Browser Extension Checklist */}
      {variant === 'violet-grid' && (
        <g>
          {/* Subtle central glow behind extension window */}
          <ellipse
            cx="240"
            cy="94"
            rx="120"
            ry="58"
            fill="#a855f7"
            opacity="0.16"
          />

          {/* Browser Extension Popup Frame */}
          <rect
            x="138"
            y="26"
            width="204"
            height="126"
            rx="10"
            fill="#0f131c"
            fillOpacity="0.94"
            stroke="#a855f7"
            strokeOpacity="0.72"
            strokeWidth="1.4"
          />

          {/* Extension Top Bar */}
          <path
            d="M148 26 H332 A10 10 0 0 1 342 36 V49 H138 V36 A10 10 0 0 1 148 26 Z"
            fill="#161b26"
          />
          <line
            x1="138"
            y1="49"
            x2="342"
            y2="49"
            stroke="#262b36"
            strokeWidth="1"
          />

          {/* Mini Window Dots + Extension Title Bar */}
          <circle cx="151" cy="37.5" r="2.6" fill="#fb7185" opacity="0.9" />
          <circle cx="160" cy="37.5" r="2.6" fill="#fbbf24" opacity="0.9" />
          <circle cx="169" cy="37.5" r="2.6" fill="#a855f7" opacity="0.95" />
          <rect
            x="180"
            y="35"
            width="52"
            height="5"
            rx="2.5"
            fill="#f0f6fc"
            opacity="0.82"
          />

          {/* Local-Only Pill in Extension Header */}
          <rect
            x="284"
            y="31.5"
            width="48"
            height="12"
            rx="6"
            fill="#2d1b4e"
            stroke="#c084fc"
            strokeOpacity="0.55"
            strokeWidth="0.9"
          />
          <circle cx="292.5" cy="37.5" r="2.2" fill="#4ade80" />
          <rect
            x="298"
            y="35.8"
            width="26"
            height="3.4"
            rx="1.7"
            fill="#e9d5ff"
            opacity="0.85"
          />

          {/* Slim Task Progress Bar */}
          <rect
            x="150"
            y="57"
            width="180"
            height="4"
            rx="2"
            fill="#1f2433"
          />
          <rect
            x="150"
            y="57"
            width="122"
            height="4"
            rx="2"
            fill={`url(#${progressGradId})`}
          />

          {/* Checklist Item 1 (Completed) */}
          <rect
            x="150"
            y="68"
            width="180"
            height="22"
            rx="5"
            fill="#161b26"
            stroke="#262b36"
            strokeWidth="0.9"
          />
          <rect
            x="158"
            y="73.5"
            width="11"
            height="11"
            rx="3"
            fill="#a855f7"
          />
          <path
            d="M160.8 79 L162.8 81 L166.5 76.8"
            fill="none"
            stroke="#ffffff"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect
            x="176"
            y="77"
            width="84"
            height="4"
            rx="2"
            fill="#8b949e"
            opacity="0.6"
          />
          <line
            x1="175"
            y1="79"
            x2="262"
            y2="79"
            stroke="#c084fc"
            strokeWidth="0.9"
            opacity="0.45"
          />

          {/* Checklist Item 2 (Completed) */}
          <rect
            x="150"
            y="95"
            width="180"
            height="22"
            rx="5"
            fill="#161b26"
            stroke="#262b36"
            strokeWidth="0.9"
          />
          <rect
            x="158"
            y="100.5"
            width="11"
            height="11"
            rx="3"
            fill="#a855f7"
          />
          <path
            d="M160.8 106 L162.8 108 L166.5 103.8"
            fill="none"
            stroke="#ffffff"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect
            x="176"
            y="104"
            width="68"
            height="4"
            rx="2"
            fill="#8b949e"
            opacity="0.55"
          />
          <line
            x1="175"
            y1="106"
            x2="246"
            y2="106"
            stroke="#c084fc"
            strokeWidth="0.9"
            opacity="0.45"
          />

          {/* Checklist Item 3 (Active / Pending) */}
          <rect
            x="150"
            y="122"
            width="180"
            height="22"
            rx="5"
            fill="#1a1529"
            stroke="#a855f7"
            strokeOpacity="0.48"
            strokeWidth="1"
          />
          <rect
            x="158"
            y="127.5"
            width="11"
            height="11"
            rx="3"
            fill="#0d1117"
            stroke="#c084fc"
            strokeWidth="1.3"
          />
          <rect
            x="176"
            y="131"
            width="96"
            height="4.2"
            rx="2"
            fill="#f0f6fc"
            opacity="0.9"
          />
          <rect
            x="284"
            y="129.5"
            width="28"
            height="7"
            rx="3.5"
            fill="#a855f7"
            fillOpacity="0.28"
          />

          {/* Floating Padlock / Local Privacy Badge */}
          <g transform="translate(338, 142)">
            <circle
              cx="0"
              cy="0"
              r="15"
              fill="#140b24"
              stroke="#c084fc"
              strokeWidth="1.5"
            />
            <path
              d="M-4 -1.5 V-4.5 A4 4 0 0 1 4 -4.5 V-1.5"
              fill="none"
              stroke="#e9d5ff"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <rect
              x="-6.5"
              y="-1.5"
              width="13"
              height="9.5"
              rx="2.2"
              fill="#a855f7"
            />
            <circle cx="0" cy="3.2" r="1.4" fill="#0f071c" />
          </g>
        </g>
      )}

      {/* PROJECT 02: WatchSpin — Weighted Movie Card Roulette */}
      {variant !== 'violet-grid' && (
        <g>
          {/* Ambient Roulette Wheel Halo & Dashed Orbit */}
          <circle cx="240" cy="96" r="68" fill="#a855f7" opacity="0.11" />
          <circle
            cx="240"
            cy="96"
            r="64"
            fill="none"
            stroke="#c084fc"
            strokeWidth="1.2"
            strokeDasharray="5 5"
            opacity="0.45"
          />
          <circle
            cx="240"
            cy="96"
            r="52"
            fill="none"
            stroke="#a855f7"
            strokeWidth="0.9"
            opacity="0.3"
          />

          {/* Left Tilted Roulette Card */}
          <g transform="rotate(-12 162 102)">
            <rect
              x="128"
              y="52"
              width="66"
              height="94"
              rx="8"
              fill="#140c24"
              fillOpacity="0.92"
              stroke="#a855f7"
              strokeOpacity="0.45"
              strokeWidth="1.2"
            />
            <rect
              x="136"
              y="60"
              width="50"
              height="52"
              rx="5"
              fill="#231340"
            />
            <polygon
              points="157,79 157,93 169,86"
              fill="#c084fc"
              opacity="0.55"
            />
            <rect
              x="136"
              y="120"
              width="38"
              height="4"
              rx="2"
              fill="#c084fc"
              opacity="0.45"
            />
            <rect
              x="136"
              y="129"
              width="28"
              height="3.5"
              rx="1.75"
              fill="#8b949e"
              opacity="0.4"
            />
          </g>

          {/* Right Tilted Roulette Card */}
          <g transform="rotate(12 318 102)">
            <rect
              x="286"
              y="52"
              width="66"
              height="94"
              rx="8"
              fill="#140c24"
              fillOpacity="0.92"
              stroke="#a855f7"
              strokeOpacity="0.45"
              strokeWidth="1.2"
            />
            <rect
              x="294"
              y="60"
              width="50"
              height="52"
              rx="5"
              fill="#231340"
            />
            <polygon
              points="315,79 315,93 327,86"
              fill="#c084fc"
              opacity="0.55"
            />
            <rect
              x="294"
              y="120"
              width="40"
              height="4"
              rx="2"
              fill="#c084fc"
              opacity="0.45"
            />
            <rect
              x="294"
              y="129"
              width="26"
              height="3.5"
              rx="1.75"
              fill="#8b949e"
              opacity="0.4"
            />
          </g>

          {/* Center Selected Winning Movie Card */}
          <rect
            x="194"
            y="38"
            width="92"
            height="114"
            rx="10"
            fill="#100a1d"
            fillOpacity="0.96"
            stroke="#d8b4fe"
            strokeWidth="1.8"
          />

          {/* Movie Poster Frame with Glowing Play Icon */}
          <rect
            x="203"
            y="47"
            width="74"
            height="62"
            rx="6"
            fill={`url(#${posterGradId})`}
          />
          {/* Subtle film sprocket bars */}
          <g fill="#0f071c" opacity="0.38">
            <rect x="206" y="51" width="4" height="5" rx="1" />
            <rect x="206" y="60" width="4" height="5" rx="1" />
            <rect x="206" y="69" width="4" height="5" rx="1" />
            <rect x="270" y="51" width="4" height="5" rx="1" />
            <rect x="270" y="60" width="4" height="5" rx="1" />
            <rect x="270" y="69" width="4" height="5" rx="1" />
          </g>
          {/* Central Play Button */}
          <circle
            cx="240"
            cy="78"
            r="15"
            fill="#0d1117"
            fillOpacity="0.72"
            stroke="#f5ecff"
            strokeWidth="1.5"
          />
          <polygon points="236,71.5 236,84.5 247.5,78" fill="#ffffff" />

          {/* Golden Rating Stars Row */}
          <g fill="#fbbf24">
            <polygon points="212,116 213.4,119 216.6,119.4 214.2,121.6 214.8,124.8 212,123.2 209.2,124.8 209.8,121.6 207.4,119.4 210.6,119" />
            <polygon points="226,116 227.4,119 230.6,119.4 228.2,121.6 228.8,124.8 226,123.2 223.2,124.8 223.8,121.6 221.4,119.4 224.6,119" />
            <polygon points="240,116 241.4,119 244.6,119.4 242.2,121.6 242.8,124.8 240,123.2 237.2,124.8 237.8,121.6 235.4,119.4 238.6,119" />
            <polygon points="254,116 255.4,119 258.6,119.4 256.2,121.6 256.8,124.8 254,123.2 251.2,124.8 251.8,121.6 249.4,119.4 252.6,119" />
            <polygon
              points="268,116 269.4,119 272.6,119.4 270.2,121.6 270.8,124.8 268,123.2 265.2,124.8 265.8,121.6 263.4,119.4 266.6,119"
              opacity="0.45"
            />
          </g>

          {/* Movie Title Bar Lines */}
          <rect
            x="208"
            y="131"
            width="64"
            height="4.5"
            rx="2.2"
            fill="#f0f6fc"
            opacity="0.88"
          />
          <rect
            x="218"
            y="140"
            width="44"
            height="3.5"
            rx="1.75"
            fill="#c084fc"
            opacity="0.72"
          />

          {/* Top Roulette Selector Pointer Triangle */}
          <polygon
            points="232,24 248,24 240,35"
            fill="#fde68a"
            stroke="#0f071c"
            strokeWidth="1.2"
          />

          {/* Pixel Sparkles Flanking Selected Card */}
          <g shapeRendering="crispEdges">
            <rect x="176" y="40" width="2" height="6" fill="#fde68a" />
            <rect x="174" y="42" width="6" height="2" fill="#fde68a" />
            <rect x="302" y="42" width="2" height="6" fill="#f5d0fe" />
            <rect x="300" y="44" width="6" height="2" fill="#f5d0fe" />
          </g>
        </g>
      )}
    </svg>
  );
}

export default function Projects({ projects = [], ui, onSelectProject }) {
  const formattedCount = String(projects.length).padStart(2, '0');

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-20 border-t border-[#262b36] p-4 sm:p-6"
    >
      {/* GitHub README-Style Section Heading */}
      <div className="border-b border-[#262b36] pb-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <FolderGit2
              className="h-4 w-4 shrink-0 text-[#c084fc]"
              aria-hidden="true"
            />
            <h2
              id="projects-heading"
              className="text-base sm:text-lg font-semibold tracking-tight text-[#f0f6fc] truncate"
            >
              {ui?.projectsSectionTitle}
            </h2>
          </div>

          <span className="shrink-0 rounded-md border border-[#262b36] bg-[#161b22] px-2 py-0.5 font-mono text-[11px] text-[#8b949e]">
            {formattedCount}
          </span>
        </div>

        {ui?.projectsSectionSubtitle && (
          <p className="mt-1 text-xs sm:text-sm text-[#8b949e]">
            {ui.projectsSectionSubtitle}
          </p>
        )}
      </div>

      {/* 2-Column Equal-Height Project Cards Grid */}
      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
        {projects.map((project) => {
          const hasDemo = Boolean(project.demoUrl?.trim());
          const hasRepo = Boolean(project.repoUrl?.trim());

          return (
            <article
              key={project.id}
              tabIndex={0}
              aria-label={`${project.title} — ${ui?.viewDetails || 'View details'}`}
              onClick={() => onSelectProject?.(project)}
              onKeyDown={(e) => {
                if (e.target !== e.currentTarget) return;
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectProject?.(project);
                }
              }}
              className="group h-full rounded-xl border border-[#262b36] bg-[#161b22] overflow-hidden flex flex-col cursor-pointer transition-all duration-150 ease-out hover:border-purple-500/50 hover:shadow-[0_0_24px_-6px_rgba(168,85,247,0.28)] focus:outline-none focus-visible:border-[#a855f7] focus-visible:ring-2 focus-visible:ring-[#a855f7] focus-visible:ring-offset-2 focus-visible:ring-offset-[#13161f]"
            >
              {/* Top Visual / Lofi Nightscape Vector Thumbnail Area */}
              <div className="relative h-36 sm:h-40 w-full overflow-hidden border-b border-[#262b36] bg-[#140b24]">
                <div className="h-full w-full transition-transform duration-150 ease-out group-hover:scale-[1.02] motion-reduce:transform-none">
                  <ProjectIllustration variant={project.themeVariant} />
                </div>

                {/* Top-Left Monospace Index Label */}
                {project.code && (
                  <span className="absolute top-2.5 left-2.5 z-10 inline-flex items-center rounded-md border border-[#a855f7]/40 bg-[#0d1117]/80 backdrop-blur-sm px-2 py-0.5 font-mono text-[10px] font-medium tracking-wider text-[#e9d5ff]">
                    {project.code}
                  </span>
                )}
              </div>

              {/* Card Body */}
              <div className="flex-1 p-4 flex flex-col">
                <h3 className="text-base font-semibold text-[#f0f6fc] group-hover:text-white leading-snug transition-colors duration-150">
                  {project.title}
                </h3>

                {project.category && (
                  <p className="mt-1 font-mono text-[11px] font-medium uppercase tracking-wider text-[#c084fc]">
                    {project.category}
                  </p>
                )}

                <p className="mt-2.5 text-xs sm:text-[13px] leading-relaxed text-[#8b949e] line-clamp-3">
                  {project.shortDesc}
                </p>

                {/* Monospace Tech Stack Pills */}
                {project.techStack?.length > 0 && (
                  <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex items-center rounded-md border border-[#262b36] bg-[#0d1117]/80 px-2 py-0.5 font-mono text-[11px] text-[#c9d1d9]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}

                {/* Card Actions Footer: Always Single Horizontal Row */}
                <div className="mt-auto pt-4">
                  <div className="pt-3.5 border-t border-[#262b36]/80 flex items-center justify-between gap-1.5 sm:gap-2 flex-nowrap">
                    {/* Left: Primary Violet CTA */}
                    {hasRepo && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${ui?.viewRepository || 'View repository'}: ${project.title}`}
                        onClick={(e) => e.stopPropagation()}
                        className="shrink-0 whitespace-nowrap inline-flex h-8 items-center gap-1 xl:gap-1.5 rounded-lg bg-[#a855f7] hover:bg-purple-500 px-2.5 xl:px-3 text-xs font-medium text-white transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a855f7] focus-visible:ring-offset-2 focus-visible:ring-offset-[#161b22]"
                      >
                        <span>{ui?.viewRepository}</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 shrink-0"
                          aria-hidden="true"
                        />
                      </a>
                    )}

                    {/* Right: Compact Secondary Icon/Pill Group */}
                    <div className="flex items-center gap-1.5 shrink-0">
                      {hasDemo && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={ui?.liveDemo || 'Live Demo'}
                          aria-label={`${ui?.liveDemo || 'Live Demo'}: ${project.title}`}
                          onClick={(e) => e.stopPropagation()}
                          className="group/demo relative inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#a855f7]/45 bg-[#a855f7]/15 hover:bg-[#a855f7]/30 hover:border-[#c084fc]/70 text-[#e9d5ff] transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a855f7] focus-visible:ring-offset-2 focus-visible:ring-offset-[#161b22]"
                        >
                          <ExternalLink
                            className="h-3.5 w-3.5 shrink-0 text-[#c084fc]"
                            aria-hidden="true"
                          />
                          <span
                            role="tooltip"
                            className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-[#262b36] bg-[#0d1117] px-2 py-0.5 font-mono text-[10px] text-[#f0f6fc] opacity-0 shadow-lg transition-opacity duration-150 group-hover/demo:opacity-100"
                          >
                            {ui?.liveDemo}
                          </span>
                        </a>
                      )}

                      <button
                        type="button"
                        title={ui?.viewDetails || 'View details'}
                        aria-label={`${ui?.viewDetails || 'View details'}: ${project.title}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectProject?.(project);
                        }}
                        className="shrink-0 whitespace-nowrap inline-flex h-8 items-center gap-1 xl:gap-1.5 rounded-lg border border-[#262b36] bg-[#13161f] hover:border-purple-500/50 hover:bg-[#1a1f2b] px-2 xl:px-2.5 font-mono text-[11px] font-medium text-[#c9d1d9] hover:text-[#f0f6fc] transition-colors duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a855f7] focus-visible:ring-offset-2 focus-visible:ring-offset-[#161b22]"
                      >
                        <Eye
                          className="h-3.5 w-3.5 shrink-0 text-[#c084fc]"
                          aria-hidden="true"
                        />
                        <span>{ui?.detailsShort || ui?.viewDetails}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
