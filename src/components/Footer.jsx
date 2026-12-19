export default function Footer({ ui, profile }) {
  const institutionMeta = [profile?.major, profile?.institution]
    .filter(Boolean)
    .join(' • ');

  return (
    <footer className="w-full border-t border-[#262b36] bg-[#0d1117]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#8b949e]">
        <p className="font-mono text-[11px] sm:text-xs text-[#8b949e]">
          {ui?.footerCopyright}
        </p>

        {institutionMeta && (
          <p className="text-[11px] sm:text-xs text-[#8b949e]/90 text-center sm:text-right">
            {institutionMeta}
          </p>
        )}
      </div>
    </footer>
  );
}
