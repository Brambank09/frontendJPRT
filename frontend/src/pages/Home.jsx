import React from "react";
import { useRemote } from "../useRemote";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Calendar, Trophy, Users, Flag, Zap, ChevronRight } from "lucide-react";
import { HERO_IMAGE, partners, wantedDriver } from "../mock";
import BgDecor from "../components/BgDecor";

const fmtDate = (iso) => new Date(iso).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });

function Hero() {
  // Ganti URL ini dengan path file video Anda (misal: "/hero-video.mp4")
  const HERO_VIDEO_URL = "/hero-video.mp4";

  return (
    <section className="relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-3 md:px-6 pt-6">
        <div className="relative border-[3px] border-black overflow-hidden bg-black min-h-[560px] md:min-h-[640px] flex flex-col justify-end">
          
          {/* 1. Background Video Full-Width */}
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover z-0 opacity-90"
          >
            <source src={HERO_VIDEO_URL} type="video/mp4" />
            Browser Anda tidak mendukung tag video.
          </video>

          {/* 2. Gradient Gelap Tipis (Agar video tetap jernih & teks tetap kontras) */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-black/20 z-10 pointer-events-none" />

          {/* 3. Aksen Halftone & Garis Lintasan Halus */}
          <div className="absolute inset-0 z-10 pointer-events-none opacity-40">
            <BgDecor variant="dark" intensity={0.5} />
          </div>

          {/* 4. Teks Vertikal Portimao */}
          <div className="hidden md:flex absolute left-2 top-0 bottom-0 z-20 items-center pointer-events-none">
            <div
              className="display-font text-white/30 tracking-tighter whitespace-nowrap"
              style={{
                writingMode: "vertical-rl",
                transform: "rotate(180deg)",
                fontSize: "min(8vw, 110px)",
                lineHeight: 0.85,
              }}
            >
              WEAREJPRT <span className="text-[#ff5b1f]">•</span> WEAREJPRT
            </div>
          </div>

          {/* 5. Konten Utama (Teks WE ARE JPRT di atas Video) */}
          <div className="relative z-20 p-6 md:p-14 md:pl-32 max-w-3xl">
            <div className="mono-font text-[11px] uppercase text-[#ff5b1f] mb-3 tracking-widest flex items-center gap-2">
              <span className="w-2 h-2 bg-[#ff5b1f] rounded-full pulse-dot" /> SEASON 2026
            </div>
            <h1 className="display-font text-white text-[16vw] md:text-[9vw] leading-[0.82] tracking-tighter drop-shadow-[6px_6px_0_rgba(0,0,0,0.9)]">
              WE ARE<br />
              <span className="text-[#ff5b1f]">JPRT<span className="text-white">.</span></span>
            </h1>
            <p className="text-neutral-200 max-w-lg text-base md:text-lg leading-snug mt-5 font-normal">
              <span className="display-font text-[#ff5b1f]">RACING SPECIALIST.</span> A sim racing team engineered around canda and tawa.
            </p>
            <div className="flex flex-wrap gap-3 mt-6">
              <Link to="/drivers" className="brut-btn">
                MEET THE ROOSTERS <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/results" className="brut-btn-outline !bg-white">
                RESULTS →
              </Link>
            </div>
          </div>

          {/* 6. Tag Sudut */}
          <div className="absolute top-4 right-4 bg-white border-[3px] border-black px-3 py-1.5 mono-font text-[11px] uppercase z-30">
            EST. 2022 • JEMBER
          </div>
          <div className="absolute bottom-4 right-4 flex items-center gap-2 bg-black text-[#ff5b1f] border-[3px] border-white px-3 py-1.5 mono-font text-[11px] uppercase z-30">
            <Zap className="w-3.5 h-3.5" /> NEXT: Sprint Series R2 • 11 SEP
          </div>
        </div>

        {/* Baris Statistik */}
        <div className="grid grid-cols-2 md:grid-cols-4 -mt-[3px]">
          {[
            { k: "70+", v: "RACE WINS" },
            { k: "143", v: "PODIUMS" },
            { k: "6", v: "DRIVERS" },
            { k: "12", v: "CHAMPIONSHIPS" },
          ].map((s, i) => (
            <div
              key={i}
              className={`border-[3px] border-black p-5 ${
                i % 2 === 0 ? "bg-[#ff5b1f]" : "bg-white"
              } ${i > 0 ? "md:border-l-0" : ""} ${i > 1 ? "md:border-t-0" : ""}`}
            >
              <div className="display-font text-4xl md:text-5xl">{s.k}</div>
              <div className="mono-font text-[11px] uppercase mt-1">{s.v}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WantedDriverCard() {
  return (
    <div className="relative border-[3px] border-black bg-[#fecfb8] p-6 md:p-8 overflow-hidden card-lift">
      <div className="absolute -top-6 -right-6 w-40 h-40 bg-[#ff5b1f] rotate-12 border-[3px] border-black" />
      <div className="absolute top-4 right-4 w-6 h-6 bg-black rounded-full" />
      <div className="mono-font text-[11px] uppercase tracking-widest text-black/70">// Recruitment open</div>
      <h3 className="display-font text-5xl md:text-6xl leading-[0.9] mt-2">{wantedDriver.headline}</h3>
      <p className="mt-4 max-w-md text-black/80">{wantedDriver.subline}</p>
      <ul className="mt-4 space-y-1.5">
        {wantedDriver.requirements.map((r, i) => (
          <li key={i} className="flex items-start gap-2 text-sm">
            <ChevronRight className="w-4 h-4 mt-0.5 text-black" />
            <span>{r}</span>
          </li>
        ))}
      </ul>
      <button className="brut-btn mt-6">{wantedDriver.cta} <ArrowUpRight className="w-4 h-4" /></button>
    </div>
  );
}

function NewsBlock() {
  const remoteNews=useRemote("news");
  const latest = remoteNews.slice(0, 3);
  return (
    <div className="border-[3px] border-black bg-[#ff5b1f] card-lift">
      <div className="flex items-center justify-between px-5 py-3 border-b-[3px] border-black bg-black text-[#ff5b1f]">
        <div className="flex items-center gap-2 display-font"><Zap className="w-4 h-4" /> NEWS / LATEST</div>
        <Link to="/news" className="mono-font text-[11px] uppercase hover:text-white">All →</Link>
      </div>
      <div className="divide-y-[3px] divide-black">
        {latest.map((n) => (
          <Link to={`/news/${n.id}`} key={n.id} className="flex gap-4 p-4 items-center hover:bg-black hover:text-[#ff5b1f] transition-colors group">
            <img src={n.image} alt={n.title} className="w-24 h-20 object-cover border-[3px] border-black shrink-0" />
            <div className="min-w-0">
              <div className="mono-font text-[10px] uppercase opacity-80">{n.category} • {fmtDate(n.date)}</div>
              <div className="display-font text-sm md:text-base leading-tight line-clamp-2 group-hover:underline">{n.title}</div>
            </div>
            <ArrowRight className="w-4 h-4 shrink-0 opacity-70 group-hover:translate-x-1 transition-transform" />
          </Link>
        ))}
      </div>
    </div>
  );
}

function GalleryBlock() {
  const remoteGallery=useRemote("gallery");
  const shots = remoteGallery.slice(0, 4);
  return (
    <div className="border-[3px] border-black bg-white card-lift">
      <div className="flex items-center justify-between px-5 py-3 border-b-[3px] border-black bg-[#ff5b1f]">
        <div className="display-font">GALLERY / SHOTS</div>
        <Link to="/gallery" className="mono-font text-[11px] uppercase hover:underline">All →</Link>
      </div>
      <div className="grid grid-cols-2 gap-0">
        {shots.map((g, i) => (
          <div key={g.id} className={`relative overflow-hidden group ${i % 2 === 1 ? "border-l-[3px]" : ""} ${i > 1 ? "border-t-[3px]" : ""} border-black`}>
            {g.mediaKind === "VIDEO" ? (
              <video src={g.src} muted playsInline className="w-full h-32 md:h-40 object-cover" />
            ) : (
              <img src={g.src} alt={g.caption} className="w-full h-32 md:h-40 object-cover group-hover:scale-105 transition-transform duration-500" />
            )}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-colors flex items-end p-2">
              <span className="opacity-0 group-hover:opacity-100 transition-opacity mono-font text-[10px] uppercase text-white">{g.event}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function RoostersStrip() {
  const remoteDrivers=useRemote("drivers");
  const featured = remoteDrivers.slice(0, 4);
  return (
    <section className="max-w-7xl mx-auto px-3 md:px-6 mt-10">
      <div className="relative border-[3px] border-black bg-[#ff5b1f] overflow-hidden">
        <div className="absolute inset-0 stripes-bg opacity-30" />
        <div className="relative grid md:grid-cols-[1fr_auto] items-center gap-6 p-6 md:p-10">
          <div>
            <div className="mono-font text-[11px] uppercase text-black/70">// The team</div>
            <h2 className="display-font text-6xl md:text-8xl leading-[0.85] mt-1">MEET OUR<br /><span className="italic">ROOSTERS</span></h2>
            <Link to="/drivers" className="inline-flex items-center gap-2 mt-6 bg-white border-[3px] border-black px-6 py-2.5 display-font shadow-[6px_6px_0_0_#0a0a0a] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[10px_10px_0_0_#0a0a0a] transition-all">
              MORE <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {featured.map((d, i) => (
              <Link key={d.id} to="/drivers" className="relative bg-white border-[3px] border-black overflow-hidden group card-lift" style={{ transform: `rotate(${i % 2 === 0 ? -1.5 : 1.5}deg)` }}>
                <img src={d.image} alt={d.name} className="w-full h-44 md:h-56 object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-2 left-2 bg-black text-[#ff5b1f] mono-font text-[10px] px-2 py-1 uppercase">#{d.number}</div>
                <div className="absolute bottom-0 inset-x-0 bg-white border-t-[3px] border-black px-3 py-2">
                  <div className="display-font text-sm truncate">{d.name}</div>
                  <div className="mono-font text-[10px] uppercase text-neutral-600 truncate">{d.nickname}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ResultsTable() {
  const remoteResults=useRemote("results");
  const remoteUpcoming=useRemote("upcoming");
  const todayLocal=(()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;})();
  const futureRaces=remoteUpcoming.filter(u=>String(u.date||"").slice(0,10)>=todayLocal).sort((a,b)=>String(a.date).localeCompare(String(b.date)));
  const nextRace=futureRaces[0];
  return (
    <section className="max-w-7xl mx-auto px-3 md:px-6 mt-10">
      <div className="border-[3px] border-black bg-[#f5f2ec]">
        <div className="flex items-center justify-between px-5 py-3 border-b-[3px] border-black bg-black text-[#ff5b1f]">
          <div className="flex items-center gap-2 display-font text-lg"><Trophy className="w-5 h-5" /> RESULTS</div>
          <Link to="/results" className="mono-font text-[11px] uppercase text-white hover:text-[#ff5b1f]">Full board →</Link>
        </div>
        <div className="grid grid-cols-[80px_1fr_1fr_100px_80px] md:grid-cols-[110px_1fr_1fr_140px_100px] gap-0 bg-white">
          <div className="display-font text-xs uppercase p-3 border-b-[3px] border-black bg-neutral-100">TGL</div>
          <div className="display-font text-xs uppercase p-3 border-b-[3px] border-black bg-neutral-100">Event</div>
          <div className="display-font text-xs uppercase p-3 border-b-[3px] border-black bg-neutral-100 hidden md:block">Drivers</div>
          <div className="display-font text-xs uppercase p-3 border-b-[3px] border-black bg-neutral-100 hidden md:block">Car</div>
          <div className="display-font text-xs uppercase p-3 border-b-[3px] border-black bg-neutral-100 text-right">POS</div>
          {remoteResults.map((r) => (
            <React.Fragment key={r.id}>
              <div className="result-row col-span-full grid grid-cols-[80px_1fr_1fr_100px_80px] md:grid-cols-[110px_1fr_1fr_140px_100px] items-center border-b border-black/10 cursor-pointer">
                <div className="mono-font text-[11px] p-3">{fmtDate(r.date)}</div>
                <div className="p-3">
                  <div className="display-font text-sm md:text-base">{r.event}</div>
                  <div className="mono-font text-[10px] uppercase opacity-70">{r.track}</div>
                </div>
                <div className="p-3 text-xs hidden md:block">{r.drivers.join(" • ")}</div>
                <div className="p-3 mono-font text-[11px] hidden md:block">{r.car}</div>
                <div className="p-3 flex items-center justify-end gap-2 display-font text-lg">
                  <span>{r.pos}</span>
                  <ArrowRight className="w-4 h-4 row-arrow" />
                </div>
              </div>
            </React.Fragment>
          ))}
        </div>
      </div>
      <div className="grid md:grid-cols-2 gap-4 mt-4">
        <div className="border-[3px] border-black bg-[#ff5b1f] p-5">
          <div className="flex items-center gap-2 display-font"><Calendar className="w-4 h-4" /> NEXT UP</div>
          <div className="display-font text-3xl md:text-4xl mt-2 leading-tight">{nextRace ? nextRace.event : "NO RACE SCHEDULED"}</div>
          <div className="mono-font text-[11px] uppercase mt-1">{nextRace ? `${fmtDate(nextRace.date)} • ${nextRace.track}` : "Add upcoming events from admin panel"}</div>
          <div className="mt-3 text-sm">Drivers: <span className="display-font">{nextRace ? nextRace.drivers.join(", ") : "—"}</span></div>
        </div>
        <div className="border-[3px] border-black bg-white p-5">
          <div className="flex items-center gap-2 display-font"><Flag className="w-4 h-4" /> UPCOMING</div>
          <ul className="mt-3 space-y-2">
            {futureRaces.slice(1).map((u) => (
              <li key={u.id} className="flex items-center justify-between border-b border-black/10 pb-2">
                <div>
                  <div className="display-font text-sm">{u.event}</div>
                  <div className="mono-font text-[10px] uppercase opacity-70">{u.track}</div>
                </div>
                <div className="mono-font text-[11px]">{fmtDate(u.date)}</div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Partners() {
  const loop = [...partners, ...partners];
  return (
    <section className="max-w-7xl mx-auto px-3 md:px-6 mt-14">
      <div className="text-center mb-6">
        <div className="mono-font text-[11px] uppercase text-neutral-600 tracking-widest">// Backed by</div>
        <h2 className="display-font text-4xl md:text-5xl mt-1">PARTNERS</h2>
      </div>
      <div className="relative border-[3px] border-black bg-white overflow-hidden">
        <div className="marquee-track py-6">
          {loop.map((p, i) => (
            <div key={i} className="px-8 flex items-center gap-3 whitespace-nowrap">
              <span className="w-3 h-3 bg-[#ff5b1f] border-2 border-black" />
              <span className="display-font text-2xl md:text-3xl">{p.name}</span>
              <span className="mono-font text-[10px] uppercase text-neutral-500">{p.tier}</span>
              <span className="text-neutral-400">•</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="max-w-7xl mx-auto px-3 md:px-6 mt-14">
      <div className="grid md:grid-cols-[1.2fr_1fr] gap-4">
        <div className="border-[3px] border-black bg-black text-white p-6 md:p-10 relative overflow-hidden">
          <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-[#ff5b1f] rotate-12 border-[3px] border-white opacity-90" />
          <div className="relative">
            <div className="mono-font text-[11px] uppercase text-[#ff5b1f]">// Talk to us</div>
            <h3 className="display-font text-5xl md:text-6xl leading-[0.9] mt-1">RACE WITH<br />JPRT.</h3>
            <p className="text-neutral-300 mt-4 max-w-md">Sponsorship, driver applications, media — send it our way. We answer fast.</p>
            <div className="flex flex-wrap gap-3 mt-6">
              <a href="mailto:team@jprt.race" className="brut-btn">EMAIL US <ArrowUpRight className="w-4 h-4" /></a>
              <a href="#" className="brut-btn-outline !bg-white">DISCORD →</a>
            </div>
          </div>
        </div>
        <div className="border-[3px] border-black bg-[#ff5b1f] p-6 md:p-8">
          <div className="display-font text-2xl mb-4 flex items-center gap-2"><Users className="w-5 h-5" /> HQ / SIM LAB</div>
          <ul className="space-y-2 text-sm">
            <li><span className="mono-font text-[11px] uppercase">Address →</span><br />Jl. Prestige No. 07, Kebayoran Baru, Jakarta 12160</li>
            <li><span className="mono-font text-[11px] uppercase">Hours →</span><br />Mon–Sat, 10:00 — 22:00 WIB</li>
            <li><span className="mono-font text-[11px] uppercase">Email →</span><br />team@jprt.race</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="pb-6">
      <Hero />
      <section className="max-w-7xl mx-auto px-3 md:px-6 mt-8 grid md:grid-cols-[1.1fr_1fr] gap-4">
        <WantedDriverCard />
        <div className="grid gap-4">
          <NewsBlock />
          <GalleryBlock />
        </div>
      </section>
      <RoostersStrip />
      <ResultsTable />
      <Partners />
      <Contact />
    </div>
  );
}