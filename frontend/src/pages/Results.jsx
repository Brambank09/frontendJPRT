import { useState } from "react";
import { useRemoteState } from "../useRemote";
import { ArrowRight, Trophy, Calendar, MapPin, Users } from "lucide-react";

const fmtDate = (iso) => {
  if (!iso) return "TBA";
  const d = new Date(`${String(iso).slice(0, 10)}T00:00:00`);
  if (Number.isNaN(d.getTime())) return String(iso);
  return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
};

export default function Results() {
  const { data: rawRows, loading, error } = useRemoteState("results");
  const rows = [...rawRows].sort((a,b) => String(b.date || "").localeCompare(String(a.date || "")) || Number(b.id || 0)-Number(a.id || 0));
  const [openId, setOpenId] = useState(null);

  return (
    <div className="max-w-7xl mx-auto px-3 md:px-6 pt-8 pb-14">
      <div className="border-[3px] border-black bg-black text-white p-6 md:p-10 relative overflow-hidden">
        <div className="absolute -top-8 -left-8 w-40 h-40 bg-[#ff5b1f] rotate-12 border-[3px] border-white pointer-events-none" aria-hidden="true" />
        <div className="absolute -bottom-8 -right-8 w-56 h-56 bg-[#ff5b1f] rotate-12 border-[3px] border-white opacity-90 pointer-events-none" aria-hidden="true" />
        <div className="relative">
          <div className="mono-font text-[11px] uppercase text-[#ff5b1f]">// The scoreboard</div>
          <h1 className="display-font text-6xl md:text-8xl leading-[0.85] mt-1">RESULTS<span className="text-[#ff5b1f]">.</span></h1>
          <p className="max-w-xl mt-3 text-neutral-300">Every checkered flag, every podium, every race we run.</p>
        </div>
      </div>

      {loading ? (
        <div className="mt-6 border-[3px] border-black bg-white p-10 text-center mono-font text-sm uppercase">
          LOADING RESULTS...
        </div>
      ) : error ? (
        <div role="alert" className="mt-6 border-[3px] border-red-700 bg-red-100 text-red-900 p-6">
          Could not load results: {error}
        </div>
      ) : rows.length === 0 ? (
        <div className="mt-6 border-[3px] border-dashed border-black bg-white p-10 text-center display-font text-xl">
          NO RESULTS PUBLISHED YET.
        </div>
      ) : (
        <div className="mt-4 border-[3px] border-black bg-white overflow-hidden">
          <div className="grid grid-cols-[90px_1fr_100px] md:grid-cols-[120px_1fr_1fr_140px_100px] bg-black text-[#ff5b1f]">
            <div className="display-font text-xs uppercase p-3">DATE</div>
            <div className="display-font text-xs uppercase p-3">Event</div>
            <div className="display-font text-xs uppercase p-3 hidden md:block">Drivers</div>
            <div className="display-font text-xs uppercase p-3 hidden md:block">Car</div>
            <div className="display-font text-xs uppercase p-3 text-right">POS</div>
          </div>
          {rows.map((r) => (
            <div key={r.id} className="border-t-[3px] border-black">
              <button
                type="button"
                aria-expanded={openId === r.id}
                onClick={() => setOpenId(openId === r.id ? null : r.id)}
                className="w-full min-h-[44px] grid grid-cols-[90px_1fr_100px] md:grid-cols-[120px_1fr_1fr_140px_100px] items-center text-left result-row cursor-pointer"
              >
                <div className="mono-font text-[11px] p-3">{fmtDate(r.date)}</div>
                <div className="p-3 min-w-0">
                  <div className="display-font truncate">{r.event}</div>
                  <div className="mono-font text-[10px] uppercase opacity-80 truncate">{r.track}</div>
                </div>
                <div className="p-3 text-xs hidden md:block">{(r.drivers || []).join(" • ")}</div>
                <div className="p-3 mono-font text-[11px] hidden md:block">{r.car}</div>
                <div className="p-3 flex items-center justify-end gap-2 display-font text-xl">
                  <span>{r.pos}</span>
                  <ArrowRight className="w-4 h-4 row-arrow" aria-hidden="true" />
                </div>
              </button>
              {openId === r.id && (
                <div className="p-4 grid md:grid-cols-4 gap-3 bg-[#fff4ec] border-t border-black/10">
                  <Detail icon={Calendar} label="Date" value={fmtDate(r.date)} />
                  <Detail icon={MapPin} label="Track" value={r.track} />
                  <Detail icon={Users} label="Drivers" value={(r.drivers || []).join(", ")} />
                  <Detail icon={Trophy} label="Finish" value={`${r.pos} • ${r.laps ?? 0} laps`} />
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function Detail({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-2 p-3 bg-white border-[3px] border-black">
      <Icon className="w-4 h-4 mt-0.5 text-black shrink-0" aria-hidden="true" />
      <div>
        <div className="mono-font text-[10px] uppercase text-neutral-700">{label}</div>
        <div className="display-font text-sm">{value || "N/A"}</div>
      </div>
    </div>
  );
}
