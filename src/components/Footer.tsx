export default function Footer() {
  return (
    <footer className="relative border-t border-graphite/40 px-6 md:px-12 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
      <p className="font-mono text-[11px] text-bone-dim uppercase tracking-[0.15em]">
        © {new Date().getFullYear()} — Built page by page, not scrolled by section.
      </p>
      <div className="flex gap-5 font-mono text-[11px] uppercase tracking-[0.15em]">
        <a
          href="https://github.com/Dibyansu33Gouda"
          target="_blank"
          rel="noreferrer"
          className="text-bone-dim hover:text-copper-bright transition-colors"
        >
          GitHub
        </a>
        <a
          href="#"
          className="text-bone-dim hover:text-copper-bright transition-colors"
        >
          LinkedIn
        </a>
        <a
          href="mailto:you@example.com"
          className="text-bone-dim hover:text-copper-bright transition-colors"
        >
          Email
        </a>
      </div>
    </footer>
  );
}
