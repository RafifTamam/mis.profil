import { Award, BookOpen, FolderGit2, User } from 'lucide-react';

const NAV_ICONS = {
  overview: BookOpen,
  about: User,
  projects: FolderGit2,
  certifications: Award,
};

export default function Navbar({
  navItems = [],
  activeSection = 'overview',
  onSelectSection,
  lang = 'en',
  onChangeLang,
  languageToggleLabel = 'Switch language',
}) {
  const handleTabClick = (event, sectionId) => {
    event.preventDefault();

    if (onSelectSection) {
      onSelectSection(sectionId);
    }

    const target = document.getElementById(sectionId);
    if (target) {
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      target.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });

      window.history.replaceState(null, '', `#${sectionId}`);
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#0d1117]/90 backdrop-blur-md border-b border-[#262b36]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
        {/* Left: GitHub Repository-Style Navigation Tabs */}
        <nav
          aria-label={lang === 'id' ? 'Navigasi utama' : 'Primary navigation'}
          className="min-w-0 flex-1 h-full overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        >
          <ul className="flex items-center gap-0.5 sm:gap-1.5 h-full px-0.5">
            {navItems.map((item) => {
              const Icon = NAV_ICONS[item.id] || BookOpen;
              const isActive = activeSection === item.id;

              return (
                <li key={item.id} className="h-full flex items-center shrink-0">
                  <a
                    href={item.href}
                    onClick={(event) => handleTabClick(event, item.id)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`group relative h-full inline-flex items-center whitespace-nowrap text-xs sm:text-sm transition-colors duration-150 focus:outline-none ${
                      isActive
                        ? 'text-[#f0f6fc] font-semibold'
                        : 'text-[#8b949e] font-medium hover:text-[#f0f6fc]'
                    }`}
                  >
                    <span className="inline-flex items-center gap-1.5 sm:gap-2 rounded-md px-2.5 sm:px-3 py-1.5 transition-colors duration-150 group-hover:bg-[#161b22] group-focus-visible:ring-2 group-focus-visible:ring-[#a855f7]">
                      <Icon
                        className={`h-4 w-4 shrink-0 transition-colors duration-150 ${
                          isActive
                            ? 'text-[#c084fc]'
                            : 'text-[#8b949e] group-hover:text-[#f0f6fc]'
                        }`}
                        aria-hidden="true"
                      />
                      <span>{item.label}</span>
                    </span>

                    {isActive && (
                      <span
                        className="absolute inset-x-1 bottom-0 h-[2px] rounded-t-full bg-[#a855f7]"
                        aria-hidden="true"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right: Compact Bilingual Language Switcher (ID | EN) */}
        <div
          role="group"
          aria-label={languageToggleLabel}
          className="shrink-0 inline-flex items-center rounded-lg border border-[#262b36] bg-[#161b22] p-0.5 font-mono text-xs"
        >
          <button
            type="button"
            onClick={() => onChangeLang?.('id')}
            aria-pressed={lang === 'id'}
            className={`px-2.5 py-1 rounded-md uppercase transition-colors duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a855f7] focus-visible:ring-offset-1 focus-visible:ring-offset-[#161b22] ${
              lang === 'id'
                ? 'bg-[#a855f7] text-[#f0f6fc] font-semibold'
                : 'text-[#8b949e] hover:text-[#f0f6fc]'
            }`}
          >
            ID
          </button>
          <span
            className="px-0.5 text-[#262b36] select-none"
            aria-hidden="true"
          >
            |
          </span>
          <button
            type="button"
            onClick={() => onChangeLang?.('en')}
            aria-pressed={lang === 'en'}
            className={`px-2.5 py-1 rounded-md uppercase transition-colors duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a855f7] focus-visible:ring-offset-1 focus-visible:ring-offset-[#161b22] ${
              lang === 'en'
                ? 'bg-[#a855f7] text-[#f0f6fc] font-semibold'
                : 'text-[#8b949e] hover:text-[#f0f6fc]'
            }`}
          >
            EN
          </button>
        </div>
      </div>
    </header>
  );
}
