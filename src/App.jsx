import { useState } from 'react';
import { CheckCircle2, Terminal } from 'lucide-react';
import { content, DEFAULT_LANG } from './data/content';

export default function App() {
  const [lang, setLang] = useState(DEFAULT_LANG);
  const t = content[lang];

  return (
    <main className="min-h-screen bg-canvas text-primary flex items-center justify-center p-6">
      <section className="w-full max-w-xl rounded-xl border border-subtle bg-surface p-6 sm:p-8 shadow-lg">
        {/* Header Bar: Status Badge & Quick EN/ID Data Read Test */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-subtle">
          <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-mono text-accent-secondary">
            <CheckCircle2 className="h-3.5 w-3.5 text-accent" />
            <span>Phase 1 Foundation Ready</span>
          </div>

          <div
            className="inline-flex items-center rounded-lg border border-subtle bg-elevated p-0.5 font-mono text-xs"
            aria-label={t.ui.languageToggleLabel}
          >
            {['en', 'id'].map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                className={`px-2.5 py-1 rounded-md uppercase transition-colors duration-150 cursor-pointer ${
                  lang === code
                    ? 'bg-accent text-primary font-semibold'
                    : 'text-muted hover:text-primary'
                }`}
              >
                {code}
              </button>
            ))}
          </div>
        </div>

        {/* Identity Preview from src/data/content.js */}
        <div className="mt-6 space-y-2">
          <p className="inline-flex items-center gap-1.5 font-mono text-xs text-accent-secondary">
            <Terminal className="h-3.5 w-3.5" />
            <span>{t.hero.terminalPrompt}</span>
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-primary">
            {t.profile.name}
          </h1>
          <p className="text-sm text-muted">{t.profile.bio}</p>
        </div>

        {/* Content Layer Verification Summary */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs">
          <div className="rounded-lg border border-subtle bg-elevated p-3">
            <div className="text-muted">Nav Tabs</div>
            <div className="mt-1 text-base font-semibold text-primary">
              {t.nav.length}
            </div>
          </div>
          <div className="rounded-lg border border-subtle bg-elevated p-3">
            <div className="text-muted">Projects</div>
            <div className="mt-1 text-base font-semibold text-primary">
              {t.projects.length}
            </div>
          </div>
          <div className="rounded-lg border border-subtle bg-elevated p-3">
            <div className="text-muted">Certs</div>
            <div className="mt-1 text-base font-semibold text-primary">
              {t.certifications.length}
            </div>
          </div>
          <div className="rounded-lg border border-subtle bg-elevated p-3">
            <div className="text-muted">Active Lang</div>
            <div className="mt-1 text-base font-semibold text-accent-secondary uppercase">
              {lang}
            </div>
          </div>
        </div>

        {/* Nav Labels & Footer Sample Readout */}
        <div className="mt-5 pt-4 border-t border-subtle flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
          <span className="font-mono">
            {t.nav.map((item) => item.label).join(' · ')}
          </span>
          <span>{t.ui.footerCopyright}</span>
        </div>
      </section>
    </main>
  );
}
