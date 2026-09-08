import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, Flag } from "lucide-react";

const navItems = [
  { to: "/", label: "HOME" },
  { to: "/news", label: "NEWS" },
  { to: "/gallery", label: "GALLERY" },
  { to: "/drivers", label: "ROOSTERS" },
  { to: "/results", label: "RESULTS" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  return (
    <div className="sticky top-0 z-50 px-3 md:px-6 pt-3 md:pt-4">
      <header
        className={`header-floating mx-auto max-w-7xl border-[3px] border-black bg-white transition-all duration-300 ${
          scrolled ? "shadow-[6px_6px_0_0_#ff5b1f]" : "shadow-[10px_10px_0_0_#0a0a0a]"
        }`}
      >
        <div className="flex items-center justify-between px-4 md:px-6 py-3">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-11 h-11 bg-[#ff5b1f] border-[3px] border-black flex items-center justify-center display-font text-black text-xl group-hover:rotate-[-6deg] transition-transform">
              J
            </div>
            <div className="leading-none">
              <div className="display-font text-xl tracking-tight">JPRT</div>
              <div className="text-[10px] mono-font uppercase text-neutral-600">Racing Specialist</div>
            </div>
          </Link>
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                end={n.to === "/"}
                className={({ isActive }) =>
                  `px-3 py-2 text-sm display-font tracking-wide border-[3px] transition-all ${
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
              <span className="w-2 h-2 bg-red-500 pulse-dot rounded-full" />
              LIVE SEASON 25
            </div>
            <Link to="/admin" className="brut-btn-outline !py-2 !px-3 !text-xs">
              <Flag className="w-4 h-4" /> ADMIN
            </Link>
          </div>
          <button className="md:hidden p-2 border-[3px] border-black bg-[#ff5b1f]" onClick={() => setOpen((v) => !v)}>
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
        {open && (
          <div className="md:hidden border-t-[3px] border-black bg-white">
            {navItems.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                end={n.to === "/"}
                className={({ isActive }) =>
                  `block px-5 py-3 display-font border-b border-black/10 ${isActive ? "bg-black text-[#ff5b1f]" : ""}`
                }
              >
                {n.label}
              </NavLink>
            ))}
            <Link to="/admin" className="block px-5 py-3 display-font bg-[#ff5b1f]">ADMIN DASHBOARD</Link>
          </div>
        )}
      </header>
    </div>
  );
}