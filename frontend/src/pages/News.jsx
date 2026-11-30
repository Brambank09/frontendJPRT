import { useState, useMemo } from "react";
import { useRemoteState } from "../useRemote";
import { Link } from "react-router-dom";
import { ArrowRight, Search, SlidersHorizontal, ChevronDown } from "lucide-react";
import headerNewsBg from "../assets/header-news.jpg";
import jprtLogo from "../assets/jprt-logo.png";

const fmtDate = (iso) => {
  if (!iso) return "TBA";
  const d = new Date(`${String(iso).slice(0, 10)}T00:00:00`);
  if (Number.isNaN(d.getTime())) return String(iso);
  return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
};

export default function News() {
  const { data: remoteNews, loading, error } = useRemoteState("news");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [sortOpen, setSortOpen] = useState(false);

  const categories = useMemo(
    () => [...new Set(remoteNews.map((n) => n.category).filter(Boolean))],
    [remoteNews]
  );

  const filtered = useMemo(() => {
    return remoteNews.filter((n) => {
      const title = (n.title || "").toLowerCase();
      const excerpt = (n.excerpt || "").toLowerCase();
      const matchesQuery = title.includes(query.toLowerCase()) || excerpt.includes(query.toLowerCase());
      const matchesCat = !category || (n.category || "").toUpperCase() === category.toUpperCase();
      return matchesQuery && matchesCat;
    });
  }, [query, category, remoteNews]);

  return (
    <div className="max-w-7xl mx-auto px-3 md:px-6 pt-8 pb-12">
      <div className="relative border-[3px] border-black bg-black overflow-hidden min-h-[220px] md:min-h-[280px] flex items-end p-6 md:p-10 shadow-[8px_8px_0_0_#0a0a0a]">
        <img
          src={headerNewsBg}
          alt=""
          aria-hidden="true"
          width={1024}
          height={576}
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/55 to-black/25 pointer-events-none" aria-hidden="true" />
        <div className="relative z-10 text-white">
          <div className="mono-font text-[11px] uppercase text-[#ff5b1f] tracking-widest">// The latest</div>
          <h1 className="display-font text-6xl md:text-8xl leading-[0.85] mt-1 text-white">NEWS<span className="text-[#ff5b1f]">.</span></h1>
          <p className="max-w-xl mt-3 text-neutral-100">Race reports, signings, partnerships, and behind-the-scenes stories from the JPRT paddock.</p>
        </div>
      </div>
      <div className="mt-4 grid md:grid-cols-[1fr_auto] gap-3 items-stretch">
        <label className="flex items-center gap-2 border-[3px] border-black bg-white px-3 focus-within:bg-[#fff4ec]">
          <Search className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span className="sr-only">Search news articles</span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="SEARCH NEWS..."
            className="w-full min-h-[44px] py-3 bg-transparent focus:outline-none display-font uppercase tracking-wide placeholder:text-neutral-500 text-sm"
          />
        </label>
        <div className="relative">
          <button
            type="button"
            aria-expanded={sortOpen}
            onClick={() => setSortOpen((v) => !v)}
            className="h-full min-h-[44px] w-full md:min-w-52 px-4 py-3 border-[3px] border-black bg-white display-font text-xs uppercase flex items-center justify-between gap-3 hover:bg-[#ff5b1f]"
          >
            <span className="flex items-center gap-2"><SlidersHorizontal className="w-4 h-4" aria-hidden="true" />{category || "SORT BY CATEGORY"}</span>
            <ChevronDown className="w-4 h-4" aria-hidden="true" />
          </button>
          {sortOpen && (
            <div className="absolute z-30 top-full right-0 mt-1 w-full min-w-52 border-[3px] border-black bg-white shadow-[6px_6px_0_0_#0a0a0a]">
              {categories.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => {
                    setCategory(category === c ? "" : c);
                    setSortOpen(false);
                  }}
                  className={`block w-full min-h-[44px] text-left px-4 py-3 border-b border-black/10 display-font text-xs uppercase hover:bg-[#ff5b1f] ${
                    category === c ? "bg-[#fff0e8]" : ""
                  }`}
                >
                  {c}
                </button>
              ))}
              {categories.length === 0 && <div className="px-4 py-3 text-xs text-neutral-600">No categories available.</div>}
            </div>
          )}
        </div>
      </div>

      {loading ? (
        <div className="mt-6 border-[3px] border-black bg-white p-10 text-center mono-font text-sm uppercase">
          LOADING NEWS...
        </div>
      ) : error ? (
        <div role="alert" className="mt-6 border-[3px] border-red-700 bg-red-100 text-red-900 p-6">
          Could not load news: {error}
        </div>
      ) : (
        <div className="mt-6 grid md:grid-cols-2 gap-4">
          {filtered.map((n, i) => (
            <Link to={`/news/${n.id}`} key={n.id} className={`border-[3px] border-black bg-white card-lift overflow-hidden ${i === 0 ? "md:col-span-2" : ""}`}>
              <div className={`grid ${i === 0 ? "md:grid-cols-[1.4fr_1fr]" : "grid-cols-1"}`}>
                <div className="relative border-b-[3px] md:border-b-0 md:border-r-[3px] border-black">
                  {n.image ? (
                    <img src={n.image} alt={n.title} width={640} height={320} className={`w-full ${i === 0 ? "h-80" : "h-56"} object-cover`} />
                  ) : (
                    <div className={`w-full ${i === 0 ? "h-80" : "h-56"} bg-neutral-100 grid place-items-center p-6`}>
                      <img src={jprtLogo} alt="" width={160} height={78} className="h-12 w-auto object-contain opacity-60" />
                    </div>
                  )}
                  <div className="absolute top-3 left-3 bg-black text-[#ff5b1f] mono-font text-[10px] px-2 py-1 uppercase">{n.category}</div>
                </div>
                <div className="p-5">
                  <div className="mono-font text-[11px] uppercase text-neutral-700">{fmtDate(n.date)} • {n.author}</div>
                  <h2 className="display-font text-2xl md:text-3xl leading-tight mt-2">{n.title}</h2>
                  <p className="mt-3 text-sm text-neutral-700 line-clamp-3">{n.excerpt}</p>
                  <div className="inline-flex items-center gap-1 mt-4 display-font text-sm border-b-2 border-black">READ ARTICLE <ArrowRight className="w-4 h-4" aria-hidden="true" /></div>
                </div>
              </div>
            </Link>
          ))}
          {filtered.length === 0 && (
            <div className="md:col-span-2 border-[3px] border-dashed border-black bg-white p-10 text-center display-font text-lg">
              {remoteNews.length === 0 ? "NO NEWS PUBLISHED YET." : "NO ARTICLES MATCH YOUR SEARCH."}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
