import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Briefcase, X } from 'lucide-react';
import { ProjectIllustration } from './Projects';

export default function ProjectModal({ project, ui, onClose }) {
  const [isVisible, setIsVisible] = useState(false);
  const modalPanelRef = useRef(null);
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);

  const isOpen = Boolean(project);

  // Smooth & snappy entrance transition (150ms) + focus management
  useEffect(() => {
    if (!isOpen) {
      setIsVisible(false);
      return undefined;
    }

    previousFocusRef.current = document.activeElement;

    const frameId = window.requestAnimationFrame(() => {
      setIsVisible(true);
      closeButtonRef.current?.focus();
    });

    return () => {
      window.cancelAnimationFrame(frameId);
      if (
        previousFocusRef.current &&
        typeof previousFocusRef.current.focus === 'function'
      ) {
        previousFocusRef.current.focus();
      }
    };
  }, [isOpen]);

  // Lock background page scroll while modal is open
  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  // Close modal on Escape key press & trap Tab focus within dialog
  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose?.();
        return;
      }

      if (event.key === 'Tab' && modalPanelRef.current) {
        const focusableElements = modalPanelRef.current.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusableElements.length === 0) return;

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (event.shiftKey && document.activeElement === firstElement) {
          event.preventDefault();
          lastElement.focus();
        } else if (!event.shiftKey && document.activeElement === lastElement) {
          event.preventDefault();
          firstElement.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!project) return null;

  const hasRepo = Boolean(project.repoUrl?.trim());
  const hasDemo = Boolean(project.demoUrl?.trim());
  const titleId = `modal-title-${project.id}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={() => onClose?.()}
      className={`fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-sm transition-opacity duration-150 ease-out motion-reduce:transition-none ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Modal Panel */}
      <div
        ref={modalPanelRef}
        onClick={(e) => e.stopPropagation()}
        className={`relative w-full max-w-2xl max-h-[88vh] flex flex-col overflow-hidden rounded-xl border border-[#262b36] bg-[#13161f] shadow-2xl transition-all duration-150 ease-out motion-reduce:transition-none motion-reduce:transform-none ${
          isVisible
            ? 'opacity-100 scale-100 translate-y-0'
            : 'opacity-0 scale-[0.98] translate-y-1'
        }`}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#262b36] bg-[#161b22]/85 px-4 py-3.5 sm:px-6 sm:py-4">
          <div className="min-w-0 space-y-1">
            {project.code && (
              <span className="inline-flex items-center rounded-md border border-[#a855f7]/35 bg-[#a855f7]/15 px-2 py-0.5 font-mono text-[11px] font-medium tracking-wider text-[#e9d5ff]">
                {project.code}
              </span>
            )}

            <h2
              id={titleId}
              className="text-lg sm:text-xl font-bold tracking-tight text-[#f0f6fc] leading-snug break-words"
            >
              {project.title}
            </h2>

            {project.category && (
              <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#c084fc]">
                {project.category}
              </p>
            )}
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={() => onClose?.()}
            aria-label={ui?.close || 'Close'}
            title={ui?.close || 'Close'}
            className="shrink-0 inline-flex items-center justify-center rounded-lg border border-[#262b36] bg-[#13161f] p-2 text-[#8b949e] hover:border-purple-500/50 hover:text-[#f0f6fc] transition-colors duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a855f7] focus-visible:ring-offset-2 focus-visible:ring-offset-[#161b22]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Modal Body */}
        <div className="overflow-y-auto overscroll-contain px-4 py-4 sm:px-6 sm:py-5 space-y-5">
          {/* Mini Project Illustration Banner */}
          <div className="relative h-32 sm:h-40 w-full overflow-hidden rounded-xl border border-[#a855f7]/25 bg-gradient-to-br from-[#1a1025] via-[#221437] to-[#2d1b4e]">
            <ProjectIllustration variant={project.themeVariant} />
          </div>

          {/* Role & Contribution */}
          {project.role && (
            <div className="flex flex-wrap items-center gap-2 rounded-lg border border-[#262b36] bg-[#161b22]/80 px-3.5 py-2.5 text-xs">
              <span className="inline-flex items-center gap-1.5 font-mono uppercase tracking-wider text-[#8b949e]">
                <Briefcase
                  className="h-3.5 w-3.5 shrink-0 text-[#c084fc]"
                  aria-hidden="true"
                />
                <span>{ui?.modalRoleLabel}:</span>
              </span>
              <span className="font-medium text-[#f0f6fc]">{project.role}</span>
            </div>
          )}

          {/* Full Project Description */}
          {project.fullDesc && (
            <p className="text-sm leading-relaxed text-[#c9d1d9]">
              {project.fullDesc}
            </p>
          )}

          {/* Technical Highlights / Features */}
          {project.highlights?.length > 0 && (
            <div className="space-y-2.5">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#f0f6fc]">
                {ui?.modalHighlightsLabel}
              </h3>

              <ul className="space-y-2">
                {project.highlights.map((item, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed text-[#c9d1d9]"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#a855f7] shadow-[0_0_8px_rgba(168,85,247,0.75)]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Complete Tech Stack Pills */}
          {project.techStack?.length > 0 && (
            <div className="space-y-2.5">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#f0f6fc]">
                {ui?.modalTechStackLabel}
              </h3>

              <div className="flex flex-wrap items-center gap-1.5">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center rounded-md border border-[#262b36] bg-[#161b22] px-2.5 py-1 font-mono text-xs text-[#e9d5ff]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#262b36] bg-[#161b22]/75 px-4 py-3.5 sm:px-6">
          <div className="flex flex-wrap items-center gap-2">
            {hasRepo && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#a855f7] hover:bg-purple-500 px-3.5 py-2 text-xs font-medium text-white transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a855f7] focus-visible:ring-offset-2 focus-visible:ring-offset-[#161b22]"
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
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#a855f7]/45 bg-[#a855f7]/15 hover:bg-[#a855f7]/25 px-3.5 py-2 text-xs font-medium text-[#e9d5ff] transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a855f7] focus-visible:ring-offset-2 focus-visible:ring-offset-[#161b22]"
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
            onClick={() => onClose?.()}
            className="inline-flex items-center justify-center rounded-lg border border-[#262b36] bg-[#13161f] hover:border-purple-500/50 px-3.5 py-2 font-mono text-xs font-medium text-[#c9d1d9] hover:text-[#f0f6fc] transition-colors duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a855f7] focus-visible:ring-offset-2 focus-visible:ring-offset-[#161b22]"
          >
            {ui?.close}
          </button>
        </div>
      </div>
    </div>
  );
}
