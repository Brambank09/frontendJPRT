import React, { useState } from "react";
import { ArrowRight, Trophy, Calendar, MapPin, Users } from "lucide-react";
import { results, upcoming } from "../mock";

const fmtDate = (iso) => new Date(iso).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });

export default function Results() {
  const [tab, setTab] = useState("RESULTS");
  const [openId, setOpenId] = useState(null);

  return (
    <div className="max-w-7xl mx-auto px-3 md:px-6 pt-8 pb-14">
      <div className="border-[3px] border-black bg-black text-white p-6 md:p-10 relative overflow-hidden">
        <div className="absolute -top-8 -left-8 w-40 h-40 bg-[#ff5b1f] rotate-12 border-[3px] border-white" />
        <div className="absolute -bottom-8 -right-8 w-56 h-56 bg-[#ff5b1f] rotate-12 border-[3px] border-white opacity-90" />
        <div className="relative">
          <div className="mono-font text-[11px] uppercase text-[#ff5b1f]">// The scoreboard</div>
          <h1 className="display-font text-6xl md:text-8xl leading-[0.85] mt-1">RESULTS<span className="text-[#ff5b1f]">.</span></h1>
          <p className="max-w-xl mt-3 text-neutral-300">Every checkered flag, every podium, every race we run. Plus what's next on the calendar.</p>
        </div>
      </div>
      <div className="mt-4 flex gap-0">
        {["RESULTS", "UPCOMING"].map((t) => (
          <button key={t} onClick={() => setTab(t)} className={`px-6 py-3 display-font border-[3px] border-black ${tab === t ? "bg-[#ff5b1f] -translate-y-1 shadow-[6px_6px_0_0_#0a0a0a]" : "bg-white"} ${t === "UPCOMING" ? "border-l-0" : ""}`}>{t}</button>
        ))}
      </div>
      {tab === "RESULTS" && (
        <div className="mt-4 border-[3px] border-black bg-white overflow-hidden">
          <div className="grid grid-cols-[90px_1fr_100px] md:grid-cols-[120px_1fr_1fr_140px_100px] bg-black text-[#ff5b1f]">
            <div className="display-font text-xs uppercase p-3">TGL</div>
            <div className="display-font text-xs uppercase p-3">Event</div>
            <div className="display-font text-xs uppercase p-3 hidden md:block">Drivers</div>
            <div className="display-font text-xs uppercase p-3 hidden md:block">Car</div>
            <div className="display-font text-xs uppercase p-3 text-right">POS</div>
          </div>
          {results.map((r) => (
            <div key={r.id} className="border-t-[3px] border-black">
              <button
                onClick={() => setOpenId(openId === r.id ? null : r.id)}
                className="w-full grid grid-cols-[90px_1fr_100px] md:grid-cols-[120px_1fr_1fr_140px_100px] items-center text-left result-row cursor-pointer"
              >
                <div className="mono-font text-[11px] p-3">{fmtDate(r.date)}</div>
                <div className="p-3">
                  <div className="display-font">{r.event}</div>
                  <div className="mono-font text-[10px] uppercase opacity-70">{r.track}</div>
                </div>
                <div className="p-3 text-xs hidden md:block">{r.drivers.join(" • ")}</div>
                <div className="p-3 mono-font text-[11px] hidden md:block">{r.car}</div>
                <div className="p-3 flex items-center justify-end gap-2 display-font text-xl">
                  <span>{r.pos}</span>
                  <ArrowRight className="w-4 h-4 row-arrow" />
                </div>
              </button>
              {openId === r.id && (
                <div className="px-4 pb-4 grid md:grid-cols-4 gap-3 bg-[#fff4ec] border-t border-black/10">
                  <Detail icon={Calendar} label="Date" value={fmtDate(r.date)} />
                  <Detail icon={MapPin} label="Track" value={r.track} />
                  <Detail icon={Users} label="Drivers" value={r.drivers.join(", ")} />
                  <Detail icon={Trophy} label="Finish" value={`${r.pos} • ${r.laps} laps`} />
                </div>
              )}
            </div>
          ))}
        </div>
      )}
      {tab === "UPCOMING" && (
        <div className="mt-4 grid md:grid-cols-2 gap-4">
          {upcoming.map((u, i) => (
            <div key={u.id} className={`border-[3px] border-black p-6 relative overflow-hidden card-lift ${i % 2 === 0 ? "bg-[#ff5b1f]" : "bg-white"}`}>
              <div className="absolute top-3 right-3 bg-black text-[#ff5b1f] mono-font text-[10px] px-2 py-1 uppercase">{u.series}</div>
              <div className="mono-font text-[11px] uppercase">{fmtDate(u.date)}</div>
              <div className="display-font text-3xl md:text-4xl leading-tight mt-1">{u.event}</div>
              <div className="flex items-center gap-2 mt-2 text-sm"><MapPin className="w-4 h-4" /> {u.track}</div>
              <div className="flex items-center gap-2 mt-1 text-sm"><Users className="w-4 h-4" /> {u.drivers.join(", ")}</div>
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
      <Icon className="w-4 h-4 mt-0.5 text-[#ff5b1f]" />
      <div>
        <div className="mono-font text-[10px] uppercase text-neutral-600">{label}</div>
        <div className="display-font text-sm">{value}</div>
      </div>
    </div>
  );
}