import { useEffect, useMemo, useState } from "react";
import { useRemoteState } from "../useRemote";
import { X, Maximize2, Search, ChevronDown } from "lucide-react";
import headerGalleryBg from "../assets/header-gallery.jpg";

export default function Gallery() {
  const { data: remoteGallery, loading, error } = useRemoteState("gallery");
  const [active, setActive] = useState(null);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [sortMode, setSortMode] = useState("newest");
  const [orderOpen, setOrderOpen] = useState(false);
  const categories = useMemo(() => [...new Set(remoteGallery.map(x => x.event).filter(Boolean))].sort(), [remoteGallery]);
  const visible = useMemo(() => remoteGallery.filter(x => (!category || x.event === category) && `${x.caption || ""} ${x.event || ""}`.toLowerCase().includes(query.toLowerCase())).sort((a,b) => {
    if(sortMode === "az") return String(a.caption || a.event || "").localeCompare(String(b.caption || b.event || ""));
    if(sortMode === "za") return String(b.caption || b.event || "").localeCompare(String(a.caption || a.event || ""));
    const dateA = String(a.createdAt || a.date || ""); const dateB = String(b.createdAt || b.date || "");
    return sortMode === "oldest" ? dateA.localeCompare(dateB) || Number(a.id||0)-Number(b.id||0) : dateB.localeCompare(dateA) || Number(b.id||0)-Number(a.id||0);
  }), [remoteGallery, query, category, sortMode]);

  useEffect(() => {
    if (!active) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") setActive(null);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active]);

  return (
    <div className="max-w-7xl mx-auto px-3 md:px-6 pt-8 pb-14">
      <div className="relative border-[3px] border-black bg-black overflow-hidden min-h-[220px] md:min-h-[280px] flex items-end p-6 md:p-10 shadow-[8px_8px_0_0_#0a0a0a]">
        <img
          src={headerGalleryBg}
          alt=""
          aria-hidden="true"
          width={1024}
          height={512}
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/55 to-black/25 pointer-events-none" aria-hidden="true" />
        <div className="relative z-10 text-white">
          <div className="mono-font text-[11px] uppercase text-[#ff5b1f] tracking-widest">// Visual archive</div>
          <h1 className="display-font text-6xl md:text-8xl leading-[0.85] mt-1 text-white">GALLERY<span className="text-[#ff5b1f]">.</span></h1>
          <p className="max-w-xl mt-3 text-neutral-100">Snapshots from circuits, paddock moments, and race day battles.</p>
        </div>
      </div>


      <div className="mt-4 grid md:grid-cols-[1fr_auto_auto] gap-3">
        <label className="flex items-center gap-2 border-[3px] border-black bg-white px-3"><Search className="w-4 h-4"/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="SEARCH GALLERY..." className="w-full min-h-[44px] py-2 bg-transparent focus:outline-none display-font text-sm"/></label>
        <div className="relative"><button type="button" onClick={()=>setCategoryOpen(v=>!v)} className="min-h-[44px] w-full px-4 py-3 border-[3px] border-black bg-white display-font text-xs uppercase hover:bg-[#ff5b1f]">{category || "CATEGORY"}<ChevronDown className="inline w-4 h-4 ml-2"/></button>{categoryOpen && <div className="absolute z-30 top-full right-0 mt-1 min-w-full border-[3px] border-black bg-white">{["",...categories].map(c=><button key={c||"all"} type="button" onClick={()=>{setCategory(c);setCategoryOpen(false)}} className="block w-full min-h-[44px] px-4 py-2 text-left display-font text-xs uppercase hover:bg-[#ff5b1f]">{c||"ALL CATEGORIES"}</button>)}</div>}</div>
        <div className="relative"><button type="button" onClick={()=>setOrderOpen(v=>!v)} className="min-h-[44px] w-full px-4 py-3 border-[3px] border-black bg-white display-font text-xs uppercase hover:bg-[#ff5b1f]">ORDER: {({newest:"NEWEST",oldest:"OLDEST",az:"A–Z",za:"Z–A"})[sortMode]}</button>{orderOpen && <div className="absolute z-30 top-full right-0 mt-1 min-w-full border-[3px] border-black bg-white">{[["newest","Newest"],["oldest","Oldest"],["az","A–Z"],["za","Z–A"]].map(([v,l])=><button key={v} type="button" onClick={()=>{setSortMode(v);setOrderOpen(false)}} className="block w-full min-h-[44px] px-4 py-2 text-left display-font text-xs uppercase hover:bg-[#ff5b1f]">{l}</button>)}</div>}</div>
      </div>

      {loading ? (
        <div className="mt-6 border-[3px] border-black bg-white p-10 text-center mono-font text-sm uppercase">
          LOADING GALLERY...
        </div>
      ) : error ? (
        <div role="alert" className="mt-6 border-[3px] border-red-700 bg-red-100 text-red-900 p-6">
          Could not load gallery: {error}
        </div>
      ) : visible.length === 0 ? (
        <div className="mt-6 border-[3px] border-dashed border-black bg-white p-10 text-center display-font text-xl">
          GALLERY CONTENT COMING SOON.
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {visible.map((item) => (
            <button
              type="button"
              key={item.id}
              onClick={() => setActive(item)}
              className="text-left border-[3px] border-black bg-white card-lift overflow-hidden group"
            >
              <div className="relative">
                {!item.src ? (
                  <div className="w-full h-64 bg-neutral-100 grid place-items-center display-font text-sm">NO MEDIA</div>
                ) : item.mediaKind === "VIDEO" ? (
                  <video src={item.src} muted playsInline width={480} height={256} className="w-full h-64 object-cover" />
                ) : (
                  <img src={item.src} alt={item.caption || item.event || "JPRT gallery item"} width={480} height={256} className="w-full h-64 object-cover" />
                )}
                <span className="absolute top-3 left-3 bg-black text-[#ff5b1f] mono-font text-[10px] px-2 py-1 uppercase">{item.event}</span>
                <span className="absolute bottom-3 right-3 bg-[#ff5b1f] border-2 border-black p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-4 h-4" aria-hidden="true" />
                </span>
              </div>
              <div className="p-4 border-t-[3px] border-black bg-white">
                <p className="display-font text-sm">{item.caption}</p>
              </div>
            </button>
          ))}
        </div>
      )}

      {active && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.caption || "Gallery preview"}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setActive(null);
          }}
          className="fixed inset-0 z-[100] bg-black/90 p-3 md:p-8 flex items-center justify-center"
        >
          <div className="relative w-full max-w-6xl max-h-[92vh] border-[3px] border-white bg-black shadow-[10px_10px_0_0_#ff5b1f]">
            <button
              type="button"
              onClick={() => setActive(null)}
              aria-label="Close preview"
              className="absolute z-10 top-2 right-2 min-h-[44px] min-w-[44px] p-2 bg-[#ff5b1f] border-[3px] border-black inline-flex items-center justify-center"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
            <div className="max-h-[78vh] flex items-center justify-center bg-black">
              {!active.src ? (
                <div className="p-12 text-white display-font">MEDIA UNAVAILABLE</div>
              ) : active.mediaKind === "VIDEO" ? (
                <video src={active.src} controls autoPlay playsInline className="max-w-full max-h-[78vh] object-contain" />
              ) : (
                <img src={active.src} alt={active.caption || active.event || "JPRT gallery item"} className="max-w-full max-h-[78vh] object-contain" />
              )}
            </div>
            <div className="border-t-[3px] border-white p-4 text-white">
              <div className="mono-font text-[10px] uppercase text-[#ff5b1f]">{active.event}</div>
              <p className="display-font text-lg mt-1">{active.caption}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
