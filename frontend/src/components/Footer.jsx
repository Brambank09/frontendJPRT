import { Link } from "react-router-dom";
import { Mail, MapPin } from "lucide-react";
import jprtLogo from "../assets/jprt-logo.png";

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] text-[#f5f2ec] border-t-[3px] border-black mt-16">
      <div className="h-2.5 w-full jprt-sunset-bar border-b-[3px] border-black" aria-hidden="true" />
      <div className="max-w-7xl mx-auto px-6 py-14 grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <div className="mb-4">
            <img
              src={jprtLogo}
              alt="JPRT Racing Specialist"
              width={200}
              height={97}
              className="h-12 md:h-14 w-auto object-contain brightness-0 invert"
            />
          </div>
          <p className="text-neutral-300 max-w-md leading-relaxed">
            A sim racing team obsessed with crashing into eachothers instead of working the way out of field. Founded in Jember, racing worldwide.
          </p>
          <div className="flex items-center gap-3 mt-6">
            <a
              href="https://www.instagram.com/wearejprt/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="w-11 h-11 border-[3px] border-white flex items-center justify-center hover:bg-[#ff5b1f] hover:text-black hover:border-[#ff5b1f] transition-colors"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noreferrer"
              aria-label="YouTube"
              className="w-11 h-11 border-[3px] border-white flex items-center justify-center hover:bg-[#ff5b1f] hover:text-black hover:border-[#ff5b1f] transition-colors"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
            </a>
            <a
              href="https://x.com"
              target="_blank"
              rel="noreferrer"
              aria-label="X"
              className="w-11 h-11 border-[3px] border-white flex items-center justify-center hover:bg-[#ff5b1f] hover:text-black hover:border-[#ff5b1f] transition-colors"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
          </div>
        </div>
        <div>
          <div className="display-font text-lg mb-4">EXPLORE</div>
          <ul className="space-y-2 text-neutral-300">
            <li><Link to="/news" className="hover:text-[#ff5b1f] inline-block py-1">News</Link></li>
            <li><Link to="/gallery" className="hover:text-[#ff5b1f] inline-block py-1">Gallery</Link></li>
            <li><Link to="/drivers" className="hover:text-[#ff5b1f] inline-block py-1">Rosters</Link></li>
            <li><Link to="/results" className="hover:text-[#ff5b1f] inline-block py-1">Results</Link></li>
            <li><Link to="/upcoming" className="hover:text-[#ff5b1f] inline-block py-1">Upcoming</Link></li>
          </ul>
        </div>
        <div>
          <div className="display-font text-lg mb-4">CONTACT</div>
          <ul className="space-y-2 text-neutral-300">
            <li className="flex items-center gap-2"><Mail className="w-4 h-4 text-[#ff5b1f] shrink-0" aria-hidden="true" /> wearejprt@gmail.com.race</li>
            <li className="flex items-center gap-2"><MapPin className="w-4 h-4 text-[#ff5b1f] shrink-0" aria-hidden="true" /> Jember, East Java, Indonesia</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-2 text-[11px] mono-font uppercase text-neutral-300">
          <div>© {new Date().getFullYear()} JPRT. All rights reserved.</div>
          <div>Built for speed. Tuned for glory.</div>
        </div>
      </div>
    </footer>
  );
}
