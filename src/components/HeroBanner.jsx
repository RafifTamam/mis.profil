import { ArrowUpRight, FileCode2, Github, Linkedin, Mail } from 'lucide-react';

const ACTION_ICONS = {
  github: Github,
  linkedin: Linkedin,
  email: Mail,
};

function NightSkyIllustration() {
  return (
    <svg
      viewBox="0 0 840 320"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none select-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="moonAmbientGlow" cx="82%" cy="24%" r="36%">
          <stop offset="0%" stopColor="#c084fc" stopOpacity="0.26" />
          <stop offset="50%" stopColor="#a855f7" stopOpacity="0.09" />
          <stop offset="100%" stopColor="#1a1025" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="horizonGlow" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#a855f7" stopOpacity="0" />
          <stop offset="100%" stopColor="#a855f7" stopOpacity="0.12" />
        </linearGradient>
        <mask id="crescentMoonMask">
          <rect width="840" height="320" fill="white" />
          <circle cx="702" cy="68" r="24" fill="black" />
        </mask>
      </defs>

      {/* Soft ambient moonlight & horizon mist */}
      <rect width="840" height="320" fill="url(#moonAmbientGlow)" />
      <rect y="180" width="840" height="140" fill="url(#horizonGlow)" />

      {/* Subtle stars & constellations */}
      <g fill="#f3e8ff">
        <circle cx="340" cy="38" r="1.1" opacity="0.45" />
        <circle cx="412" cy="62" r="1.4" opacity="0.65" />
        <circle cx="468" cy="28" r="1" opacity="0.4" />
        <circle cx="518" cy="76" r="1.5" opacity="0.7" />
        <circle cx="566" cy="42" r="1.1" opacity="0.5" />
        <circle cx="608" cy="96" r="1.3" opacity="0.55" />
        <circle cx="634" cy="34" r="1.6" opacity="0.75" />
        <circle cx="758" cy="44" r="1.2" opacity="0.6" />
        <circle cx="796" cy="92" r="1.5" opacity="0.65" />
        <circle cx="744" cy="134" r="1.1" opacity="0.45" />
        <circle cx="546" cy="132" r="1" opacity="0.35" />
        <circle cx="476" cy="114" r="1.2" opacity="0.4" />
        <circle cx="268" cy="54" r="1" opacity="0.3" />
        <circle cx="192" cy="34" r="1.1" opacity="0.28" />
      </g>

      {/* Delicate 4-point sparkle stars */}
      <path
        d="M590 52 L591.5 56.5 L596 58 L591.5 59.5 L590 64 L588.5 59.5 L584 58 L588.5 56.5 Z"
        fill="#e9d5ff"
        opacity="0.75"
      />
      <path
        d="M776 114 L777 117 L780 118 L777 119 L776 122 L775 119 L772 118 L775 117 Z"
        fill="#c084fc"
        opacity="0.65"
      />

      {/* Crescent Moon with soft outer halo */}
      <circle cx="690" cy="76" r="40" fill="#c084fc" opacity="0.09" />
      <circle cx="690" cy="76" r="29" fill="#e9d5ff" opacity="0.14" />
      <circle
        cx="690"
        cy="76"
        r="24"
        fill="#f5ecff"
        opacity="0.92"
        mask="url(#crescentMoonMask)"
      />

      {/* Distant skyline layer (deep violet-indigo) */}
      <path
        d="M0 296 L180 296 L180 284 L236 284 L236 292 L310 292 L310 274 L356 274 L356 288 L420 288 L420 262 L462 262 L462 282 L506 282 L506 248 L552 248 L552 276 L588 276 L588 238 L636 238 L636 268 L674 268 L674 226 L724 226 L724 260 L766 260 L766 242 L812 242 L812 274 L840 274 L840 320 L0 320 Z"
        fill="#180f28"
        opacity="0.72"
      />

      {/* Foreground minimalist architectural skyline silhouette */}
      <path
        d="M0 308 L260 308 L260 298 L334 298 L334 304 L392 304 L392 286 L438 286 L438 300 L478 300 L478 270 L524 270 L524 294 L558 294 L558 256 L574 256 L574 240 L577 240 L577 256 L604 256 L604 286 L642 286 L642 246 L692 246 L692 282 L718 282 L718 262 L762 262 L762 290 L790 290 L790 254 L840 254 L840 320 L0 320 Z"
        fill="#10091a"
        opacity="0.92"
      />

      {/* Minimal lit violet building windows */}
      <g fill="#c084fc" opacity="0.38">
        <rect x="568" y="266" width="4" height="4" rx="0.5" />
        <rect x="578" y="266" width="4" height="4" rx="0.5" />
        <rect x="568" y="275" width="4" height="4" rx="0.5" />
        <rect x="654" y="258" width="5" height="4" rx="0.5" />
        <rect x="665" y="258" width="5" height="4" rx="0.5" />
        <rect x="654" y="268" width="5" height="4" rx="0.5" />
        <rect x="676" y="268" width="5" height="4" rx="0.5" />
        <rect x="730" y="272" width="4" height="4" rx="0.5" />
        <rect x="740" y="272" width="4" height="4" rx="0.5" />
        <rect x="804" y="266" width="5" height="4" rx="0.5" />
        <rect x="816" y="266" width="5" height="4" rx="0.5" />
        <rect x="804" y="276" width="5" height="4" rx="0.5" />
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
          className="h-2 w-2 shrink-0 rounded-full bg-[#a855f7]/80"
          aria-hidden="true"
        />
      </div>

      {/* Main Banner & Split Badges Body */}
      <div className="p-4 sm:p-6 space-y-4">
        {/* Night Purple Gradient Banner with Inline Vector SVG */}
        <div className="relative overflow-hidden rounded-xl border border-[#a855f7]/25 bg-gradient-to-br from-[#1a1025] via-[#221437] to-[#2d1b4e] px-5 py-7 sm:px-8 sm:py-9">
          <NightSkyIllustration />

          {/* Protective subtle left scrim to guarantee crisp text contrast */}
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#140b1f]/80 via-[#1a1025]/45 to-transparent"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-2xl">
            {/* Monospace terminal greeting */}
            <p className="inline-flex items-center gap-1.5 font-mono text-xs sm:text-sm font-medium text-[#c084fc]">
              <span>{hero?.terminalPrompt}</span>
              <span
                className="inline-block h-3.5 w-1.5 rounded-[1px] bg-[#a855f7]/85"
                aria-hidden="true"
              />
            </p>

            {/* Name with Vertical Violet Accent Bar + Institution Subtitle */}
            <div className="mt-3 border-l-4 border-[#a855f7] pl-3.5 sm:pl-4">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold uppercase tracking-tight text-[#f0f6fc] leading-tight">
                {hero?.name}
              </h2>
              <p className="mt-1.5 font-mono text-[11px] sm:text-xs font-medium uppercase tracking-wider text-[#d8b4fe]/90">
                {formattedSubtitle}
              </p>
            </div>

            {/* Focus Areas & Key Tech Pills */}
            {hero?.interestPills?.length > 0 && (
              <div className="mt-5 flex flex-wrap items-center gap-2">
                {hero.interestPills.map((pill) => (
                  <span
                    key={pill}
                    className="inline-flex items-center rounded-full border border-[#a855f7]/35 bg-[#0d1117]/65 backdrop-blur-sm px-3 py-1 font-mono text-[11px] sm:text-xs text-[#e9d5ff] transition-colors duration-150 hover:border-[#c084fc]/60"
                  >
                    {pill}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Shields.io-Style Split Badges Row (Focus Metadata + Quick Actions) */}
        <div className="flex flex-wrap items-center gap-2 pt-0.5">
          {/* Static Info Split Badges from hero.splitBadges */}
          {hero?.splitBadges?.map((badge) => (
            <span
              key={badge.label}
              className="max-w-full inline-flex items-center overflow-hidden rounded-md border border-[#262b36] font-mono text-[11px] leading-none"
            >
              <span className="shrink-0 bg-[#161b22] px-2.5 py-1.5 text-[#8b949e]">
                {badge.label}
              </span>
              <span className="min-w-0 truncate border-l border-[#a855f7]/30 bg-[#a855f7]/15 px-2.5 py-1.5 font-medium text-[#d8b4fe]">
                {badge.value}
              </span>
            </span>
          ))}

          {/* Interactive Quick-Action Split Badges from profile.professionalLinks */}
          {profile?.professionalLinks?.map((link) => {
            const Icon = ACTION_ICONS[link.id];
            const isExternal = /^https?:\/\//i.test(link.url);

            return (
              <a
                key={link.id}
                href={link.url}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noopener noreferrer' : undefined}
                className="group max-w-full inline-flex items-center overflow-hidden rounded-md border border-[#262b36] hover:border-[#a855f7]/50 font-mono text-[11px] leading-none transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a855f7] focus-visible:ring-offset-2 focus-visible:ring-offset-[#13161f]"
              >
                <span className="shrink-0 inline-flex items-center gap-1.5 bg-[#161b22] px-2.5 py-1.5 text-[#8b949e] group-hover:text-[#f0f6fc] transition-colors duration-150">
                  {Icon && (
                    <Icon className="h-3 w-3 shrink-0" aria-hidden="true" />
                  )}
                  <span>{link.label.toLowerCase()}</span>
                </span>
                <span className="min-w-0 inline-flex items-center gap-1 border-l border-[#a855f7]/35 bg-[#2d1b4e]/75 group-hover:bg-[#a855f7]/30 px-2.5 py-1.5 font-medium text-[#e9d5ff] transition-colors duration-150">
                  <span className="max-w-[155px] sm:max-w-[190px] truncate">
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
      </div>
    </section>
  );
}
