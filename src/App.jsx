import { useCallback, useEffect, useRef, useState } from 'react';
import HeroBanner from './components/HeroBanner';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import { content, DEFAULT_LANG, SUPPORTED_LANGS } from './data/content';

const LANG_STORAGE_KEY = 'rafif-portfolio-lang';
const SECTION_IDS = ['overview', 'about', 'projects', 'certifications'];

function getInitialLanguage() {
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved && SUPPORTED_LANGS.includes(saved)) {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted environments
  }
  return DEFAULT_LANG;
}

export default function App() {
  const [lang, setLang] = useState(getInitialLanguage);
  const [activeSection, setActiveSection] = useState('overview');

  const sectionEntriesRef = useRef({});
  const manualScrollLockRef = useRef(false);
  const manualScrollTimerRef = useRef(null);

  const handleChangeLang = useCallback((nextLang) => {
    if (SUPPORTED_LANGS.includes(nextLang)) {
      setLang(nextLang);
    }
  }, []);

  // Persist active language to localStorage & sync <html lang="...">
  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage write errors
    }
  }, [lang]);

  const handleSelectSection = useCallback((sectionId) => {
    setActiveSection(sectionId);
    manualScrollLockRef.current = true;

    if (manualScrollTimerRef.current) {
      window.clearTimeout(manualScrollTimerRef.current);
    }

    manualScrollTimerRef.current = window.setTimeout(() => {
      manualScrollLockRef.current = false;
    }, 650);
  }, []);

  // Active section detection via IntersectionObserver
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          sectionEntriesRef.current[entry.target.id] = entry;
        });

        if (manualScrollLockRef.current) return;

        const visibleIds = SECTION_IDS.filter(
          (id) => sectionEntriesRef.current[id]?.isIntersecting
        );

        if (visibleIds.length === 0) return;

        let bestId = visibleIds[0];
        let bestScore = -Infinity;

        visibleIds.forEach((id) => {
          const entry = sectionEntriesRef.current[id];
          const topOffsetPenalty =
            Math.abs(entry.boundingClientRect.top - 88) * 0.0015;
          const score = entry.intersectionRatio - topOffsetPenalty;

          if (score > bestScore) {
            bestScore = score;
            bestId = id;
          }
        });

        setActiveSection(bestId);
      },
      {
        root: null,
        rootMargin: '-68px 0px -38% 0px',
        threshold: [0, 0.15, 0.35, 0.6, 0.85, 1],
      }
    );

    SECTION_IDS.forEach((id) => {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => {
      observer.disconnect();
      if (manualScrollTimerRef.current) {
        window.clearTimeout(manualScrollTimerRef.current);
      }
    };
  }, []);

  const t = content[lang] || content[DEFAULT_LANG];

  const phase3Placeholders = [
    { id: 'about', title: t.about.sectionTitle },
    { id: 'projects', title: t.ui.projectsSectionTitle },
    { id: 'certifications', title: t.ui.certificationsSectionTitle },
  ];

  return (
    <div className="min-h-screen bg-[#0d1117] text-[#f0f6fc] flex flex-col">
      <Navbar
        navItems={t.nav}
        activeSection={activeSection}
        onSelectSection={handleSelectSection}
        lang={lang}
        onChangeLang={handleChangeLang}
        languageToggleLabel={t.ui.languageToggleLabel}
      />

      <div className="w-full max-w-6xl mx-auto flex-1 px-4 sm:px-6 py-6 sm:py-8">
        <div className="flex flex-col lg:flex-row items-start gap-6 lg:gap-8">
          {/* Left Sticky Profile Column */}
          <Sidebar profile={t.profile} ui={t.ui} />

          {/* Right Main Framed Canvas */}
          <main className="w-full min-w-0 flex-1 space-y-5">
            <HeroBanner hero={t.hero} profile={t.profile} />

            {/* Temporary Phase 3 Section Anchors for Smooth-Scroll & Active Tab Verification */}
            {phase3Placeholders.map((section) => (
              <section
                key={section.id}
                id={section.id}
                aria-label={`Phase 3: ${section.title}`}
                className="scroll-mt-20 rounded-xl border border-dashed border-[#262b36] bg-[#13161f]/75 px-5 py-7 sm:px-6 sm:py-8 flex items-center justify-between gap-3"
              >
                <div className="min-w-0 space-y-0.5">
                  <h2 className="font-mono text-xs sm:text-sm font-medium text-[#c084fc] truncate">
                    Phase 3: {section.title}
                  </h2>
                  <p className="font-mono text-[11px] text-[#8b949e]">
                    #{section.id}
                  </p>
                </div>

                <span className="shrink-0 rounded-md border border-[#262b36] bg-[#161b22] px-2.5 py-1 font-mono text-[11px] text-[#8b949e]">
                  Phase 3
                </span>
              </section>
            ))}
          </main>
        </div>
      </div>
    </div>
  );
}
