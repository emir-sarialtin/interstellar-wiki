import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

// Each link names the section and the planet it lives on
const SECTIONS = [
  { to: "/gargantua", label: "Gargantua", planet: "The system" },
  { to: "/cast", label: "Cast & Crew", planet: "Endurance" },
  { to: "/films", label: "Films", planet: "Miller" },
  { to: "/gallery", label: "Gallery", planet: "Mann" },
  { to: "/countries", label: "Countries", planet: "Edmunds" },
  { to: "/tesseract", label: "Tesseract", planet: "Gargantua" },
];

// floating = true on the full screen pages: the navbar is see-through and sits on top of the scene
function Navbar({ floating = false }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  const linkClass = ({ isActive }) =>
    `block rounded-md px-3 py-2 text-sm font-medium transition-colors ${
      isActive ? "text-accent" : "text-muted hover:text-ink"
    }`;

  return (
    <header
      className={
        floating
          ? "fixed inset-x-0 top-0 z-40 bg-gradient-to-b from-space/70 to-transparent"
          : "sticky top-0 z-40 border-b border-line/60 bg-space/85 backdrop-blur"
      }
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6" aria-label="Main">
        <div className="flex items-center gap-4">
          {/* arrow back to Earth (the home page), hidden when we are already there */}
          {!isHome && (
            <Link
              to="/"
              className="rounded-md border border-line/70 px-2.5 py-1 text-sm text-muted hover:border-accent hover:text-ink"
              aria-label="Back to Earth (home page)"
            >
              ← Earth
            </Link>
          )}
          {/* Logo top left always goes home */}
          <Link to="/" className="flex items-center gap-3" onClick={() => setMenuOpen(false)}>
            <span className="relative block h-6 w-6" aria-hidden="true">
              <span className="absolute inset-0 rounded-full border-2 border-accent/80" />
              <span className="absolute inset-[6px] rounded-full bg-space ring-1 ring-accent-soft" />
            </span>
            <span className="hidden font-display text-lg font-medium tracking-[0.2em] uppercase sm:inline">
              Interstellar
            </span>
          </Link>
        </div>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 md:flex">
          {SECTIONS.map((section) => (
            <li key={section.to}>
              <NavLink to={section.to} className={linkClass}>
                {section.label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Mobile menu button */}
        <button
          type="button"
          className="rounded-md px-3 py-2 text-sm text-ink md:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </nav>

      {menuOpen && (
        <ul id="mobile-menu" className="border-t border-line/60 bg-space/95 px-4 pb-4 md:hidden">
          {SECTIONS.map((section) => (
            <li key={section.to}>
              <NavLink to={section.to} className={linkClass} onClick={() => setMenuOpen(false)}>
                {section.label} <span className="text-xs text-muted">· {section.planet}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}

export default Navbar;
