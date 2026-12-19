import { useId } from 'react';
import { ArrowUpRight, Eye, FolderGit2 } from 'lucide-react';

export function ProjectIllustration({ variant = 'violet-grid' }) {
  const rawId = useId();
  const uid = rawId.replace(/:/g, '');

  const bgGradId = `proj-bg-${uid}`;
  const glowGradId = `proj-glow-${uid}`;
  const moonMaskId = `proj-moon-${uid}`;

  return (
    <svg
      viewBox="0 0 480 190"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none select-none h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={bgGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#170e24" />
          <stop offset="52%" stopColor="#211336" />
          <stop offset="100%" stopColor="#2d1b4e" />
        </linearGradient>
        <radialGradient id={glowGradId} cx="76%" cy="28%" r="48%">
          <stop offset="0%" stopColor="#c084fc" stopOpacity="0.28" />
          <stop offset="55%" stopColor="#a855f7" stopOpacity="0.09" />
          <stop offset="100%" stopColor="#170e24" stopOpacity="0" />
        </radialGradient>
        <mask id={moonMaskId}>
          <rect width="480" height="190" fill="white" />
          <circle cx="404" cy="41" r="15" fill="black" />
        </mask>
      </defs>

      {/* Base Midnight Violet Canvas */}
      <rect width="480" height="190" fill={`url(#${bgGradId})`} />
      <rect width="480" height="190" fill={`url(#${glowGradId})`} />

      {/* Shared Ambient Night Stars */}
      <g fill="#f3e8ff">
        <circle cx="148" cy="28" r="1" opacity="0.4" />
        <circle cx="216" cy="22" r="1.2" opacity="0.55" />
        <circle cx="284" cy="36" r="1" opacity="0.45" />
        <circle cx="336" cy="24" r="1.3" opacity="0.65" />
        <circle cx="438" cy="68" r="1.1" opacity="0.5" />
        <circle cx="452" cy="30" r="1.2" opacity="0.55" />
      </g>

      {variant === 'violet-grid' && (
        <g>
          {/* Soft Full Moon Halo */}
          <circle cx="398" cy="46" r="26" fill="#c084fc" opacity="0.1" />
          <circle cx="398" cy="46" r="15" fill="#f3e8ff" opacity="0.82" />

          {/* Architectural Grid Floor */}
          <g stroke="#a855f7" strokeWidth="0.75" opacity="0.22">
            <line x1="0" y1="142" x2="480" y2="142" />
            <line x1="0" y1="158" x2="480" y2="158" />
            <line x1="0" y1="174" x2="480" y2="174" />
            <line x1="80" y1="128" x2="36" y2="190" />
            <line x1="160" y1="128" x2="140" y2="190" />
            <line x1="240" y1="128" x2="240" y2="190" />
            <line x1="320" y1="128" x2="340" y2="190" />
            <line x1="400" y1="128" x2="444" y2="190" />
          </g>

          {/* Abstract Workflow Nodes & Approval Connector Lines */}
          <path
            d="M126 102 L192 102 M268 102 L326 84"
            stroke="#c084fc"
            strokeWidth="1.5"
            strokeDasharray="3 3"
            opacity="0.7"
          />

          <rect
            x="54"
            y="80"
            width="72"
            height="44"
            rx="6"
            fill="#120b1d"
            fillOpacity="0.88"
            stroke="#a855f7"
            strokeOpacity="0.45"
          />
          <rect x="64" y="91" width="34" height="4" rx="2" fill="#c084fc" opacity="0.85" />
          <rect x="64" y="101" width="50" height="3" rx="1.5" fill="#8b949e" opacity="0.45" />
          <rect x="64" y="109" width="40" height="3" rx="1.5" fill="#8b949e" opacity="0.35" />

          <rect
            x="192"
            y="76"
            width="76"
            height="52"
            rx="6"
            fill="#140c22"
            fillOpacity="0.92"
            stroke="#c084fc"
            strokeOpacity="0.65"
          />
          <circle cx="205" cy="90" r="4" fill="#a855f7" opacity="0.9" />
          <rect x="214" y="88" width="42" height="4" rx="2" fill="#f0f6fc" opacity="0.85" />
          <rect x="201" y="102" width="56" height="3" rx="1.5" fill="#c084fc" opacity="0.45" />
          <rect x="201" y="111" width="44" height="3" rx="1.5" fill="#8b949e" opacity="0.35" />

          <rect
            x="326"
            y="64"
            width="74"
            height="42"
            rx="6"
            fill="#120b1d"
            fillOpacity="0.88"
            stroke="#a855f7"
            strokeOpacity="0.5"
          />
          <circle cx="340" cy="79" r="4.5" fill="#c084fc" opacity="0.9" />
          <rect x="350" y="77" width="38" height="4" rx="2" fill="#e9d5ff" opacity="0.85" />
          <rect x="336" y="90" width="50" height="3" rx="1.5" fill="#a855f7" opacity="0.45" />
        </g>
      )}

      {variant === 'midnight-terminal' && (
        <g>
          {/* Crescent Moon */}
          <circle cx="396" cy="46" r="23" fill="#c084fc" opacity="0.1" />
          <circle
            cx="396"
            cy="46"
            r="15"
            fill="#f5ecff"
            opacity="0.9"
            mask={`url(#${moonMaskId})`}
          />

          {/* Analytics Terminal Frame */}
          <rect
            x="78"
            y="54"
            width="284"
            height="112"
            rx="8"
            fill="#110a1c"
            fillOpacity="0.9"
            stroke="#a855f7"
            strokeOpacity="0.45"
          />
          <line
            x1="78"
            y1="72"
            x2="362"
            y2="72"
            stroke="#262b36"
            strokeWidth="1"
          />
          <circle cx="92" cy="63" r="2.5" fill="#a855f7" opacity="0.85" />
          <circle cx="101" cy="63" r="2.5" fill="#c084fc" opacity="0.55" />
          <circle cx="110" cy="63" r="2.5" fill="#8b949e" opacity="0.4" />

          {/* Bar Chart Columns */}
          <g fill="#a855f7">
            <rect x="102" y="124" width="16" height="26" rx="2.5" opacity="0.38" />
            <rect x="128" y="110" width="16" height="40" rx="2.5" opacity="0.55" />
            <rect x="154" y="118" width="16" height="32" rx="2.5" opacity="0.45" />
            <rect x="180" y="96" width="16" height="54" rx="2.5" opacity="0.78" />
            <rect x="206" y="86" width="16" height="64" rx="2.5" fill="#c084fc" opacity="0.9" />
          </g>

          {/* Sparkline Trend & Side Metrics */}
          <path
            d="M106 116 L136 102 L162 108 L188 88 L214 79"
            fill="none"
            stroke="#f3e8ff"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.85"
          />

          <rect
            x="246"
            y="86"
            width="96"
            height="26"
            rx="5"
            fill="#1a1028"
            stroke="#a855f7"
            strokeOpacity="0.3"
          />
          <rect x="256" y="94" width="38" height="3.5" rx="1.5" fill="#c084fc" opacity="0.8" />
          <rect x="256" y="102" width="64" height="3" rx="1.5" fill="#8b949e" opacity="0.45" />

          <rect
            x="246"
            y="120"
            width="96"
            height="30"
            rx="5"
            fill="#1a1028"
            stroke="#a855f7"
            strokeOpacity="0.3"
          />
          <rect x="256" y="129" width="52" height="3.5" rx="1.5" fill="#e9d5ff" opacity="0.8" />
          <rect x="256" y="138" width="72" height="3" rx="1.5" fill="#a855f7" opacity="0.45" />
        </g>
      )}

      {variant === 'nebula-circuit' && (
        <g>
          {/* Ambient Nebula Orbs */}
          <circle cx="240" cy="102" r="58" fill="#a855f7" opacity="0.11" />
          <circle cx="240" cy="102" r="36" fill="#c084fc" opacity="0.12" />

          {/* Circuit Hub Traces */}
          <g
            stroke="#c084fc"
            strokeWidth="1.3"
            fill="none"
            opacity="0.55"
          >
            <path d="M240 102 L152 68 L104 68" />
            <path d="M240 102 L148 136 L96 136" />
            <path d="M240 102 L330 66 L382 66" />
            <path d="M240 102 L334 136 L388 136" />
            <circle cx="240" cy="102" r="46" strokeDasharray="4 4" opacity="0.5" />
          </g>

          {/* Satellite Attendance Nodes */}
          <g fill="#140c22" stroke="#a855f7" strokeWidth="1.4">
            <circle cx="104" cy="68" r="8" />
            <circle cx="96" cy="136" r="8" />
            <circle cx="382" cy="66" r="8" />
            <circle cx="388" cy="136" r="8" />
          </g>
          <g fill="#e9d5ff">
            <circle cx="104" cy="68" r="3" />
            <circle cx="96" cy="136" r="3" />
            <circle cx="382" cy="66" r="3" />
            <circle cx="388" cy="136" r="3" />
          </g>

          {/* Central Event Diamond Hub */}
          <polygon
            points="240,72 270,102 240,132 210,102"
            fill="#160d26"
            stroke="#e9d5ff"
            strokeWidth="1.6"
            strokeOpacity="0.85"
          />
          <polygon
            points="240,84 258,102 240,120 222,102"
            fill="#a855f7"
            fillOpacity="0.32"
            stroke="#c084fc"
            strokeWidth="1.1"
          />
          <circle cx="240" cy="102" r="4.5" fill="#f5ecff" />
        </g>
      )}

      {variant === 'lunar-horizon' && (
        <g>
          {/* Crescent Moon & Sparkle */}
          <circle cx="396" cy="46" r="26" fill="#c084fc" opacity="0.12" />
          <circle
            cx="396"
            cy="46"
            r="16"
            fill="#f5ecff"
            opacity="0.92"
            mask={`url(#${moonMaskId})`}
          />
          <path
            d="M350 48 L351.2 51.8 L355 53 L351.2 54.2 L350 58 L348.8 54.2 L345 53 L348.8 51.8 Z"
            fill="#e9d5ff"
            opacity="0.75"
          />

          {/* Layered Night Horizon Silhouette */}
          <path
            d="M0 156 Q120 132 230 150 T480 140 L480 190 L0 190 Z"
            fill="#160d25"
            opacity="0.78"
          />
          <path
            d="M0 168 Q155 148 290 164 T480 156 L480 190 L0 190 Z"
            fill="#0f0919"
            opacity="0.94"
          />

          {/* Floating Two-Column GitHub Dashboard Wireframe */}
          <rect
            x="82"
            y="58"
            width="234"
            height="94"
            rx="8"
            fill="#120b1e"
            fillOpacity="0.88"
            stroke="#a855f7"
            strokeOpacity="0.48"
          />
          {/* Left Profile Column Mini */}
          <circle
            cx="114"
            cy="86"
            r="12"
            fill="#1d1230"
            stroke="#c084fc"
            strokeWidth="1.2"
          />
          <rect x="98" y="106" width="32" height="3.5" rx="1.5" fill="#e9d5ff" opacity="0.8" />
          <rect x="98" y="114" width="26" height="3" rx="1.5" fill="#8b949e" opacity="0.45" />
          <rect x="98" y="126" width="34" height="8" rx="3" fill="#a855f7" opacity="0.28" />

          {/* Right README Canvas Mini */}
          <rect
            x="146"
            y="70"
            width="156"
            height="34"
            rx="5"
            fill="#24143d"
            stroke="#c084fc"
            strokeOpacity="0.35"
          />
          <rect x="156" y="80" width="64" height="4" rx="2" fill="#f3e8ff" opacity="0.9" />
          <rect x="156" y="89" width="92" height="3" rx="1.5" fill="#c084fc" opacity="0.65" />

          <rect
            x="146"
            y="112"
            width="74"
            height="28"
            rx="4"
            fill="#181026"
            stroke="#262b36"
          />
          <rect
            x="228"
            y="112"
            width="74"
            height="28"
            rx="4"
            fill="#181026"
            stroke="#262b36"
          />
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

      {/* 2-Column Project Cards Grid */}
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
              className="group rounded-xl border border-[#262b36] bg-[#161b22] overflow-hidden flex flex-col cursor-pointer transition-all duration-150 ease-out hover:border-purple-500/50 hover:shadow-[0_0_24px_-6px_rgba(168,85,247,0.28)] focus:outline-none focus-visible:border-[#a855f7] focus-visible:ring-2 focus-visible:ring-[#a855f7] focus-visible:ring-offset-2 focus-visible:ring-offset-[#13161f]"
            >
              {/* Top Visual / Vector Thumbnail Area */}
              <div className="relative h-36 sm:h-40 w-full overflow-hidden border-b border-[#262b36] bg-gradient-to-br from-[#1a1025] via-[#221437] to-[#2d1b4e]">
                <div className="h-full w-full transition-transform duration-150 ease-out group-hover:scale-[1.02] motion-reduce:transform-none">
                  <ProjectIllustration variant={project.themeVariant} />
                </div>

                {/* Top-Left Monospace Index Label */}
                {project.code && (
                  <span className="absolute top-3 left-3 z-10 inline-flex items-center rounded-md border border-[#a855f7]/35 bg-[#0d1117]/80 backdrop-blur-sm px-2.5 py-1 font-mono text-[11px] font-medium tracking-wider text-[#e9d5ff]">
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

                {/* Card Actions Footer */}
                <div className="mt-auto pt-4">
                  <div className="pt-3.5 border-t border-[#262b36]/80 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      {hasRepo && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${ui?.viewRepository || 'View repository'}: ${project.title}`}
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#a855f7] hover:bg-purple-500 px-3 py-1.5 text-xs font-medium text-white transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a855f7] focus-visible:ring-offset-2 focus-visible:ring-offset-[#161b22]"
                        >
                          <span>{ui?.viewRepository}</span>
                          <ArrowUpRight
                            className="h-3.5 w-3.5 shrink-0"
                            aria-hidden="true"
                          />
                        </a>
                      )}

                      {hasDemo && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${ui?.liveDemo || 'Live Demo'}: ${project.title}`}
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 rounded-lg border border-[#a855f7]/40 bg-[#a855f7]/15 hover:bg-[#a855f7]/25 px-2.5 py-1.5 text-xs font-medium text-[#e9d5ff] transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a855f7] focus-visible:ring-offset-2 focus-visible:ring-offset-[#161b22]"
                        >
                          <span>{ui?.liveDemo}</span>
                          <ArrowUpRight
                            className="h-3.5 w-3.5 shrink-0 text-[#c084fc]"
                            aria-hidden="true"
                          />
                        </a>
                      )}
                    </div>

                    <button
                      type="button"
                      aria-label={`${ui?.viewDetails || 'View details'}: ${project.title}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectProject?.(project);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#262b36] bg-[#13161f] hover:border-purple-500/50 px-2.5 py-1.5 font-mono text-[11px] font-medium text-[#c9d1d9] hover:text-[#f0f6fc] transition-colors duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a855f7] focus-visible:ring-offset-2 focus-visible:ring-offset-[#161b22]"
                    >
                      <Eye
                        className="h-3.5 w-3.5 shrink-0 text-[#c084fc]"
                        aria-hidden="true"
                      />
                      <span>{ui?.viewDetails}</span>
                    </button>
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
