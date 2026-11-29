import React from "react";
import { useRemote } from "../useRemote";
import { MapPin, Users, CalendarDays } from "lucide-react";
const localToday = () => { const d=new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`; };
const fmtDate = iso => iso ? new Date(`${String(iso).slice(0,10)}T00:00:00`).toLocaleDateString("en-GB",{day:"2-digit",month:"short",year:"numeric"}) : "—";
export default function Upcoming(){
 const upcoming=useRemote("upcoming");
 const visible=upcoming.filter(u=>String(u.date||"").slice(0,10)>=localToday()).sort((a,b)=>String(a.date).localeCompare(String(b.date)));
 return <div className="max-w-7xl mx-auto px-3 md:px-6 pt-8 pb-14">
  <div className="border-[3px] border-black bg-[#ff5b1f] p-6 md:p-10 relative overflow-hidden"><div className="absolute inset-0 stripes-bg opacity-30"/><div className="relative"><div className="mono-font text-[11px] uppercase">// The race calendar</div><h1 className="display-font text-6xl md:text-8xl leading-[0.85] mt-1">UPCOMING<span className="text-white">.</span></h1><p className="max-w-xl mt-3">The next events on the JPRT calendar. Past events are automatically hidden from this page.</p></div></div>
  {visible.length===0?<div className="mt-6 border-[3px] border-dashed border-black bg-white p-10 text-center"><h2 className="display-font text-2xl">NO UPCOMING EVENTS</h2><p className="mt-2 text-sm text-neutral-600">Belum ada jadwal balapan mendatang yang dipublikasikan.</p></div>:<div className="mt-6 grid md:grid-cols-2 gap-4">{visible.map((u,i)=><article key={u.id} className={`border-[3px] border-black p-6 relative overflow-hidden card-lift ${i%2===0?"bg-[#ff5b1f]":"bg-white"}`}><div className="absolute top-3 right-3 bg-black text-[#ff5b1f] mono-font text-[10px] px-2 py-1 uppercase">{u.series}</div><div className="mono-font text-[11px] uppercase flex items-center gap-2"><CalendarDays className="w-4 h-4"/>{fmtDate(u.date)}</div><h2 className="display-font text-3xl md:text-4xl leading-tight mt-2">{u.event}</h2><div className="flex items-center gap-2 mt-3 text-sm"><MapPin className="w-4 h-4"/>{u.track}</div><div className="flex items-center gap-2 mt-1 text-sm"><Users className="w-4 h-4"/>{(u.drivers||[]).join(", ")||"Drivers TBA"}</div></article>)}</div>}
 </div>;
}
