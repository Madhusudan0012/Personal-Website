"use client";
import { useState } from "react";
import Image from "next/image";

export default function FlipPhoto({ src, caption, className = "" }: { src: string; caption: string; className?: string }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <button
      type="button"
      onClick={() => setFlipped((f) => !f)}
onMouseLeave={() => setFlipped(false)}
      aria-pressed={flipped}
      aria-label={flipped ? "Show photo" : "Read about this photo"}
      className={`relative -ml-6 h-64 w-56 shrink-0 cursor-pointer first:ml-0 [perspective:1000px] ${flipped ? "z-10" : ""} ${className}`}
    >
      <span className={`relative block h-full w-full transition-transform duration-500 [transform-style:preserve-3d] ${flipped ? "[transform:rotateY(180deg)]" : ""}`}>
        <span className="absolute inset-0 [backface-visibility:hidden]">
          <Image src={src} alt={caption} fill sizes="224px" className="rounded-2xl object-cover" />
        </span>
        <span className="absolute inset-0 flex items-center justify-center rounded-2xl bg-zinc-900 p-5 text-center text-sm leading-relaxed text-zinc-100 [backface-visibility:hidden] [transform:rotateY(180deg)]">
          {caption}
        </span>
      </span>
    </button>
  );
}
