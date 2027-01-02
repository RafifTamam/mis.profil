import { BookOpen, Code2, User, Wrench } from 'lucide-react';

const HIGHLIGHT_ICONS = {
  'tech-focus': Code2,
  'web-tools': Wrench,
  'currently-learning': BookOpen,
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
        <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#c9d1d9]">
          {about.paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      )}

      {/* Minimalist Divided Highlights Strip */}
      {about.highlights?.length > 0 && (
        <dl className="mt-5 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#262b36]/80 rounded-lg border border-[#262b36]/80 bg-[#0d1117]/45">
          {about.highlights.map((item) => {
            const Icon = HIGHLIGHT_ICONS[item.id] || Code2;

            return (
              <div key={item.id} className="px-3.5 py-2.5">
                <dt className="flex items-center gap-1.5 font-mono text-[10px] font-medium uppercase tracking-wider text-[#8b949e]">
                  <Icon
                    className="h-3 w-3 shrink-0 text-[#c084fc]"
                    aria-hidden="true"
                  />
                  <span className="truncate">{item.label}</span>
                </dt>
                <dd className="mt-1 text-xs font-medium text-[#e6edf3] leading-snug">
                  {item.value}
                </dd>
              </div>
            );
          })}
        </dl>
      )}
    </section>
  );
}
