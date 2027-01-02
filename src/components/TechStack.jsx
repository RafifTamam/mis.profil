import { useId } from 'react';
import { Cpu } from 'lucide-react';

const TECH_BRAND_META = {
  typescript: { dot: '#3178C6' },
  javascript: { dot: '#F7DF1E' },
  rust: { dot: '#F74C00' },
  html5: { dot: '#E34F26' },
  css3: { dot: '#1572B6' },
  react: { dot: '#61DAFB' },
  vite: { dot: '#BD34FE' },
  tailwindcss: { dot: '#38BDF8' },
  git: { dot: '#F05032' },
  github: { dot: '#f0f6fc' },
  vscode: { dot: '#007ACC' },
};

function BrandTileIcon({ id }) {
  const uid = useId().replace(/:/g, '');
  const viteGradId = `vite-tile-${uid}`;

  switch (id) {
    case 'typescript':
      return (
        <svg viewBox="0 0 48 48" className="h-full w-full" aria-hidden="true">
          <rect width="48" height="48" rx="11" fill="#3178C6" />
          <path
            d="M11.5 23.2H24.5V26.7H19.9V39.5H16.1V26.7H11.5V23.2Z"
            fill="#FFFFFF"
          />
          <path
            d="M26.2 35.6C27.5 36.4 29.3 37 31.1 37C32.9 37 33.9 36.2 33.9 35.1C33.9 34 33 33.4 30.8 32.6C27.7 31.5 25.9 29.9 25.9 27.4C25.9 24.5 28.4 22.6 32.1 22.6C34 22.6 35.5 23.1 36.7 23.8L35.6 26.8C34.7 26.2 33.4 25.7 31.9 25.7C30.3 25.7 29.6 26.4 29.6 27.3C29.6 28.3 30.6 28.9 32.8 29.7C35.9 30.8 37.6 32.3 37.6 34.9C37.6 37.8 35.2 40 30.9 40C28.8 40 26.7 39.4 25.3 38.6L26.2 35.6Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'javascript':
      return (
        <svg viewBox="0 0 48 48" className="h-full w-full" aria-hidden="true">
          <rect width="48" height="48" rx="11" fill="#F7DF1E" />
          <path
            d="M21.4 33.6C21.4 37.3 19.3 39.5 15.8 39.5C13.6 39.5 12 38.6 11.1 37.1L13.9 35.2C14.5 36.1 15 36.7 16 36.7C17 36.7 17.6 36.2 17.6 34.3V22.5H21.4V33.6Z"
            fill="#111827"
          />
          <path
            d="M26.8 35.3C27.8 36.6 29.2 37.4 31.1 37.4C32.8 37.4 33.9 36.5 33.9 35.3C33.9 34 33 33.5 30.9 32.6L29.7 32.1C26.7 30.8 24.9 29.3 24.9 26.4C24.9 23.6 27.1 21.8 30.6 21.8C33.1 21.8 35 22.7 36.2 24.7L33.4 26.5C32.7 25.4 31.8 24.8 30.6 24.8C29.3 24.8 28.6 25.5 28.6 26.4C28.6 27.5 29.4 28 31.3 28.8L32.5 29.3C36 30.7 37.7 32.3 37.7 35.3C37.7 38.5 35.1 40.3 31.1 40.3C27.7 40.3 25.4 38.9 24.1 36.8L26.8 35.3Z"
            fill="#111827"
          />
        </svg>
      );

    case 'rust':
      return (
        <svg viewBox="0 0 48 48" className="h-full w-full" aria-hidden="true">
          <rect width="48" height="48" rx="11" fill="#CE422B" />
          {/* Cogwheel outer teeth */}
          <g fill="#FFFFFF">
            <rect x="22" y="6" width="4" height="5" rx="1" />
            <rect x="22" y="37" width="4" height="5" rx="1" />
            <rect x="6" y="22" width="5" height="4" rx="1" />
            <rect x="37" y="22" width="5" height="4" rx="1" />
            <rect
              x="22"
              y="6"
              width="4"
              height="5"
              rx="1"
              transform="rotate(45 24 24)"
            />
            <rect
              x="22"
              y="37"
              width="4"
              height="5"
              rx="1"
              transform="rotate(45 24 24)"
            />
            <rect
              x="6"
              y="22"
              width="5"
              height="4"
              rx="1"
              transform="rotate(45 24 24)"
            />
            <rect
              x="37"
              y="22"
              width="5"
              height="4"
              rx="1"
              transform="rotate(45 24 24)"
            />
          </g>
          {/* Cog ring */}
          <circle
            cx="24"
            cy="24"
            r="13.5"
            fill="#CE422B"
            stroke="#FFFFFF"
            strokeWidth="3.2"
          />
          {/* Bold R emblem */}
          <path
            d="M17.5 31V17H25.2C28.4 17 30.4 18.6 30.4 21.3C30.4 23.3 29.2 24.8 27.2 25.3L31 31H26.9L23.6 25.8H21.2V31H17.5ZM21.2 22.9H24.8C26.1 22.9 26.8 22.3 26.8 21.3C26.8 20.3 26.1 19.8 24.8 19.8H21.2V22.9Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'html5':
      return (
        <svg viewBox="0 0 48 48" className="h-full w-full" aria-hidden="true">
          <rect width="48" height="48" rx="11" fill="#E34F26" />
          <path
            d="M12 10H36L33.8 34.4L24 37.5L14.2 34.4L12 10Z"
            fill="#FFFFFF"
            fillOpacity="0.16"
          />
          <path
            d="M14 11.5H34L32.1 32.8L24 35.4L15.9 32.8L14 11.5Z"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M31.2 17.6H19.6L20 21.8H30.6L29.7 29.8L24 31.6L18.3 29.8L17.9 26.2H21.1L21.3 27.6L24 28.4L26.7 27.6L27 24.4H17.2L16.4 14.8H31.6L31.2 17.6Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'css3':
      return (
        <svg viewBox="0 0 48 48" className="h-full w-full" aria-hidden="true">
          <rect width="48" height="48" rx="11" fill="#1572B6" />
          <path
            d="M12 10H36L33.8 34.4L24 37.5L14.2 34.4L12 10Z"
            fill="#FFFFFF"
            fillOpacity="0.16"
          />
          <path
            d="M14 11.5H34L32.1 32.8L24 35.4L15.9 32.8L14 11.5Z"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M17.2 15.2H30.8L30.2 21.8L29.6 29.8L24 31.6L18.4 29.8L18 25.8H21.2L21.4 27.6L24 28.4L26.6 27.6L26.9 24H18.2L17.9 21H27.2L27.5 18.1H17.5L17.2 15.2Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'react':
      return (
        <svg viewBox="0 0 48 48" className="h-full w-full" aria-hidden="true">
          <rect
            x="0.75"
            y="0.75"
            width="46.5"
            height="46.5"
            rx="10.25"
            fill="#16212C"
            stroke="#61DAFB"
            strokeOpacity="0.35"
            strokeWidth="1.5"
          />
          <circle cx="24" cy="24" r="3.2" fill="#61DAFB" />
          <g fill="none" stroke="#61DAFB" strokeWidth="2.1">
            <ellipse cx="24" cy="24" rx="15" ry="6.2" />
            <ellipse
              cx="24"
              cy="24"
              rx="15"
              ry="6.2"
              transform="rotate(60 24 24)"
            />
            <ellipse
              cx="24"
              cy="24"
              rx="15"
              ry="6.2"
              transform="rotate(120 24 24)"
            />
          </g>
        </svg>
      );

    case 'vite':
      return (
        <svg viewBox="0 0 48 48" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient
              id={viteGradId}
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#41D1FF" />
              <stop offset="48%" stopColor="#646CFF" />
              <stop offset="100%" stopColor="#BD34FE" />
            </linearGradient>
          </defs>
          <rect width="48" height="48" rx="11" fill={`url(#${viteGradId})`} />
          <path
            d="M36.5 13.8L24.8 35.6C24.4 36.3 23.4 36.3 23 35.6L11.5 13.8C11.1 13 11.8 12.1 12.7 12.3L23.9 14.3L35.3 12.3C36.2 12.1 36.9 13 36.5 13.8Z"
            fill="#FFFFFF"
            fillOpacity="0.22"
          />
          <path
            d="M29.4 10.5L21.1 12.2C20.8 12.3 20.6 12.5 20.6 12.8L20 21.8C20 22.2 20.3 22.5 20.7 22.4L23.1 21.8C23.5 21.7 23.9 22.1 23.8 22.5L23.1 26.2C23 26.6 23.4 27 23.8 26.8L25.4 26.3C25.8 26.2 26.2 26.5 26.1 26.9L24.9 33.4C24.8 33.8 25.4 34 25.6 33.6L32.8 19.6C33 19.2 32.6 18.8 32.2 18.9L29.6 19.5C29.2 19.6 28.8 19.2 29 18.8L30.2 11.2C30.3 10.8 29.8 10.4 29.4 10.5Z"
            fill="#FFEA83"
          />
        </svg>
      );

    case 'tailwindcss':
      return (
        <svg viewBox="0 0 48 48" className="h-full w-full" aria-hidden="true">
          <rect
            x="0.75"
            y="0.75"
            width="46.5"
            height="46.5"
            rx="10.25"
            fill="#0F172A"
            stroke="#38BDF8"
            strokeOpacity="0.38"
            strokeWidth="1.5"
          />
          <path
            d="M24 14C19.2 14 16.2 16.4 15 21.2C16.8 18.8 18.9 17.9 21.3 18.5C22.7 18.8 23.7 19.9 24.8 21C26.5 22.8 28.5 24.8 33 24.8C37.8 24.8 40.8 22.4 42 17.6C40.2 20 38.1 20.9 35.7 20.3C34.3 20 33.3 18.9 32.2 17.8C30.5 16 28.5 14 24 14ZM15 24.8C10.2 24.8 7.2 27.2 6 32C7.8 29.6 9.9 28.7 12.3 29.3C13.7 29.6 14.7 30.7 15.8 31.8C17.5 33.6 19.5 35.6 24 35.6C28.8 35.6 31.8 33.2 33 28.4C31.2 30.8 29.1 31.7 26.7 31.1C25.3 30.8 24.3 29.7 23.2 28.6C21.5 26.8 19.5 24.8 15 24.8Z"
            fill="#38BDF8"
          />
        </svg>
      );

    case 'git':
      return (
        <svg viewBox="0 0 48 48" className="h-full w-full" aria-hidden="true">
          <rect width="48" height="48" rx="11" fill="#F05032" />
          <path
            d="M21 15L29 23M24 18V31"
            stroke="#FFFFFF"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <circle cx="24" cy="18" r="3.3" fill="#FFFFFF" />
          <circle cx="24" cy="31.5" r="3.3" fill="#FFFFFF" />
          <circle cx="31" cy="25" r="3.3" fill="#FFFFFF" />
          <path
            d="M19.5 13.5L22.5 16.5"
            stroke="#FFFFFF"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'github':
      return (
        <svg viewBox="0 0 48 48" className="h-full w-full" aria-hidden="true">
          <rect
            x="0.75"
            y="0.75"
            width="46.5"
            height="46.5"
            rx="10.25"
            fill="#24292F"
            stroke="#484F58"
            strokeWidth="1.5"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M24 10.5C16.54 10.5 10.5 16.54 10.5 24C10.5 29.97 14.37 35.02 19.74 36.81C20.41 36.93 20.66 36.52 20.66 36.17C20.66 35.85 20.65 34.78 20.64 33.65C16.89 34.46 16.1 32.06 16.1 32.06C15.49 30.5 14.6 30.09 14.6 30.09C13.38 29.25 14.69 29.27 14.69 29.27C16.04 29.36 16.75 30.66 16.75 30.66C17.95 32.72 19.9 32.12 20.68 31.78C20.8 30.91 21.15 30.31 21.53 29.98C18.53 29.64 15.38 28.48 15.38 23.3C15.38 21.82 15.91 20.62 16.77 19.67C16.63 19.33 16.17 17.96 16.9 16.1C16.9 16.1 18.04 15.73 20.62 17.48C21.7 17.18 22.85 17.03 24 17.02C25.15 17.03 26.3 17.18 27.38 17.48C29.96 15.73 31.1 16.1 31.1 16.1C31.83 17.96 31.37 19.33 31.23 19.67C32.09 20.62 32.62 21.82 32.62 23.3C32.62 28.49 29.46 29.63 26.45 29.97C26.94 30.39 27.37 31.21 27.37 32.47C27.37 34.28 27.35 35.73 27.35 36.17C27.35 36.53 27.59 36.94 28.28 36.81C33.64 35.02 37.5 29.97 37.5 24C37.5 16.54 31.46 10.5 24 10.5Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'vscode':
      return (
        <svg viewBox="0 0 48 48" className="h-full w-full" aria-hidden="true">
          <rect width="48" height="48" rx="11" fill="#007ACC" />
          <path
            d="M34.8 11.4L29.2 9.2C28.5 8.9 27.7 9.1 27.2 9.6L16.3 20.2L12.1 17C11.6 16.6 10.9 16.7 10.5 17.1L9.2 18.4C8.7 18.9 8.7 19.7 9.2 20.1L13.5 24L9.2 27.9C8.7 28.3 8.7 29.1 9.2 29.6L10.5 30.9C10.9 31.3 11.6 31.4 12.1 31L16.3 27.8L27.2 38.4C27.7 38.9 28.5 39.1 29.2 38.8L34.8 36.6C35.5 36.3 36 35.6 36 34.8V13.2C36 12.4 35.5 11.7 34.8 11.4ZM29 30.3L21.3 24L29 17.7V30.3Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 48 48" className="h-full w-full" aria-hidden="true">
          <rect width="48" height="48" rx="11" fill="#a855f7" />
        </svg>
      );
  }
}

export default function TechStack({ techStack }) {
  if (!techStack?.categories?.length) return null;

  return (
    <section
      id="tech-stack"
      aria-labelledby="tech-stack-heading"
      className="scroll-mt-20 border-t border-[#262b36] p-4 sm:p-6"
    >
      {/* GitHub README-Style Section Heading */}
      <div className="border-b border-[#262b36] pb-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <Cpu
              className="h-4 w-4 shrink-0 text-[#c084fc]"
              aria-hidden="true"
            />
            <h2
              id="tech-stack-heading"
              className="text-base sm:text-lg font-semibold tracking-tight text-[#f0f6fc] truncate"
            >
              {techStack.sectionTitle}
            </h2>
          </div>

          {techStack.sectionCode && (
            <span className="shrink-0 rounded-md border border-[#262b36] bg-[#161b22] px-2 py-0.5 font-mono text-[11px] text-[#8b949e]">
              {techStack.sectionCode}
            </span>
          )}
        </div>

        {techStack.subtitle && (
          <p className="mt-1 text-xs sm:text-sm text-[#8b949e]">
            {techStack.subtitle}
          </p>
        )}
      </div>

      {/* Categorized Colored Icons + Inline Code Tags */}
      <div className="mt-4 space-y-5">
        {techStack.categories.map((category) => (
          <div key={category.id} className="space-y-2.5">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#8b949e]">
              {category.title}
            </h3>

            {/* Colorful Brand Icon Row */}
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              {category.items.map((item) => (
                <div
                  key={item.id}
                  title={item.name}
                  aria-label={item.name}
                  className="group relative h-10 w-10 sm:h-11 sm:w-11 shrink-0 rounded-xl shadow-[0_6px_16px_-6px_rgba(0,0,0,0.65)] transition-transform duration-150 ease-out hover:-translate-y-0.5"
                >
                  <BrandTileIcon id={item.id} />
                  <span
                    role="tooltip"
                    className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-[#262b36] bg-[#0d1117] px-2 py-0.5 font-mono text-[10px] text-[#f0f6fc] opacity-0 shadow-lg transition-opacity duration-150 group-hover:opacity-100"
                  >
                    {item.name}
                  </span>
                </div>
              ))}
            </div>

            {/* GitHub README-Style Inline Code Tags */}
            <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
              {category.items.map((item) => {
                const dotColor = TECH_BRAND_META[item.id]?.dot || '#c084fc';

                return (
                  <code
                    key={item.id}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#262b36] bg-[#0d1117]/90 px-2 py-0.5 font-mono text-[11px] text-[#c9d1d9] transition-colors duration-150 hover:border-[#a855f7]/45 hover:text-[#f0f6fc]"
                  >
                    <span
                      className="h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ backgroundColor: dotColor }}
                      aria-hidden="true"
                    />
                    <span>{item.name}</span>
                  </code>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
