import { ArrowUpRight, Award, Clock } from 'lucide-react';

export default function Certifications({ certifications = [], ui }) {
  const items = Array.isArray(certifications) ? certifications : [];
  const formattedCount = String(items.length).padStart(2, '0');

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="scroll-mt-20 border-t border-[#262b36] p-4 sm:p-6"
    >
      {/* GitHub README-Style Section Heading */}
      <div className="border-b border-[#262b36] pb-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <Award
              className="h-4 w-4 shrink-0 text-[#c084fc]"
              aria-hidden="true"
            />
            <h2
              id="certifications-heading"
              className="text-base sm:text-lg font-semibold tracking-tight text-[#f0f6fc] truncate"
            >
              {ui?.certificationsSectionTitle}
            </h2>
          </div>

          <span className="shrink-0 rounded-md border border-[#262b36] bg-[#161b22] px-2 py-0.5 font-mono text-[11px] text-[#8b949e]">
            {formattedCount}
          </span>
        </div>

        {ui?.certificationsSectionSubtitle && (
          <p className="mt-1 text-xs sm:text-sm text-[#8b949e]">
            {ui.certificationsSectionSubtitle}
          </p>
        )}
      </div>

      {/* Compact Horizontal Empty-State Banner or Credential Cards */}
      {items.length === 0 ? (
        <div className="mt-4 rounded-xl border border-dashed border-[#262b36] bg-[#161b22]/55 px-4 py-3.5 sm:px-5 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#a855f7]/25 bg-[#a855f7]/10">
              <Clock
                className="h-4 w-4 shrink-0 text-[#c084fc]"
                aria-hidden="true"
              />
            </div>

            <div className="min-w-0">
              <h3 className="font-mono text-xs font-semibold tracking-wide text-[#f0f6fc]">
                {ui?.certificationsEmptyTitle}
              </h3>
              <p className="mt-0.5 text-xs leading-snug text-[#8b949e]">
                {ui?.certificationsEmptyDescription}
              </p>
            </div>
          </div>

          {ui?.certificationsEmptyBadge && (
            <span className="shrink-0 self-start sm:self-center inline-flex items-center gap-1.5 rounded-full border border-[#a855f7]/30 bg-[#a855f7]/10 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-[#c084fc]">
              <span
                className="h-1.5 w-1.5 rounded-full bg-[#c084fc]"
                aria-hidden="true"
              />
              <span>{ui.certificationsEmptyBadge}</span>
            </span>
          )}
        </div>
      ) : (
        <div className="mt-4 space-y-3">
          {items.map((cert) => (
            <article
              key={cert.id}
              className="group rounded-xl border border-[#262b36] bg-[#161b22] px-4 py-3.5 sm:px-5 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 transition-colors duration-150 hover:border-purple-500/50"
            >
              {/* Left: Credential Name, Issuer + Year, Topic Tags */}
              <div className="min-w-0 space-y-1.5">
                <h3 className="text-sm sm:text-[15px] font-semibold text-[#f0f6fc] leading-snug">
                  {cert.title}
                </h3>

                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-xs text-[#8b949e]">
                  <span>{cert.issuer}</span>
                  {cert.year && (
                    <>
                      <span className="text-[#262b36]" aria-hidden="true">
                        •
                      </span>
                      <span>{cert.year}</span>
                    </>
                  )}
                </div>

                {cert.tags?.length > 0 && (
                  <div className="pt-1 flex flex-wrap items-center gap-1.5">
                    {cert.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center rounded-md border border-[#262b36] bg-[#0d1117]/75 px-2 py-0.5 font-mono text-[11px] text-[#8b949e]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Right: Verify Credential External Link Button */}
              {cert.credentialUrl && (
                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${ui?.verifyCredential || 'Verify Credential'}: ${cert.title}`}
                  className="shrink-0 self-start sm:self-center inline-flex items-center gap-1.5 rounded-lg border border-[#262b36] bg-[#13161f] px-3 py-2 font-mono text-xs font-medium text-[#c9d1d9] transition-colors duration-150 hover:border-purple-500/60 hover:bg-[#a855f7]/15 hover:text-[#f0f6fc] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a855f7] focus-visible:ring-offset-2 focus-visible:ring-offset-[#161b22]"
                >
                  <span>{ui?.verifyCredential}</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 shrink-0 text-[#c084fc]"
                    aria-hidden="true"
                  />
                </a>
              )}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
