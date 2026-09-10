import React from "react";

// Abstract flowing track lines + plus markers + halftone dots inspired by JPRT poster
export default function BgDecor({ variant = "light", intensity = 0.5 }) {
  const stroke = variant === "dark" ? "#ffffff" : "#0a0a0a";
  const opacity = variant === "dark" ? 0.15 : 0.12;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {/* Halftone dots */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            variant === "dark"
              ? "radial-gradient(rgba(255,255,255,0.18) 1px, transparent 1.4px)"
              : "radial-gradient(rgba(10,10,10,0.16) 1px, transparent 1.4px)",
          backgroundSize: "14px 14px",
          opacity: intensity * 0.6,
        }}
      />

      {/* Flowing track lines SVG */}
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 1600 900"
        preserveAspectRatio="none"
        style={{ opacity }}
      >
        <g fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round">
          <path d="M -100 200 C 200 120, 380 320, 600 260 S 1000 120, 1200 240 S 1500 380, 1750 300" />
          <path d="M -100 340 C 250 260, 400 460, 640 380 S 1020 240, 1240 360 S 1560 500, 1780 420" />
          <path d="M -100 500 C 220 420, 420 640, 660 540 S 1060 400, 1280 520 S 1580 660, 1820 580" />
          <path d="M -100 680 C 260 600, 460 800, 700 700 S 1080 560, 1300 680 S 1600 820, 1840 740" />
        </g>

        {/* Plus / cross markers scattered */}
        <g stroke={stroke} strokeWidth="2" strokeLinecap="round" opacity="0.9">
          {[
            [120, 140], [260, 520], [430, 240], [680, 700], [900, 180],
            [1080, 620], [1280, 340], [1440, 720], [1520, 180], [340, 780],
          ].map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y})`}>
              <line x1="-8" y1="0" x2="8" y2="0" />
              <line x1="0" y1="-8" x2="0" y2="8" />
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}
