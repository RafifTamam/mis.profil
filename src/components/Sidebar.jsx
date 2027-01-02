import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';

function TikTokIcon({ className = 'h-4 w-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  );
}

const LINK_ICONS = {
  github: Github,
  linkedin: Linkedin,
  email: Mail,
  instagram: Instagram,
  tiktok: TikTokIcon,
};

function formatLocalTime(timezone = 'Asia/Jakarta') {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: timezone,
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    const now = new Date();
    const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
    const wib = new Date(utcMs + 7 * 3600000);
    const hours = String(wib.getHours()).padStart(2, '0');
    const minutes = String(wib.getMinutes()).padStart(2, '0');
    return `${hours}:${minutes}`;
  }
}

function resolveAssetPath(src) {
  if (!src) return '';
  if (/^(https?:|data:|blob:|\.)/.test(src)) return src;
  if (src.startsWith('/')) {
    const base = import.meta.env.BASE_URL || '/';
    return `${base.endsWith('/') ? base : `${base}/`}${src.slice(1)}`;
  }
  return src;
}

export default function Sidebar({ profile, ui }) {
  const [imgError, setImgError] = useState(false);
  const [copied, setCopied] = useState(false);
  const [localTime, setLocalTime] = useState(() =>
    formatLocalTime(profile?.timezone)
  );
  const copyTimerRef = useRef(null);

  // Reset image error state if avatar source path ever changes
  useEffect(() => {
    setImgError(false);
  }, [profile?.avatar?.src]);

  // Real-time Asia/Jakarta clock synced to minute boundaries
  useEffect(() => {
    const timezone = profile?.timezone || 'Asia/Jakarta';
    let intervalId = null;

    const updateClock = () => {
      setLocalTime(formatLocalTime(timezone));
    };

    updateClock();
    const msUntilNextMinute = 60000 - (Date.now() % 60000);

    const timeoutId = window.setTimeout(() => {
      updateClock();
      intervalId = window.setInterval(updateClock, 60000);
    }, msUntilNextMinute);

    return () => {
      window.clearTimeout(timeoutId);
      if (intervalId) {
        window.clearInterval(intervalId);
      }
    };
  }, [profile?.timezone]);

  // Clean up clipboard feedback timer on unmount
  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async (emailText) => {
    if (!emailText) return;

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(emailText);
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = emailText;
        textArea.style.position = 'fixed';
        textArea.style.opacity = '0';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
      }

      setCopied(true);
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      // Fallback: open mailto if clipboard write is blocked
      window.location.href = `mailto:${emailText}`;
    }
  };

  const avatarSrc = resolveAssetPath(profile?.avatar?.src);
  const fallbackInitials = profile?.avatar?.fallbackInitials || 'RT';

  return (
    <aside
      aria-label={profile?.name || 'Profile sidebar'}
      className="w-full lg:w-[276px] xl:w-[288px] lg:shrink-0 lg:sticky lg:top-20 lg:self-start"
    >
      <div className="rounded-xl border border-[#262b36] bg-[#161b22] p-4 xl:p-5">
        {/* Pixel Art Avatar + Core Identity */}
        <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-start gap-3.5">
          <div className="relative h-20 w-20 sm:h-24 sm:w-24 lg:h-32 lg:w-32 shrink-0 rounded-full bg-[#0d1117] border border-[#a855f7]/60 ring-2 ring-[#a855f7]/25 hover:border-[#c084fc]/85 hover:ring-[#c084fc]/45 shadow-[0_0_22px_-8px_rgba(168,85,247,0.55)] transition-all duration-150 overflow-hidden flex items-center justify-center">
            {!imgError && avatarSrc ? (
              <img
                src={avatarSrc}
                alt={profile?.avatarAlt || profile?.name || 'Avatar'}
                width={128}
                height={128}
                decoding="async"
                loading="eager"
                style={{ imageRendering: 'pixelated' }}
                onError={() => setImgError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <span
                className="font-mono text-2xl lg:text-4xl font-bold tracking-tight text-[#f0f6fc] select-none"
                aria-hidden="true"
              >
                {fallbackInitials}
              </span>
            )}
          </div>

          <div className="min-w-0 space-y-1">
            <h1 className="text-lg sm:text-xl font-bold tracking-tight text-[#f0f6fc] leading-snug break-words">
              {profile?.name}
            </h1>
            <p className="font-mono text-xs sm:text-sm text-[#8b949e] truncate">
              @{profile?.username}
            </p>
            <p className="pt-0.5 text-xs sm:text-[13px] text-[#c9d1d9] leading-relaxed break-words">
              {profile?.bio}
            </p>
          </div>
        </div>

        {/* Location & Live Local Clock (Asia/Jakarta) */}
        <ul className="mt-3.5 pt-3.5 border-t border-[#262b36] space-y-1.5 text-xs text-[#8b949e]">
          <li className="flex items-center gap-2.5">
            <MapPin
              className="h-3.5 w-3.5 shrink-0 text-[#c084fc]"
              aria-hidden="true"
            />
            <span className="text-[#f0f6fc]/90 truncate">
              {profile?.location}
            </span>
          </li>
          <li
            className="flex items-center gap-2.5"
            title={ui?.localTimeLabel}
            aria-label={`${ui?.localTimeLabel || 'Local time'}: ${localTime} ${profile?.utcOffsetLabel || ''}`}
          >
            <Clock
              className="h-3.5 w-3.5 shrink-0 text-[#c084fc]"
              aria-hidden="true"
            />
            <div className="font-mono truncate">
              <span className="text-[#f0f6fc] font-medium">{localTime}</span>{' '}
              <span className="text-[#8b949e]">
                ({profile?.utcOffsetLabel})
              </span>
            </div>
          </li>
        </ul>

        {/* Compact GitHub-Style Links List (GitHub, LinkedIn, Email + Inline Copy Icon) */}
        <div className="mt-3.5 pt-3.5 border-t border-[#262b36]">
          <h2 className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#8b949e]">
            {ui?.professionalLinksTitle}
          </h2>

          <ul className="space-y-1">
            {profile?.professionalLinks?.map((link) => {
              const Icon = LINK_ICONS[link.id] || ArrowUpRight;
              const isEmail = link.id === 'email' || Boolean(link.copyValue);

              if (isEmail) {
                const emailValue = link.copyValue || profile?.email;

                return (
                  <li
                    key={link.id}
                    className="group flex items-center justify-between gap-1.5 rounded-md px-1.5 py-1 -mx-1.5 hover:bg-[#0d1117]/60 transition-colors duration-150"
                  >
                    <a
                      href={link.url}
                      className="min-w-0 inline-flex items-center gap-2 text-xs text-[#e6edf3] hover:text-[#c084fc] transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a855f7] rounded"
                    >
                      <Icon
                        className="h-3.5 w-3.5 shrink-0 text-[#8b949e] group-hover:text-[#c084fc] transition-colors duration-150"
                        aria-hidden="true"
                      />
                      <span className="whitespace-nowrap text-[11.5px] sm:text-xs">
                        {emailValue}
                      </span>
                    </a>

                    <button
                      type="button"
                      onClick={() => handleCopyEmail(emailValue)}
                      title={copied ? ui?.copied : ui?.copyEmail}
                      aria-label={
                        copied
                          ? ui?.copied || 'Copied!'
                          : `${ui?.copyEmail || 'Copy Email'}: ${emailValue}`
                      }
                      className={`relative shrink-0 inline-flex h-6 w-6 items-center justify-center rounded-md border transition-colors duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a855f7] ${
                        copied
                          ? 'border-[#a855f7]/60 bg-[#a855f7]/20 text-[#c084fc]'
                          : 'border-transparent text-[#8b949e] hover:border-[#262b36] hover:bg-[#0d1117] hover:text-[#c084fc]'
                      }`}
                    >
                      {copied ? (
                        <>
                          <Check className="h-3 w-3" aria-hidden="true" />
                          <span
                            role="status"
                            aria-live="polite"
                            className="pointer-events-none absolute -top-7 right-0 whitespace-nowrap rounded-md border border-[#a855f7]/45 bg-[#0d1117] px-1.5 py-0.5 font-mono text-[10px] font-medium text-[#e9d5ff] shadow-md"
                          >
                            {ui?.copied}
                          </span>
                        </>
                      ) : (
                        <Copy className="h-3 w-3" aria-hidden="true" />
                      )}
                    </button>
                  </li>
                );
              }

              return (
                <li key={link.id}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-2 rounded-md px-1.5 py-1 -mx-1.5 text-xs text-[#e6edf3] hover:bg-[#0d1117]/60 hover:text-[#c084fc] transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a855f7]"
                  >
                    <span className="min-w-0 inline-flex items-center gap-2">
                      <Icon
                        className="h-3.5 w-3.5 shrink-0 text-[#8b949e] group-hover:text-[#c084fc] transition-colors duration-150"
                        aria-hidden="true"
                      />
                      <span className="font-medium">{link.label}</span>
                      {link.id === 'github' && link.handle && (
                        <span className="font-mono text-[11px] text-[#8b949e] group-hover:text-[#c084fc]/80 truncate">
                          {link.handle}
                        </span>
                      )}
                    </span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 shrink-0 text-[#8b949e]/70 group-hover:text-[#c084fc] transition-colors duration-150"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Secondary Personal Social Links (Subtle / Muted) */}
        {profile?.socialLinks?.length > 0 && (
          <div className="mt-3.5 pt-3 border-t border-[#262b36] flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#8b949e]">
              {ui?.socialLinksTitle}
            </span>

            <div className="flex flex-wrap items-center gap-1">
              {profile.socialLinks.map((social) => {
                const Icon = LINK_ICONS[social.id] || ArrowUpRight;

                return (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`${social.label} (${social.handle})`}
                    aria-label={`${social.label} (${social.handle})`}
                    className="inline-flex items-center gap-1.5 rounded-md border border-transparent px-2 py-1 text-xs text-[#8b949e] hover:text-[#c084fc] hover:bg-[#0d1117]/60 hover:border-[#262b36] transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a855f7] focus-visible:ring-offset-2 focus-visible:ring-offset-[#161b22]"
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span className="text-[11px] font-medium">
                      {social.label}
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
