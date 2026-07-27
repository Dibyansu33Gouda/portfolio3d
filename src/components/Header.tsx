import { NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/skills", label: "Skills" },
  { to: "/projects", label: "Projects" },
  { to: "/contact", label: "Contact" },
];

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-5 bg-ink/70 backdrop-blur-md border-b border-graphite/40">
      <NavLink to="/" className="flex items-center gap-2 group">
        <svg width="20" height="20" viewBox="0 0 24 24" className="shrink-0">
          <polygon
            points="12,2 22,9 18,21 6,21 2,9"
            fill="none"
            stroke="#c17a4d"
            strokeWidth="1.5"
            className="transition-transform duration-500 group-hover:rotate-45 origin-center"
          />
        </svg>
        <span className="font-display text-lg tracking-tight text-bone">
          Babu.
        </span>
      </NavLink>

      <nav aria-label="Main navigation">
        <ul className="flex gap-5 md:gap-8 font-mono text-[11px] uppercase tracking-[0.15em]">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                className={({ isActive }) =>
                  `relative pb-1 transition-colors ${
                    isActive
                      ? "text-copper-bright"
                      : "text-bone-dim hover:text-bone"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    {isActive && (
                      <span className="absolute left-0 -bottom-0.5 h-[1px] w-full bg-copper" />
                    )}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
