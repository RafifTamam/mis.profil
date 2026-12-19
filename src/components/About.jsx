import { GraduationCap, PenLine, User, Users } from 'lucide-react';

const HIGHLIGHT_ICONS = {
  academic: GraduationCap,
  organization: Users,
  writing: PenLine,
};

export default function About({ about }) {
  if (!about) return null;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-20 border-t border-[#262b36] p-4 sm:p-6"
    >
      {/* GitHub README-Style Section Heading */}
      <div className="flex items-center justify-between gap-3 border-b border-[#262b36] pb-3">
        <div className="flex items-center gap-2 min-w-0">
          <User
            className="h-4 w-4 shrink-0 text-[#c084fc]"
            aria-hidden="true"
          />
          <h2
            id="about-heading"
            className="text-base sm:text-lg font-semibold tracking-tight text-[#f0f6fc] truncate"
          >
            {about.sectionTitle}
          </h2>
        </div>

        {about.sectionCode && (
          <span className="shrink-0 rounded-md border border-[#262b36] bg-[#161b22] px-2 py-0.5 font-mono text-[11px] text-[#8b949e]">
            {about.sectionCode}
          </span>
        )}
      </div>

      {/* Narrative Paragraphs */}
      {about.paragraphs?.length > 0 && (
        <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-[#c9d1d9]">
          {about.paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      )}

      {/* Compact Focus & Activity Highlights */}
      {about.highlights?.length > 0 && (
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
          {about.highlights.map((item) => {
            const Icon = HIGHLIGHT_ICONS[item.id] || GraduationCap;

            return (
              <div
                key={item.id}
                className="rounded-lg border border-[#262b36] bg-[#161b22]/85 px-3.5 py-3 transition-colors duration-150 hover:border-purple-500/40"
              >
                <div className="flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-wider text-[#c084fc]">
                  <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span className="truncate">{item.label}</span>
                </div>
                <p className="mt-1.5 text-xs sm:text-[13px] font-medium text-[#f0f6fc] leading-snug">
                  {item.value}
                </p>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
