import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useSiteSettings } from "../useRemote";
import jprtLogo from "../assets/jprt-logo.png";

const navItems = [
  { to: "/", label: "HOME" },
  { to: "/news", label: "NEWS" },
  { to: "/gallery", label: "GALLERY" },
  { to: "/drivers", label: "ROSTERS" },
  { to: "/results", label: "RESULTS" },
  { to: "/upcoming", label: "UPCOMING" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { settings } = useSiteSettings();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="sticky top-0 z-50 px-3 md:px-6 pt-3 md:pt-4">
      <header
        className={`header-floating mx-auto max-w-7xl border-[3px] border-black bg-white transition-all duration-300 ${
          scrolled ? "shadow-[6px_6px_0_0_#ff5b1f]" : "shadow-[10px_10px_0_0_#0a0a0a]"
        }`}
      >
        <div className="flex items-center justify-between px-4 md:px-6 py-3">
          <Link to="/" aria-label="JPRT Home" className="flex items-center min-h-[44px] py-1 group">
            <img
              src={jprtLogo}
              alt="JPRT Racing Specialist"
              width={156}
              height={76}
              className="h-10 md:h-11 w-auto object-contain group-hover:scale-[1.03] transition-transform"
            />
          </Link>
          <nav aria-label="Main navigation" className="hidden md:flex items-center gap-1">
            {navItems.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                end={n.to === "/"}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `px-3 py-2 min-h-[44px] inline-flex items-center text-sm display-font tracking-wide border-[3px] transition-all ${
                    isActive
                      ? "bg-black text-[#ff5b1f] border-black"
                      : "bg-transparent border-transparent hover:bg-[#ff5b1f] hover:border-black"
                  }`
                }
              >
                {n.label}
              </NavLink>
            ))}
          </nav>
          <div className="hidden md:flex items-center gap-2">
            <div className="mono-font text-[11px] uppercase text-neutral-700 flex items-center gap-2">
              <span className="w-2 h-2 bg-red-600 rounded-full" aria-hidden="true" />
              {settings.liveSeason}
            </div>
          </div>
          <button
            type="button"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            className="md:hidden min-h-[44px] min-w-[44px] p-2 border-[3px] border-black bg-[#ff5b1f] inline-flex items-center justify-center"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
        {open && (
          <nav aria-label="Mobile navigation" className="md:hidden border-t-[3px] border-black bg-white">
            {navItems.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                end={n.to === "/"}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `block px-5 py-3 min-h-[44px] display-font border-b border-black/10 ${isActive ? "bg-black text-[#ff5b1f]" : ""}`
                }
              >
                {n.label}
              </NavLink>
            ))}
          </nav>
        )}
        <div className="h-2 w-full jprt-sunset-bar border-t-[2px] border-black" aria-hidden="true" />
      </header>
    </div>
  );
}
