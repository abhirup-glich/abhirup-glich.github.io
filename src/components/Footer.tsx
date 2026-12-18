export default function Footer() {
  return (
    <footer className="py-10 px-4 sm:px-8 lg:px-16 border-t border-[#00FF88]/15 bg-[#050807] relative z-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-2 justify-center md:justify-start">
            <span className="w-2 h-2 rounded-full bg-[#00FF88] shadow-[0_0_8px_#00FF88]" />
            <span className="font-display font-bold text-base tracking-wider text-[#E6F4EC]">
              ABHIRUP.SARKAR
            </span>
          </div>
          <p className="font-mono text-[11px] text-[#82918A] tracking-[0.16em] uppercase">
            Cybersecurity Enthusiast | Developer | Digital Builder
          </p>
        </div>

        <div className="font-mono text-[11px] text-[#82918A] tracking-[0.16em] uppercase">
          © 2026 ABHIRUP SARKAR. ALL RIGHTS RESERVED.
        </div>

        <div className="flex items-center gap-6 font-mono text-[11px] uppercase tracking-[0.16em]">
          <a
            href="https://tipflowapp.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#82918A] hover:text-[#00FF88] transition-colors"
          >
            Visit TipFlow
          </a>
          <a
            href="https://github.com/abhirup-glich"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#82918A] hover:text-[#00FF88] transition-colors"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
