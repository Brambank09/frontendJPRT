import React from "react";
import { Zap, Flag, Trophy, Radio } from "lucide-react";

const items = [
  { icon: Radio, text: "LIVE • SEASON 2025 ROUND 6" },
  { icon: Trophy, text: "BATHURST 12H • P1 OVERALL" },
  { icon: Zap, text: "SPA 24H • DOUBLE PODIUM" },
  { icon: Flag, text: "NEXT RACE • LE MANS VIRTUAL 24H" },
  { icon: Trophy, text: "NEW SIGNING • FARREL NUGRAHA #88" },
];

export default function Ticker() {
  const loop = [...items, ...items, ...items];
  return (
    <div className="bg-black text-[#ff5b1f] border-b-[3px] border-black overflow-hidden">
      <div className="marquee-track py-2">
        {loop.map((it, i) => (
          <div key={i} className="flex items-center gap-3 px-6 mono-font text-[11px] uppercase whitespace-nowrap">
            <it.icon className="w-3.5 h-3.5" />
            <span>{it.text}</span>
            <span className="text-white/40">•</span>
          </div>
        ))}
      </div>
    </div>
  );
}