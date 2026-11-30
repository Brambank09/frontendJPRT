import { useMemo } from "react";
import { Zap, Flag, Trophy, Radio, Users } from "lucide-react";
import { useRemote, useSiteSettings } from "../useRemote";

function localToday() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function fmtShortDate(iso) {
  if (!iso) return "TBA";
  const d = new Date(`${String(iso).slice(0, 10)}T00:00:00`);
  if (Number.isNaN(d.getTime())) return String(iso);
  return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short" }).toUpperCase();
}

export default function Ticker() {
  const { settings } = useSiteSettings();
  const results = useRemote("results");
  const upcoming = useRemote("upcoming");
  const drivers = useRemote("drivers");

  const items = useMemo(() => {
    const today = localToday();

    const latestResult = [...results].sort((a, b) => {
      const dateCmp = String(b.date || "").localeCompare(String(a.date || ""));
      return dateCmp !== 0 ? dateCmp : Number(b.id || 0) - Number(a.id || 0);
    })[0];

    const nextRace = upcoming
      .filter((u) => String(u.date || "").slice(0, 10) >= today)
      .sort((a, b) => String(a.date || "").localeCompare(String(b.date || "")))[0];

    const newestDriver = [...drivers].sort((a, b) => Number(b.id || 0) - Number(a.id || 0))[0];

    return [
      { icon: Radio, text: settings.liveSeason || "LIVE SEASON 2026" },
      {
        icon: Trophy,
        text: latestResult
          ? `LATEST RESULT: ${latestResult.event} (${latestResult.pos || "FINISHED"})`
          : "LATEST RESULT: NO RACES LOGGED YET",
      },
      {
        icon: Flag,
        text: nextRace
          ? `NEXT RACE: ${nextRace.event} (${fmtShortDate(nextRace.date)})`
          : "NEXT RACE: SCHEDULE TBA",
      },
      {
        icon: Users,
        text: newestDriver
          ? `NEWEST DRIVER: ${newestDriver.name}${newestDriver.number ? ` #${newestDriver.number}` : ""}`
          : "NEWEST DRIVER: ROSTER TBA",
      },
      {
        icon: Zap,
        text: `${settings.raceWins} WINS • ${settings.podiums} PODIUMS`,
      },
    ];
  }, [settings, results, upcoming, drivers]);

  const loop = [...items, ...items];

  return (
    <div className="bg-black text-[#ff5b1f] border-b-[3px] border-black overflow-hidden">
      <div className="marquee-track py-2.5">
        {loop.map((it, i) => (
          <div key={i} className="flex items-center gap-3 px-6 mono-font text-[11px] uppercase whitespace-nowrap">
            <it.icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{it.text}</span>
            <span className="text-neutral-400" aria-hidden="true">•</span>
          </div>
        ))}
      </div>
    </div>
  );
}
