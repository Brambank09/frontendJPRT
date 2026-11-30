import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useRemoteState } from "../useRemote";
import { sortDriversByNumber } from "../api";
import { Trophy, Award, Flag, Calendar } from "lucide-react";
import rosterTrackBg from "../assets/roster-track-bg.jpg";

export default function Drivers() {
  const { data: remoteDrivers, loading, error } = useRemoteState("drivers");
  const [searchParams] = useSearchParams();
  const [selectedId, setSelectedId] = useState(null);
  const sortedDrivers = useMemo(() => sortDriversByNumber(remoteDrivers), [remoteDrivers]);
  const activeId = selectedId ?? searchParams.get("driver");
  const selectedIndex = sortedDrivers.findIndex((d) => String(d.id) === String(activeId));
  const resolvedIndex = selectedIndex >= 0 ? selectedIndex : 0;
  const selected = sortedDrivers[resolvedIndex] || null;
  const seqLabel = String(resolvedIndex + 1).padStart(2, "0");
  const shortSideName = selected ? (selected.name || "").trim().split(/\s+/)[0].slice(0, 9).toUpperCase() : "";
  const numStr = String(selected?.number || "");
  const rightNumSize = numStr.length > 4 ? 92 : 132;
  const leftNameSize = shortSideName.length <= 4 ? 108 : shortSideName.length <= 6 ? 94 : 82;

  return (
    <div className="max-w-7xl mx-auto px-3 md:px-6 pt-8 pb-14">
      <div className="border-[3px] border-black bg-[#ff5b1f] p-6 md:p-10 relative overflow-hidden">
        <div className="absolute inset-0 stripes-bg opacity-30 pointer-events-none" aria-hidden="true" />
        <div className="relative">
          <div className="mono-font text-[11px] uppercase">// The line-up</div>
          <h1 className="display-font text-6xl md:text-8xl leading-[0.85] mt-1">DRIVER<br /><span className="italic">ROSTERS</span></h1>
          <p className="max-w-xl mt-3">Meet the racers wearing the JPRT stripes.</p>
        </div>
      </div>

      {loading ? (
        <div className="mt-6 border-[3px] border-black bg-white p-10 text-center mono-font text-sm uppercase">
          LOADING DRIVER ROSTERS...
        </div>
      ) : error ? (
        <div role="alert" className="mt-6 border-[3px] border-red-700 bg-red-100 text-red-900 p-6">
          Could not load drivers: {error}
        </div>
      ) : remoteDrivers.length === 0 ? (
        <div className="mt-6 border-[3px] border-dashed border-black bg-white p-10 text-center">
          <h2 className="display-font text-2xl">DRIVER LINE-UP COMING SOON</h2>
          <p className="mt-2 text-sm text-neutral-700">No driver profiles have been published yet.</p>
        </div>
      ) : (
        <div className="mt-6 grid md:grid-cols-[1fr_1.2fr] gap-4">
          <div className="space-y-3">
            {sortedDrivers.map((d) => (
              <button
                type="button"
                key={d.id}
                onClick={() => setSelectedId(d.id)}
                className={`w-full min-h-[44px] text-left border-[3px] border-black grid grid-cols-[6.25rem_4rem_minmax(0,1fr)] sm:grid-cols-[6.75rem_4rem_minmax(0,1fr)] items-center gap-4 p-3 transition-colors ${
                  String(selected?.id) === String(d.id)
                    ? "bg-black text-[#ff5b1f] shadow-[6px_6px_0_0_#ff5b1f]"
                    : "bg-white hover:bg-[#fff4ec] hover:shadow-[6px_6px_0_0_#0a0a0a]"
                }`}
              >
                <div className="display-font text-2xl sm:text-3xl text-center tabular-nums truncate leading-none">
                  #{d.number}
                </div>
                {d.image ? (
                  <img
                    src={d.image}
                    alt={d.name}
                    width={64}
                    height={64}
                    className="w-16 h-16 object-cover border-[3px] border-black"
                  />
                ) : (
                  <div className="w-16 h-16 border-[3px] border-black bg-neutral-200 text-black grid place-items-center display-font text-xs">
                    #{d.number}
                  </div>
                )}
                <div className="min-w-0">
                  <div className="display-font text-lg truncate">{d.name}</div>
                  <div className="mono-font text-[10px] uppercase opacity-90 truncate">{d.role} • "{d.nickname}"</div>
                </div>
              </button>
            ))}
          </div>
          {selected && (
            <div className="border-[3px] border-black bg-white overflow-hidden self-start sticky top-24 shadow-[8px_8px_0_0_#0a0a0a]">
              {/* WEAREJPRT Polaroid / Pantone Car Cutout Poster */}
              <div className="roster-poster-stage relative w-full aspect-[1024/995] bg-black overflow-hidden select-none">
                {/* Layer 0: Blurred Unsplash circuit backdrop + motorsport dark vignette */}
                <img
                  src={rosterTrackBg}
                  alt=""
                  aria-hidden="true"
                  width={682}
                  height={1024}
                  className="absolute inset-0 w-full h-full object-cover object-center scale-[1.03] blur-[6px] brightness-[0.68]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.18) 24%, rgba(0,0,0,0.16) 74%, rgba(0,0,0,0.86) 100%), radial-gradient(circle at 50% 45%, transparent 40%, rgba(0,0,0,0.55) 100%)",
                  }}
                />

                {/* Layer 1: White Polaroid / Pantone frame (65.4% width, matching original poster proportions) */}
                <div className="absolute left-[17.3%] right-[17.3%] top-[7.3%] bottom-[4.5%] z-10 bg-white p-[2.05%] pb-[2.4%] shadow-[0_24px_55px_rgba(0,0,0,0.88)] flex flex-col">
                  {/* Crisp unblurred Unsplash photo aligned seamlessly inside Polaroid window */}
                  <div className="relative w-full aspect-[628/610] overflow-hidden bg-[#1a1f24] shrink-0">
                    <img
                      src={rosterTrackBg}
                      alt=""
                      aria-hidden="true"
                      width={682}
                      height={1024}
                      className="absolute max-w-none object-cover object-center brightness-[0.9] contrast-[1.05]"
                      style={{
                        width: "163%",
                        height: "163%",
                        left: "-31.5%",
                        top: "-15.3%",
                      }}
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background:
                          "linear-gradient(180deg, rgba(0,0,0,0.22) 0%, transparent 30%, rgba(0,0,0,0.18) 100%)",
                      }}
                    />
                  </div>

                  {/* White Pantone footer caption block */}
                  <div className="flex-1 flex flex-col justify-between pt-[3.4%] px-[1.4%] text-[#0a0a0a]">
                    <div className="flex items-start gap-[0.6cqw] leading-none">
                      <span
                        className="poster-font-brand uppercase text-[#0a0a0a] leading-none inline-block origin-left"
                        style={{
                          fontSize: "5.7cqw",
                          letterSpacing: "0.055em",
                          transform: "scaleY(0.84)",
                        }}
                      >
                        WEAREJPRT
                      </span>
                      <span
                        className="poster-font-sans font-semibold text-[#0a0a0a] leading-none"
                        style={{ fontSize: "2.9cqw", marginTop: "-0.1cqw" }}
                      >
                        ®
                      </span>
                    </div>
                    <div className="flex items-end justify-between gap-[1.5cqw]">
                      <div className="min-w-0">
                        <div
                          className="poster-font-sans font-semibold text-[#0a0a0a] truncate"
                          style={{ fontSize: "3.35cqw", letterSpacing: "0.03em", lineHeight: 1.18 }}
                        >
                          {selected.nickname ? `${seqLabel} - ${selected.nickname}` : seqLabel}
                        </div>
                        <h2
                          className="poster-font-sans font-extrabold text-[#0a0a0a] truncate"
                          style={{ fontSize: "3.95cqw", letterSpacing: "0.025em", lineHeight: 1.15, marginTop: "0.25cqw" }}
                        >
                          {selected.name}
                        </h2>
                      </div>
                      <div
                        className="poster-font-num font-bold text-[#0a0a0a] tabular-nums shrink-0"
                        style={{ fontSize: "8.4cqw", lineHeight: 0.82, letterSpacing: "-0.01em" }}
                      >
                        {selected.number}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Layer 2: Large vertical hollow-outlined corner number & name via SVG outer-stroke masks */}
                <svg
                  viewBox="0 0 1024 995"
                  className="absolute inset-0 w-full h-full z-20 pointer-events-none"
                  aria-hidden="true"
                >
                  <defs>
                    {numStr && (
                      <mask id={`mask-num-${selected.id}`}>
                        <rect width="1024" height="995" fill="black" />
                        <text
                          transform="translate(928 73) rotate(90)"
                          textAnchor="start"
                          dominantBaseline="central"
                          fontSize={rightNumSize}
                          fontWeight="900"
                          letterSpacing="4"
                          className="poster-font-sans"
                          fill="none"
                          stroke="white"
                          strokeWidth="12"
                          strokeLinejoin="round"
                        >
                          {numStr}
                        </text>
                        <text
                          transform="translate(928 73) rotate(90)"
                          textAnchor="start"
                          dominantBaseline="central"
                          fontSize={rightNumSize}
                          fontWeight="900"
                          letterSpacing="4"
                          className="poster-font-sans"
                          fill="black"
                        >
                          {numStr}
                        </text>
                      </mask>
                    )}
                    {shortSideName && (
                      <mask id={`mask-name-${selected.id}`}>
                        <rect width="1024" height="995" fill="black" />
                        <text
                          transform="translate(90 950) rotate(-90)"
                          textAnchor="start"
                          dominantBaseline="central"
                          fontSize={leftNameSize}
                          fontWeight="900"
                          letterSpacing="4"
                          className="poster-font-sans"
                          fill="none"
                          stroke="white"
                          strokeWidth="12"
                          strokeLinejoin="round"
                        >
                          {shortSideName}
                        </text>
                        <text
                          transform="translate(90 950) rotate(-90)"
                          textAnchor="start"
                          dominantBaseline="central"
                          fontSize={leftNameSize}
                          fontWeight="900"
                          letterSpacing="4"
                          className="poster-font-sans"
                          fill="black"
                        >
                          {shortSideName}
                        </text>
                      </mask>
                    )}
                  </defs>
                  {numStr && <rect width="1024" height="995" fill="white" mask={`url(#mask-num-${selected.id})`} />}
                  {shortSideName && <rect width="1024" height="995" fill="white" mask={`url(#mask-name-${selected.id})`} />}
                </svg>

                {/* Layer 3: Full-scale out-of-bounds 3D car cutout calibrated for 1:1 PNG assets */}
                {selected.carImage && (
                  <img
                    src={selected.carImage}
                    alt={`${selected.name} race car`}
                    width={1024}
                    height={1024}
                    className="absolute z-30 max-w-none object-contain pointer-events-none select-none"
                    style={{
                      width: "105%",
                      height: "105%",
                      left: "51.5%",
                      top: "40.5%",
                      transform: "translate(-50%, -50%)",
                      filter: "drop-shadow(0 22px 18px rgba(0,0,0,0.82))",
                    }}
                  />
                )}
              </div>

              {/* Lower details: role & origin, left-floated photo + bio, race stats, joined date */}
              <div className="p-5 md:p-7 border-t-[3px] border-black bg-white">
                <div className="mono-font text-[11px] uppercase text-neutral-700">
                  {selected.role} • {selected.country}
                </div>
                <div className="mt-3 flow-root">
                  {selected.image ? (
                    <img
                      src={selected.image}
                      alt={selected.name}
                      width={112}
                      height={112}
                      className="float-left mr-4 mb-2 w-24 h-24 sm:w-28 sm:h-28 object-cover border-[3px] border-black bg-neutral-100"
                    />
                  ) : (
                    <div className="float-left mr-4 mb-2 w-24 h-24 sm:w-28 sm:h-28 border-[3px] border-black bg-neutral-200 text-black grid place-items-center display-font text-xl">
                      #{selected.number}
                    </div>
                  )}
                  <p className="text-neutral-800 leading-relaxed whitespace-pre-line">
                    {selected.bio || "No driver bio published yet."}
                  </p>
                </div>
                <div className="grid grid-cols-3 gap-0 mt-5 border-[3px] border-black">
                  <Stat icon={Trophy} label="WINS" value={selected.wins ?? 0} />
                  <Stat icon={Award} label="PODIUMS" value={selected.podiums ?? 0} bg />
                  <Stat icon={Flag} label="POLES" value={selected.poles ?? 0} />
                </div>
                {selected.joined && (
                  <div className="mt-5 flex items-center gap-2 mono-font text-[11px] uppercase">
                    <Calendar className="w-4 h-4 text-black" aria-hidden="true" /> Joined {selected.joined}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function Stat({ icon: Icon, label, value, bg }) {
  return (
    <div className={`p-4 ${bg ? "bg-[#ff5b1f]" : "bg-white"} border-r last:border-r-0 border-black flex flex-col items-center`}>
      <Icon className="w-5 h-5" aria-hidden="true" />
      <div className="display-font text-3xl mt-1">{value}</div>
      <div className="mono-font text-[10px] uppercase">{label}</div>
    </div>
  );
}
