/**
 * Motorsport 4-band JPRT Sunset Stripes stepped section divider.
 */
export default function LiveryDivider({ label = "SECTOR" }) {
  return (
    <div className="max-w-7xl mx-auto px-3 md:px-6 mt-10" aria-hidden="true">
      <div className="flex items-center gap-3">
        <span className="mono-font text-[11px] font-bold uppercase tracking-wider text-[#0a0a0a] shrink-0">
          [WEAREJPRT // {label}]
        </span>
        <div className="flex-1 h-3.5 border-[2px] border-black overflow-hidden -skew-x-12 jprt-sunset-bar" />
        <span className="hidden sm:inline-block mono-font text-xs font-bold tracking-widest text-[#0a0a0a] shrink-0">
          × ×
        </span>
      </div>
    </div>
  );
}
