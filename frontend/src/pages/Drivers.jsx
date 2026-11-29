import React, { useState } from "react";
import { useRemote } from "../useRemote";
import { Trophy, Award, Flag, Calendar } from "lucide-react";

export default function Drivers() {
  const remoteDrivers = useRemote("drivers");
  const [selectedId, setSelectedId] = useState(null);
  const selected = remoteDrivers.find(d => String(d.id) === String(selectedId)) || remoteDrivers[0] || null;

  return (
    <div className="max-w-7xl mx-auto px-3 md:px-6 pt-8 pb-14">
      <div className="border-[3px] border-black bg-[#ff5b1f] p-6 md:p-10 relative overflow-hidden">
        <div className="absolute inset-0 stripes-bg opacity-30" />
        <div className="relative">
          <div className="mono-font text-[11px] uppercase">// The line-up</div>
          <h1 className="display-font text-6xl md:text-8xl leading-[0.85] mt-1">DRIVER<br /><span className="italic">ROOSTERS</span></h1>
          <p className="max-w-xl mt-3">Meet the racers wearing the JPRT stripes.</p>
        </div>
      </div>

      {remoteDrivers.length === 0 ? (
        <div className="mt-6 border-[3px] border-dashed border-black bg-white p-10 text-center">
          <h2 className="display-font text-2xl">DRIVER LINE-UP COMING SOON</h2>
          <p className="mt-2 text-sm text-neutral-600">Belum ada data driver yang tersedia.</p>
        </div>
      ) : (
        <div className="mt-6 grid md:grid-cols-[1fr_1.2fr] gap-4">
          <div className="space-y-3">
            {remoteDrivers.map(d => (
              <button key={d.id} onClick={() => setSelectedId(d.id)} className={`w-full text-left border-[3px] border-black flex items-center gap-4 p-3 transition-all ${String(selected?.id) === String(d.id) ? "bg-black text-[#ff5b1f] translate-x-1" : "bg-white hover:translate-x-1 hover:shadow-[6px_6px_0_0_#0a0a0a]"}`}>
                <div className="display-font text-4xl w-16 text-center">#{d.number}</div>
                {d.image && <img src={d.image} alt={d.name} className="w-16 h-16 object-cover border-[3px] border-black" />}
                <div className="min-w-0 flex-1"><div className="display-font text-lg truncate">{d.name}</div><div className="mono-font text-[10px] uppercase opacity-80 truncate">{d.role} • "{d.nickname}"</div></div>
              </button>
            ))}
          </div>
          {selected && <div className="border-[3px] border-black bg-white overflow-hidden self-start sticky top-24">
            <div className="relative">
              {selected.image ? <img src={selected.image} alt={selected.name} className="w-full h-80 object-cover border-b-[3px] border-black" /> : <div className="h-48 bg-neutral-100 border-b-[3px] border-black grid place-items-center display-font text-5xl">#{selected.number}</div>}
              <div className="absolute top-3 left-3 bg-[#ff5b1f] border-[3px] border-black display-font text-3xl px-3 py-1">#{selected.number}</div>
              {selected.joined && <div className="absolute bottom-3 right-3 bg-black text-[#ff5b1f] mono-font text-[10px] px-2 py-1 uppercase">Since {selected.joined}</div>}
            </div>
            <div className="p-5 md:p-7">
              <div className="mono-font text-[11px] uppercase text-neutral-600">{selected.role} • {selected.country}</div>
              <h2 className="display-font text-4xl md:text-5xl leading-[0.9] mt-1">{selected.name}</h2>
              {selected.nickname && <div className="italic text-lg mt-1 text-[#ff5b1f] display-font">"{selected.nickname}"</div>}
              <p className="mt-4 text-neutral-800">{selected.bio}</p>
              <div className="grid grid-cols-3 gap-0 mt-6 border-[3px] border-black"><Stat icon={Trophy} label="WINS" value={selected.wins ?? 0} /><Stat icon={Award} label="PODIUMS" value={selected.podiums ?? 0} bg /><Stat icon={Flag} label="POLES" value={selected.poles ?? 0} /></div>
              {selected.joined && <div className="mt-5 flex items-center gap-2 mono-font text-[11px] uppercase"><Calendar className="w-4 h-4 text-[#ff5b1f]" /> Joined {selected.joined}</div>}
            </div>
          </div>}
        </div>
      )}
    </div>
  );
}
function Stat({ icon: Icon, label, value, bg }) { return <div className={`p-4 ${bg ? "bg-[#ff5b1f]" : "bg-white"} border-r last:border-r-0 border-black flex flex-col items-center`}><Icon className="w-5 h-5" /><div className="display-font text-3xl mt-1">{value}</div><div className="mono-font text-[10px] uppercase">{label}</div></div>; }
