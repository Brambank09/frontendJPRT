import React from "react";
import { gallery } from "../mock";

export default function Gallery() {
  return (
    <div className="max-w-7xl mx-auto px-3 md:px-6 pt-8 pb-14">
      <div className="border-[3px] border-black bg-[#ff5b1f] p-6 md:p-10">
        <div className="mono-font text-[11px] uppercase">// Visual archive</div>
        <h1 className="display-font text-6xl md:text-8xl leading-[0.85] mt-1">
          GALLERY<span className="text-black">.</span>
        </h1>
        <p className="max-w-xl mt-3 text-black">
          Snapshots from circuits, paddock moments, and race day battles.
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {gallery.map((item) => (
          <div
            key={item.id}
            className="border-[3px] border-black bg-white card-lift overflow-hidden"
          >
            <div className="relative">
              <img
                src={item.src}
                alt={item.caption}
                className="w-full h-64 object-cover"
              />
              <span className="absolute top-3 left-3 bg-black text-[#ff5b1f] mono-font text-[10px] px-2 py-1 uppercase">
                {item.event}
              </span>
            </div>
            <div className="p-4 border-t-[3px] border-black bg-white">
              <p className="display-font text-sm">{item.caption}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}