import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Search } from "lucide-react";
import { news } from "../mock";

const fmtDate = (iso) => new Date(iso).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });

export default function News() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("ALL");
  const categories = useMemo(() => ["ALL", ...new Set(news.map((n) => n.category.toUpperCase()))], []);
  const filtered = useMemo(() => {
    return news.filter((n) => {
      const matchesQuery = n.title.toLowerCase().includes(query.toLowerCase()) || n.excerpt.toLowerCase().includes(query.toLowerCase());
      const matchesCat = category === "ALL" || n.category.toUpperCase() === category;
      return matchesQuery && matchesCat;
    });
  }, [query, category]);

  return (
    <div className="max-w-7xl mx-auto px-3 md:px-6 pt-8 pb-12">
      <div className="border-[3px] border-black bg-[#ff5b1f] p-6 md:p-10">
        <div className="mono-font text-[11px] uppercase">// The latest</div>
        <h1 className="display-font text-6xl md:text-8xl leading-[0.85] mt-1">NEWS<span className="text-black">.</span></h1>
        <p className="max-w-xl mt-3">Race reports, signings, partnerships, and behind-the-scenes stories from the JPRT paddock.</p>
      </div>
      <div className="mt-4 grid md:grid-cols-[1fr_auto] gap-3 items-stretch">
        <div className="flex items-center gap-2 border-[3px] border-black bg-white px-3">
          <Search className="w-4 h-4" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="SEARCH NEWS..." className="w-full py-3 bg-transparent outline-none display-font uppercase tracking-wide placeholder:text-neutral-400 text-sm" />
        </div>
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button key={c} onClick={() => setCategory(c)} className={`px-3 py-2 border-[3px] border-black display-font text-xs uppercase transition-all ${category === c ? "bg-black text-[#ff5b1f]" : "bg-white hover:bg-[#ff5b1f]"}`}>{c}</button>
          ))}
        </div>
      </div>
      <div className="mt-6 grid md:grid-cols-2 gap-4">
        {filtered.map((n, i) => (
          <Link to={`/news/${n.id}`} key={n.id} className={`border-[3px] border-black bg-white card-lift overflow-hidden ${i === 0 ? "md:col-span-2" : ""}`}>
            <div className={`grid ${i === 0 ? "md:grid-cols-[1.4fr_1fr]" : "grid-cols-1"}`}>
              <div className="relative border-b-[3px] md:border-b-0 md:border-r-[3px] border-black">
                <img src={n.image} alt={n.title} className={`w-full ${i === 0 ? "h-80" : "h-56"} object-cover`} />
                <div className="absolute top-3 left-3 bg-black text-[#ff5b1f] mono-font text-[10px] px-2 py-1 uppercase">{n.category}</div>
              </div>
              <div className="p-5">
                <div className="mono-font text-[11px] uppercase text-neutral-600">{fmtDate(n.date)} • {n.author}</div>
                <h3 className="display-font text-2xl md:text-3xl leading-tight mt-2">{n.title}</h3>
                <p className="mt-3 text-sm text-neutral-700 line-clamp-3">{n.excerpt}</p>
                <div className="inline-flex items-center gap-1 mt-4 display-font text-sm border-b-2 border-black">READ ARTICLE <ArrowRight className="w-4 h-4" /></div>
              </div>
            </div>
          </Link>
        ))}
        {filtered.length === 0 && (
          <div className="border-[3px] border-dashed border-black p-10 text-center display-font text-lg">No articles match your search.</div>
        )}
      </div>
    </div>
  );
}