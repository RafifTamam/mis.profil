import { useCallback, useEffect, useRef, useState } from 'react';
import About from './components/About';
import Certifications from './components/Certifications';
import Footer from './components/Footer';
import HeroBanner from './components/HeroBanner';
import Navbar from './components/Navbar';
import ProjectModal from './components/ProjectModal';
import Projects from './components/Projects';
import Sidebar from './components/Sidebar';
import TechStack from './components/TechStack';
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
  const [selectedProject, setSelectedProject] = useState(null);

  const sectionEntriesRef = useRef({});
  const manualScrollLockRef = useRef(false);
  const manualScrollTimerRef = useRef(null);

  const handleChangeLang = useCallback((nextLang) => {
    if (SUPPORTED_LANGS.includes(nextLang)) {
      setLang(nextLang);
    }
  }, []);

  const handleSelectProject = useCallback((project) => {
    setSelectedProject(project);
  }, []);

  const handleCloseProjectModal = useCallback(() => {
    setSelectedProject(null);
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

  // Active section detection via IntersectionObserver + viewport scroll boundaries
  useEffect(() => {
    const evaluateActiveSection = () => {
      if (manualScrollLockRef.current) return;

      const scrolledToBottom =
        window.scrollY > 40 &&
        window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 24;

      if (scrolledToBottom) {
        setActiveSection(SECTION_IDS[SECTION_IDS.length - 1]);
        return;
      }

      if (window.scrollY < 48) {
        setActiveSection(SECTION_IDS[0]);
        return;
      }

      const visibleIds = SECTION_IDS.filter(
        (id) => sectionEntriesRef.current[id]?.isIntersecting
      );

      if (visibleIds.length === 0) return;

      let bestId = visibleIds[0];
      let bestScore = -Infinity;

      visibleIds.forEach((id) => {
        const entry = sectionEntriesRef.current[id];
        const el = document.getElementById(id);
        const top = el
          ? el.getBoundingClientRect().top
          : entry.boundingClientRect.top;
        const topOffsetPenalty = Math.abs(top - 88) * 0.0015;
        const score = entry.intersectionRatio - topOffsetPenalty;

        if (score > bestScore) {
          bestScore = score;
          bestId = id;
        }
      });

      setActiveSection(bestId);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          sectionEntriesRef.current[entry.target.id] = entry;
        });
        evaluateActiveSection();
      },
      {
        root: null,
        rootMargin: '-68px 0px -38% 0px',
        threshold: [0, 0.05, 0.1, 0.2, 0.35, 0.5, 0.75, 1],
      }
    );

    SECTION_IDS.forEach((id) => {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    });

    window.addEventListener('scroll', evaluateActiveSection, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', evaluateActiveSection);
      if (manualScrollTimerRef.current) {
        window.clearTimeout(manualScrollTimerRef.current);
      }
    };
  }, []);

  const t = content[lang] || content[DEFAULT_LANG];

  // Ensure open modal always reflects active language data seamlessly
  const activeModalProject = selectedProject
    ? t.projects.find((item) => item.id === selectedProject.id) ||
      selectedProject
    : null;

  return (
    <div className="min-h-screen bg-[#0d1117] text-[#f0f6fc] flex flex-col overflow-x-clip">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50 focus:rounded-lg focus:border focus:border-[#a855f7] focus:bg-[#161b22] focus:px-3.5 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-[#f0f6fc] focus:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a855f7]"
      >
        {lang === 'id' ? 'Lewati ke konten utama' : 'Skip to main content'}
      </a>

      <Navbar
        navItems={t.nav}
        activeSection={activeSection}
        onSelectSection={handleSelectSection}
        lang={lang}
        onChangeLang={handleChangeLang}
        languageToggleLabel={t.ui.languageToggleLabel}
      />

      <div className="w-full max-w-6xl mx-auto flex-1 px-4 sm:px-6 py-6 sm:py-8">
        <div className="flex flex-col lg:flex-row items-start gap-6 xl:gap-8">
          {/* Left Sticky Profile Column */}
          <Sidebar profile={t.profile} ui={t.ui} />

          {/* Right Main Framed README.md Canvas */}
          <main
            id="main-content"
            tabIndex={-1}
            className="w-full min-w-0 flex-1 focus:outline-none"
          >
            <div className="rounded-xl border border-[#262b36] bg-[#13161f] [&>#overview]:rounded-t-xl [&>#overview]:rounded-b-none [&>#overview]:border-0">
              <HeroBanner hero={t.hero} profile={t.profile} />
              <About about={t.about} />
              <TechStack techStack={t.techStack} />
              <Projects
                projects={t.projects}
                ui={t.ui}
                onSelectProject={handleSelectProject}
              />
              <Certifications certifications={t.certifications} ui={t.ui} />
            </div>
          </main>
        </div>
      </div>

      <Footer ui={t.ui} profile={t.profile} />

      <ProjectModal
        project={activeModalProject}
        ui={t.ui}
        onClose={handleCloseProjectModal}
      />
    </div>
  );
}
