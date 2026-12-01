import { useEffect, useMemo, useState } from "react";
import { useRemoteState, useSiteSettings } from "../useRemote";
import { sortDriversByNumber } from "../api";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Calendar, Trophy, Users, Flag, Zap } from "lucide-react";
import { partners } from "../mock";
import BgDecor from "../components/BgDecor";
import LiveryDivider from "../components/LiveryDivider";
import RecruitmentModal from "../components/RecruitmentModal";
import poster1 from "../assets/recruitment-1.png";
import poster2 from "../assets/recruitment-2.png";
import poster3 from "../assets/recruitment-3.png";

const POSTERS = [
  { src: poster1, alt: "JPRT Open Recruitment poster featuring touring car lineup" },
  { src: poster2, alt: "JPRT Open Recruitment open for newcomers and veterans in sprint and endurance" },
  { src: poster3, alt: "JPRT driver benefits: driving skills, setups, livery creativity, and team connections" },
];

const localToday = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

const fmtDate = (iso) => {
  if (!iso) return "TBA";
  const d = new Date(`${String(iso).slice(0, 10)}T00:00:00`);
  if (Number.isNaN(d.getTime())) return String(iso);
  return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
};

const fmtShortUpper = (iso) => {
  if (!iso) return "TBA";
  const d = new Date(`${String(iso).slice(0, 10)}T00:00:00`);
  if (Number.isNaN(d.getTime())) return String(iso);
  return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short" }).toUpperCase();
};

function Hero({ settings, nextRace }) {
  const HERO_VIDEO_URL = "/hero-video.mp4";
  const stats = [
    { k: settings.raceWins, v: "RACE WINS" },
    { k: settings.podiums, v: "PODIUMS" },
    { k: settings.driversCount, v: "DRIVERS" },
    { k: settings.championships, v: "CHAMPIONSHIPS" },
  ];

  return (
    <section className="relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-3 md:px-6 pt-6">
        <div className="relative border-[3px] border-black overflow-hidden bg-black min-h-[560px] md:min-h-[640px] flex flex-col justify-end">
          <video
            autoPlay
            loop
            muted
            playsInline
            width={1280}
            height={720}
            className="absolute inset-0 w-full h-full object-cover z-0 opacity-90"
          >
            <source src={HERO_VIDEO_URL} type="video/mp4" />
            Your browser does not support the video tag.
          </video>

          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/55 to-black/25 z-10 pointer-events-none" />

          <div className="absolute inset-0 z-10 pointer-events-none opacity-40">
            <BgDecor variant="dark" intensity={0.5} />
          </div>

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

          <div className="relative z-20 p-6 md:p-14 md:pl-32 max-w-3xl">
            <div className="mono-font text-[11px] uppercase text-[#ff5b1f] mb-3 tracking-widest flex items-center gap-2">
              <span className="w-2 h-2 bg-[#ff5b1f] rounded-full" aria-hidden="true" />
              {settings.liveSeason}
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
                MEET THE ROSTERS <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link to="/results" className="brut-btn-outline !bg-white">
                RESULTS <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="absolute top-4 right-4 bg-white border-[3px] border-black px-3 py-1.5 mono-font text-[11px] uppercase z-30">
            EST. 2022 • JEMBER
          </div>
          <Link
            to="/upcoming"
            className="absolute bottom-4 right-4 flex items-center gap-2 bg-black text-[#ff5b1f] border-[3px] border-white px-3 py-1.5 mono-font text-[11px] uppercase z-30 hover:bg-[#ff5b1f] hover:text-black transition-colors"
          >
            <Zap className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>
              {nextRace ? `NEXT: ${nextRace.event} • ${fmtShortUpper(nextRace.date)}` : "NEXT RACE: TBA"}
            </span>
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 -mt-[3px]">
          {stats.map((s, i) => (
            <div
              key={s.v}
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

function NewsSlideText({ item }) {
  const snippet = item.excerpt || (item.body ? item.body.slice(0, 180) : "");
  return (
    <>
      <h2 className="display-font text-2xl sm:text-3xl md:text-4xl text-white leading-[1.06] max-w-2xl line-clamp-3">
        {item.title}
      </h2>
      {snippet && (
        <p className="text-sm md:text-base text-neutral-100 leading-relaxed mt-2.5 max-w-xl line-clamp-3">
          {snippet}
        </p>
      )}
    </>
  );
}

function NewsShowcase() {
  const { data: remoteNews, loading, error } = useRemoteState("news");
  const { settings } = useSiteSettings();
  const latest = useMemo(
    () =>
      [...remoteNews]
        .filter(item => !settings.homeNewsConfigured || String(settings.homeNewsIds || "").split(",").includes(String(item.id)))
        .sort((a, b) => {
          const dateCmp = String(b.date || "").localeCompare(String(a.date || ""));
          return dateCmp !== 0 ? dateCmp : Number(b.id || 0) - Number(a.id || 0);
        })
        .slice(0, 5),
    [remoteNews, settings.homeNewsConfigured, settings.homeNewsIds]
  );

  const [activeIndex, setActiveIndex] = useState(0);
  const [leavingIndex, setLeavingIndex] = useState(null);
  const [animTick, setAnimTick] = useState(0);

  const safeActive = latest.length > 0 && activeIndex < latest.length ? activeIndex : 0;
  const current = latest[safeActive] || null;
  const leaving = leavingIndex !== null && leavingIndex !== safeActive ? latest[leavingIndex] : null;

  useEffect(() => {
    if (leavingIndex === null) return undefined;
    const timer = setTimeout(() => setLeavingIndex(null), 350);
    return () => clearTimeout(timer);
  }, [leavingIndex]);

  const goToSlide = (nextIdx) => {
    if (latest.length === 0 || nextIdx === safeActive) return;
    setLeavingIndex(safeActive);
    setActiveIndex(nextIdx);
    setAnimTick((t) => t + 1);
  };

  if (loading) {
    return (
      <div className="h-full min-h-[440px] sm:min-h-[500px] border-[3px] border-black bg-[#0a0a0a] text-white shadow-[8px_8px_0_0_#0a0a0a] p-6 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="mono-font text-xs uppercase text-[#ff5b1f] flex items-center gap-2">
            <Zap className="w-4 h-4" aria-hidden="true" /> LATEST NEWS
          </span>
          <Link to="/news" className="mono-font text-xs uppercase text-white hover:text-[#ff5b1f] py-2">
            ALL NEWS →
          </Link>
        </div>
        <div className="mono-font text-xs uppercase text-neutral-300">Loading latest news...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="h-full min-h-[440px] sm:min-h-[500px] border-[3px] border-black bg-[#0a0a0a] text-white shadow-[8px_8px_0_0_#0a0a0a] p-6 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="mono-font text-xs uppercase text-[#ff5b1f]">LATEST NEWS</span>
          <Link to="/news" className="mono-font text-xs uppercase text-white hover:text-[#ff5b1f] py-2">
            ALL NEWS →
          </Link>
        </div>
        <div role="alert" className="p-4 border-[3px] border-red-600 bg-red-100 text-red-900 text-sm">
          Could not load news: {error}
        </div>
      </div>
    );
  }

  if (!current) {
    return (
      <div className="h-full min-h-[440px] sm:min-h-[500px] border-[3px] border-black bg-[#0a0a0a] text-white shadow-[8px_8px_0_0_#0a0a0a] p-6 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="mono-font text-xs uppercase text-[#ff5b1f]">LATEST NEWS</span>
          <Link to="/news" className="mono-font text-xs uppercase text-white hover:text-[#ff5b1f] py-2">
            ALL NEWS →
          </Link>
        </div>
        <div>
          <h2 className="display-font text-3xl">NO NEWS ARTICLES YET</h2>
          <p className="text-sm text-neutral-300 mt-2">Publish race reports and team updates from the admin panel.</p>
        </div>
      </div>
    );
  }

  return (
    <section
      aria-label="Latest news slideshow"
      className="relative h-full min-h-[440px] sm:min-h-[520px] border-[3px] border-black bg-[#0a0a0a] shadow-[8px_8px_0_0_#0a0a0a] hover:shadow-[12px_12px_0_0_#0a0a0a] transition-shadow overflow-hidden flex flex-col justify-between"
    >
      {/* Background images with crisp rendering and crossfade */}
      <div className="absolute inset-0 z-0">
        {latest.map((item, i) => (
          <div
            key={item.id}
            aria-hidden={i !== safeActive ? "true" : undefined}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              i === safeActive ? "opacity-100 z-[1]" : "opacity-0 z-0 pointer-events-none"
            }`}
          >
            {item.image ? (
              <img
                src={item.image}
                alt={item.title}
                width={960}
                height={540}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-neutral-900 relative">
                <BgDecor variant="dark" intensity={0.45} />
              </div>
            )}
          </div>
        ))}
        <div className="absolute inset-x-0 bottom-0 h-[62%] z-[2] bg-gradient-to-t from-black/90 via-black/50 to-transparent pointer-events-none" />
      </div>

      {/* Top bar */}
      <div className="relative z-20 flex items-center justify-between px-5 sm:px-7 pt-4">
        <div className="inline-flex items-center gap-2 bg-black/75 border border-white/25 px-3 py-1.5 mono-font text-[11px] uppercase text-[#ff5b1f]">
          <Zap className="w-3.5 h-3.5" aria-hidden="true" />
          <span>NEWS / LATEST</span>
        </div>
        <Link
          to="/news"
          className="inline-flex items-center min-h-[44px] px-3 bg-black/75 border border-white/25 mono-font text-[11px] uppercase text-white hover:bg-[#ff5b1f] hover:text-black hover:border-black transition-colors"
        >
          ALL NEWS →
        </Link>
      </div>

      {/* Lower WRC-style text overlay + bullets */}
      <div className="relative z-20 p-5 sm:p-8 pt-16 mt-auto">
        <div className="relative overflow-hidden">
          {leaving && (
            <div aria-hidden="true" className="absolute inset-x-0 bottom-0 news-slide-exit">
              <NewsSlideText item={leaving} />
            </div>
          )}
          <div key={`${safeActive}-${animTick}`} className={animTick > 0 ? "news-slide-enter" : ""}>
            <NewsSlideText item={current} />
            <div className="flex flex-wrap items-center gap-3.5 mt-5">
              <Link
                to={`/news/${current.id}`}
                className="inline-flex items-center justify-center min-h-[44px] px-6 py-2 rounded-full bg-[#ff5b1f] text-black font-bold text-sm hover:bg-white transition-colors"
              >
                Read Story
              </Link>
              {current.date && (
                <span className="mono-font text-xs uppercase tracking-wider text-white font-semibold px-3 py-1.5 bg-black/65 border border-white/30 rounded-full">
                  {fmtDate(current.date)}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Bullet progress bar pagination */}
        <div className="flex items-center gap-1 mt-5 pt-2" role="group" aria-label="News slideshow pages">
          {latest.map((slide, i) => {
            const active = i === safeActive;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => goToSlide(i)}
                aria-label={`Slide ${i + 1}: ${slide.title}`}
                aria-current={active ? "true" : undefined}
                className="min-h-[44px] px-1 inline-flex items-center group"
              >
                {active ? (
                  <span className="w-11 h-2 rounded-full bg-white/30 overflow-hidden block">
                    <span
                      key={`${safeActive}-${animTick}`}
                      onAnimationEnd={() => {
                        if (latest.length > 1) goToSlide((safeActive + 1) % latest.length);
                      }}
                      className={`block h-full w-full bg-white rounded-full ${
                        latest.length > 1 ? "slide-progress-bar" : ""
                      }`}
                    />
                  </span>
                ) : (
                  <span className="w-2.5 h-2.5 rounded-full bg-white/45 group-hover:bg-white/85 block transition-colors" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function WantedDriverCard({ onApply }) {
  const [posterIdx, setPosterIdx] = useState(0);

  useEffect(() => {
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }
    const timer = setInterval(() => {
      setPosterIdx((i) => (i + 1) % POSTERS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      aria-label="Driver recruitment posters"
      className="border-[3px] border-black bg-[#0a0a0a] shadow-[8px_8px_0_0_#0a0a0a] hover:shadow-[12px_12px_0_0_#0a0a0a] transition-shadow overflow-hidden flex flex-col justify-between"
    >
      <div className="relative aspect-[4/5] w-full bg-[#0a0a0a] overflow-hidden">
        {POSTERS.map((poster, i) => (
          <img
            key={poster.alt}
            src={poster.src}
            alt={poster.alt}
            width={819}
            height={1024}
            loading="lazy"
            aria-hidden={i !== posterIdx ? "true" : undefined}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ease-in-out ${
              i === posterIdx ? "opacity-100 z-[1]" : "opacity-0 z-0 pointer-events-none"
            }`}
          />
        ))}
      </div>

      <div className="h-[3px] w-full bg-gradient-to-r from-[#ff2a7a] via-[#ff6b4a] to-[#b8f3ff]" aria-hidden="true" />

      <div className="p-5 bg-[#0a0a0a] text-white flex flex-col gap-4">
        <h2 className="display-font text-lg sm:text-xl leading-snug text-white">
          JPRT is now opening recruitment for any new or experienced drivers!
        </h2>

        <button
          type="button"
          onClick={onApply}
          className="w-full min-h-[48px] px-5 py-3 bg-white text-black hover:bg-[#ff4d88] hover:text-black border-[3px] border-black display-font uppercase text-sm tracking-wide shadow-[5px_5px_0_0_#ff2a7a] hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all inline-flex items-center justify-center gap-2"
        >
          APPLY NOW <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}

function GalleryBlock() {
  const { data: remoteGallery, loading, error } = useRemoteState("gallery");
  const { settings } = useSiteSettings();
  const shots = remoteGallery.filter(item => !settings.homeGalleryConfigured || String(settings.homeGalleryIds || "").split(",").includes(String(item.id))).slice(0, 4);
  return (
    <div className="border-[3px] border-black bg-white card-lift">
      <div className="flex items-center justify-between px-5 py-3 border-b-[3px] border-black bg-[#ff5b1f]">
        <div className="display-font">GALLERY / SHOTS</div>
        <Link to="/gallery" className="mono-font text-[11px] uppercase hover:underline py-1">All →</Link>
      </div>
      {loading && <div className="p-4 mono-font text-xs uppercase">Loading gallery...</div>}
      {!loading && error && <div className="p-4 text-sm text-red-800">Could not load gallery: {error}</div>}
      {!loading && !error && shots.length === 0 && (
        <div className="p-4 text-sm text-neutral-700">No gallery media uploaded yet.</div>
      )}
      {shots.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-0">
          {shots.map((g, i) => (
            <Link
              to="/gallery"
              key={g.id}
              className={`relative overflow-hidden group block border-black ${
                i % 2 === 1 ? "border-l-[3px]" : ""
              } ${i >= 2 ? "border-t-[3px] md:border-t-0" : ""} ${
                i > 0 ? "md:border-l-[3px]" : ""
              }`}
            >
              {!g.src ? (
                <div className="w-full h-36 md:h-44 bg-neutral-100 grid place-items-center display-font text-xs">NO MEDIA</div>
              ) : g.mediaKind === "VIDEO" ? (
                <video src={g.src} muted playsInline width={320} height={176} className="w-full h-36 md:h-44 object-cover" />
              ) : (
                <img src={g.src} alt={g.caption || g.event || "JPRT gallery shot"} width={320} height={176} className="w-full h-36 md:h-44 object-cover group-hover:scale-105 transition-transform duration-500" />
              )}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/60 transition-colors flex items-end p-2">
                <span className="opacity-0 group-hover:opacity-100 transition-opacity mono-font text-[10px] uppercase text-white">{g.event}</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

function RostersStrip() {
  const { data: remoteDrivers, loading, error } = useRemoteState("drivers");
  const { settings } = useSiteSettings();
  const featured = useMemo(() => sortDriversByNumber(remoteDrivers.filter(item => !settings.homeDriversConfigured || String(settings.homeDriverIds || "").split(",").includes(String(item.id)))).slice(0, 4), [remoteDrivers, settings.homeDriversConfigured, settings.homeDriverIds]);
  return (
    <section className="max-w-7xl mx-auto px-3 md:px-6 mt-4">
      <div className="relative border-[3px] border-black bg-[#ff5b1f] overflow-hidden">
        <div className="absolute inset-0 stripes-bg opacity-30 pointer-events-none" aria-hidden="true" />
        <div className="relative grid md:grid-cols-[1fr_auto] items-center gap-6 p-6 md:p-10">
          <div>
            <div className="mono-font text-[11px] uppercase text-neutral-900">// The team</div>
            <h2 className="display-font text-6xl md:text-8xl leading-[0.85] mt-1">MEET OUR<br /><span className="italic">ROSTERS</span></h2>
            <Link to="/drivers" className="inline-flex items-center gap-2 min-h-[44px] mt-6 bg-white border-[3px] border-black px-6 py-2.5 display-font shadow-[6px_6px_0_0_#0a0a0a] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[10px_10px_0_0_#0a0a0a] transition-all">
              VIEW ROSTERS <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
          {loading ? (
            <div className="bg-white border-[3px] border-black px-6 py-8 mono-font text-xs uppercase">Loading drivers...</div>
          ) : error ? (
            <div className="bg-white border-[3px] border-black px-6 py-8 text-sm text-red-800">Could not load drivers: {error}</div>
          ) : featured.length === 0 ? (
            <div className="bg-white border-[3px] border-black px-6 py-8 text-sm">No drivers published yet.</div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
              {featured.map((d, i) => (
                <Link key={d.id} to={`/drivers?driver=${d.id}`} className="relative bg-white border-[3px] border-black overflow-hidden group card-lift" style={{ transform: `rotate(${i % 2 === 0 ? -1.5 : 1.5}deg)` }}>
                  {d.image ? (
                    <img src={d.image} alt={d.name} width={220} height={224} className="w-full h-44 md:h-56 object-cover group-hover:scale-105 transition-transform duration-500" />
                  ) : (
                    <div className="w-full h-44 md:h-56 bg-neutral-100 grid place-items-center display-font text-3xl">#{d.number}</div>
                  )}
                  <div className="absolute top-2 left-2 bg-black text-[#ff5b1f] mono-font text-[10px] px-2 py-1 uppercase">#{d.number}</div>
                  <div className="absolute bottom-0 inset-x-0 bg-white border-t-[3px] border-black px-3 py-2">
                    <div className="display-font text-sm truncate">{d.name}</div>
                    <div className="mono-font text-[10px] uppercase text-neutral-700 truncate">{d.nickname}</div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function ResultsTable({ futureRaces, nextRace, upcomingLoading }) {
  const { data: remoteResults, loading, error } = useRemoteState("results");
  return (
    <section className="max-w-7xl mx-auto px-3 md:px-6 mt-4">
      <div className="border-[3px] border-black bg-[#f5f2ec]">
        <div className="flex items-center justify-between px-5 py-3 border-b-[3px] border-black bg-black text-[#ff5b1f]">
          <div className="flex items-center gap-2 display-font text-lg"><Trophy className="w-5 h-5" aria-hidden="true" /> RESULTS</div>
          <Link to="/results" className="mono-font text-[11px] uppercase text-white hover:text-[#ff5b1f] py-1">Full board →</Link>
        </div>
        <div className="grid grid-cols-[80px_1fr_80px] md:grid-cols-[110px_1fr_1fr_140px_100px] gap-0 bg-white">
          <div className="display-font text-xs uppercase p-3 border-b-[3px] border-black bg-neutral-100">DATE</div>
          <div className="display-font text-xs uppercase p-3 border-b-[3px] border-black bg-neutral-100">Event</div>
          <div className="display-font text-xs uppercase p-3 border-b-[3px] border-black bg-neutral-100 hidden md:block">Drivers</div>
          <div className="display-font text-xs uppercase p-3 border-b-[3px] border-black bg-neutral-100 hidden md:block">Car</div>
          <div className="display-font text-xs uppercase p-3 border-b-[3px] border-black bg-neutral-100 text-right">POS</div>
          {loading && <div className="col-span-full p-4 mono-font text-xs uppercase">Loading results...</div>}
          {!loading && error && <div className="col-span-full p-4 text-sm text-red-800">Could not load results: {error}</div>}
          {!loading && !error && remoteResults.length === 0 && (
            <div className="col-span-full p-6 text-center text-sm text-neutral-700">No race results published yet.</div>
          )}
          {remoteResults.map((r) => (
            <Link
              key={r.id}
              to="/results"
              className="result-row col-span-full grid grid-cols-[80px_1fr_80px] md:grid-cols-[110px_1fr_1fr_140px_100px] items-center border-b border-black/10"
            >
              <div className="mono-font text-[11px] p-3">{fmtDate(r.date)}</div>
              <div className="p-3 min-w-0">
                <div className="display-font text-sm md:text-base truncate">{r.event}</div>
                <div className="mono-font text-[10px] uppercase opacity-80 truncate">{r.track}</div>
              </div>
              <div className="p-3 text-xs hidden md:block">{r.drivers.join(" • ")}</div>
              <div className="p-3 mono-font text-[11px] hidden md:block">{r.car}</div>
              <div className="p-3 flex items-center justify-end gap-2 display-font text-lg">
                <span>{r.pos}</span>
                <ArrowRight className="w-4 h-4 row-arrow" aria-hidden="true" />
              </div>
            </Link>
          ))}
        </div>
      </div>
      <div className="grid md:grid-cols-2 gap-4 mt-4">
        <div className="border-[3px] border-black bg-[#ff5b1f] p-5">
          <div className="flex items-center gap-2 display-font"><Calendar className="w-4 h-4" aria-hidden="true" /> NEXT UP</div>
          <div className="display-font text-3xl md:text-4xl mt-2 leading-tight">
            {upcomingLoading ? "LOADING SCHEDULE..." : nextRace ? nextRace.event : "NO RACE SCHEDULED"}
          </div>
          <div className="mono-font text-[11px] uppercase mt-1">
            {nextRace ? `${fmtDate(nextRace.date)} • ${nextRace.track}` : "Add upcoming events from admin panel"}
          </div>
          <div className="mt-3 text-sm">
            Drivers: <span className="display-font">{nextRace && nextRace.drivers.length > 0 ? nextRace.drivers.join(", ") : "TBA"}</span>
          </div>
        </div>
        <div className="border-[3px] border-black bg-white p-5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 display-font"><Flag className="w-4 h-4" aria-hidden="true" /> UPCOMING</div>
            <Link to="/upcoming" className="mono-font text-[11px] uppercase hover:underline">Full calendar →</Link>
          </div>
          {futureRaces.slice(1).length === 0 ? (
            <p className="mt-4 text-sm text-neutral-700">No additional upcoming events on the calendar yet.</p>
          ) : (
            <ul className="mt-3 space-y-2">
              {futureRaces.slice(1).map((u) => (
                <li key={u.id} className="flex items-center justify-between border-b border-black/10 pb-2">
                  <div>
                    <div className="display-font text-sm">{u.event}</div>
                    <div className="mono-font text-[10px] uppercase text-neutral-700">{u.track}</div>
                  </div>
                  <div className="mono-font text-[11px]">{fmtDate(u.date)}</div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}

function Partners() {
  if (!partners || partners.length === 0) return null;
  const half = [...partners, ...partners, ...partners];
  const loop = [...half, ...half];
  return (
    <section aria-label="Team partners" className="max-w-7xl mx-auto px-3 md:px-6 mt-10">
      <div className="text-center mb-5">
        <div className="mono-font text-[11px] uppercase text-neutral-700 tracking-widest">// Backed by</div>
        <h2 className="display-font text-4xl md:text-5xl mt-1">PARTNERS</h2>
      </div>
      <div className="relative border-[3px] border-black bg-white overflow-hidden">
        <div className="marquee-track py-5 md:py-6 items-center">
          {loop.map((p, i) => {
            const isDuplicate = i >= partners.length;
            return (
              <div
                key={`${p.id}-${i}`}
                aria-hidden={isDuplicate ? "true" : undefined}
                className="px-8 md:px-12 flex items-center whitespace-nowrap shrink-0"
              >
                <img
                  src={p.logo}
                  alt={isDuplicate ? "" : p.name}
                  className={`${p.heightClass || "h-11 md:h-14"} w-auto object-contain select-none`}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Contact({ onApply }) {
  return (
    <section id="contact" className="max-w-7xl mx-auto px-3 md:px-6 mt-4">
      <div className="grid md:grid-cols-[1.2fr_1fr] gap-4">
        <div className="border-[3px] border-black bg-black text-white p-6 md:p-10 relative overflow-hidden">
          <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-[#ff5b1f] rotate-12 border-[3px] border-white opacity-90 pointer-events-none" aria-hidden="true" />
          <div className="relative">
            <div className="mono-font text-[11px] uppercase text-[#ff5b1f]">// Talk to us</div>
            <h2 className="display-font text-5xl md:text-6xl leading-[0.9] mt-1">RACE WITH<br />JPRT.</h2>
            <p className="text-neutral-200 mt-4 max-w-md">Sponsorship, driver applications, and media inquiries: send them our way. We answer fast.</p>
            <div className="flex flex-wrap gap-3 mt-6">
              <a href="mailto:team@jprt.race" className="brut-btn">EMAIL US <ArrowUpRight className="w-4 h-4" aria-hidden="true" /></a>
              <button type="button" onClick={onApply} className="brut-btn-outline !bg-white">
                DRIVER APPLICATION <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
        <div className="border-[3px] border-black bg-[#ff5b1f] p-6 md:p-8">
          <div className="display-font text-2xl mb-4 flex items-center gap-2"><Users className="w-5 h-5" aria-hidden="true" /> HQ / SIM LAB</div>
          <ul className="space-y-2 text-sm text-black">
            <li><span className="mono-font text-[11px] uppercase">Location:</span><br />Jember, East Java, Indonesia</li>
            <li><span className="mono-font text-[11px] uppercase">Hours:</span><br />Mon-Sat, 10:00 - 22:00 WIB</li>
            <li><span className="mono-font text-[11px] uppercase">Email:</span><br />team@jprt.race</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const { settings } = useSiteSettings();
  const { data: remoteUpcoming, loading: upcomingLoading } = useRemoteState("upcoming");
  const [recruitOpen, setRecruitOpen] = useState(false);

  const { futureRaces, nextRace } = useMemo(() => {
    const today = localToday();
    const list = remoteUpcoming
      .filter((u) => String(u.date || "").slice(0, 10) >= today)
      .sort((a, b) => String(a.date).localeCompare(String(b.date)));
    return { futureRaces: list, nextRace: list[0] || null };
  }, [remoteUpcoming]);

  return (
    <div className="pb-6">
      <Hero settings={settings} nextRace={nextRace} />
      <LiveryDivider label="PADDOCK DISPATCH" />
      <section className="max-w-7xl mx-auto px-3 md:px-6 mt-4 grid md:grid-cols-[1.3fr_0.95fr] lg:grid-cols-[1.6fr_0.85fr] gap-4 items-stretch">
        <NewsShowcase />
        <WantedDriverCard onApply={() => setRecruitOpen(true)} />
      </section>
      <section className="max-w-7xl mx-auto px-3 md:px-6 mt-6">
        <GalleryBlock />
      </section>
      <LiveryDivider label="ACTIVE LINE-UP" />
      <RostersStrip />
      <LiveryDivider label="RACE TELEMETRY" />
      <ResultsTable futureRaces={futureRaces} nextRace={nextRace} upcomingLoading={upcomingLoading} />
      <LiveryDivider label="JOIN THE GRID" />
      <Contact onApply={() => setRecruitOpen(true)} />
      <Partners />
      <RecruitmentModal open={recruitOpen} onClose={() => setRecruitOpen(false)} />
    </div>
  );
}
