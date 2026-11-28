"use client";
import { useEffect, useState } from "react";

export default function Typewriter({ text, speed = 90, delay = 300 }: { text: string; speed?: number; delay?: number }) {
  const [n, setN] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setN(text.length);
      return;
    }
    let i = 0;
    let iv: ReturnType<typeof setInterval> | undefined;
    const start = setTimeout(() => {
      iv = setInterval(() => {
        i++;
        setN(i);
        if (i >= text.length) clearInterval(iv);
      }, speed);
    }, delay);
    return () => { clearTimeout(start); if (iv) clearInterval(iv); };
  }, [text, speed, delay]);

  return (
    <span aria-label={text}>
      <span aria-hidden="true">{text.slice(0, n)}</span>
      <span aria-hidden="true" className="cursor-blink ml-1 inline-block h-[0.85em] w-[3px] translate-y-[0.1em] bg-current" />
    </span>
  );
}
