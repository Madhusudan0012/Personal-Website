"use client";
import { useEffect, useRef, useState } from "react";
import type { VideoWithViews } from "@/lib/youtube";

declare global {
  interface Window { YT?: any; onYouTubeIframeAPIReady?: () => void }
}

const PREVIEW_SECONDS = 5;
const fmt = (n: number) => new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 }).format(n);

function loadYT(): Promise<any> {
  return new Promise((resolve) => {
    if (window.YT?.Player) return resolve(window.YT);
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => { prev?.(); resolve(window.YT); };
    if (!document.querySelector('script[src*="youtube.com/iframe_api"]')) {
      const s = document.createElement("script");
      s.src = "https://www.youtube.com/iframe_api";
      document.head.appendChild(s);
    }
  });
}

export default function VideoGallery({ videos, subscribers }: { videos: VideoWithViews[]; subscribers: number | null }) {
  const [current, setCurrent] = useState<VideoWithViews | undefined>(videos[1] ?? videos[0]);
  const box = useRef<HTMLDivElement>(null);
  const firstLoad = useRef(true);

  useEffect(() => {
    if (!current || !box.current) return;
    const preview = firstLoad.current;
    let player: any, timer: any, dead = false;
    box.current.innerHTML = "";
    const el = document.createElement("div");
    box.current.appendChild(el);
    loadYT().then((YT) => {
      if (dead) return;
      player = new YT.Player(el, {
        videoId: current.id,
        width: "100%",
        height: "100%",
        host: "https://www.youtube-nocookie.com",
        playerVars: { autoplay: 1, mute: preview ? 1 : 0, playsinline: 1, rel: 0 },
        events: {
          onReady: (e: any) => {
            if (!preview) return;
            timer = setTimeout(() => { if (e.target.isMuted()) e.target.pauseVideo(); }, PREVIEW_SECONDS * 1000);
          },
        },
      });
    });
    return () => { dead = true; clearTimeout(timer); try { player?.destroy(); } catch {} };
  }, [current?.id]);

  if (!current) return null;
  const others = videos.filter((v) => v.id !== current.id);
  const headline = current.id === videos[0]?.id ? "Latest video" : "Featured video";

  return (
    <section className="mt-16">
      <h2 className="text-2xl font-bold">{headline}</h2>
      <p className="mb-4 mt-1 flex flex-wrap gap-x-4 text-sm text-zinc-500">
        {subscribers != null && <span><b className="text-red-500">{fmt(subscribers)}</b> subscribers</span>}
        {current.views != null && <span><b className="text-blue-500">{fmt(current.views)}</b> views</span>}
      </p>

      <div ref={box} className="aspect-video overflow-hidden rounded-xl border border-zinc-800 [&_iframe]:h-full [&_iframe]:w-full" />
      <h3 className="mt-3 text-lg font-medium">{current.title}</h3>

      <h3 className="mb-4 mt-10 text-xl">More videos</h3>
      <ul className="space-y-2">
        {others.map((v) => (
          <li key={v.id}>
            <button
              onClick={() => { firstLoad.current = false; setCurrent(v); window.scrollTo({ top: 0, behavior: "smooth" }); }}
              className="flex w-full items-center gap-4 rounded-xl p-2 text-left hover:bg-zinc-100 dark:hover:bg-zinc-900"
            >
              <img src={`https://i.ytimg.com/vi/${v.id}/mqdefault.jpg`} alt="" className="aspect-video w-40 rounded-lg object-cover" />
              <span>
                <span className="block font-medium">{v.title}</span>
                <span className="text-sm text-zinc-500">
                  {v.views != null && `${fmt(v.views)} views`}
                  {v.views != null && v.published && " · "}
                  {v.published && new Date(v.published).toLocaleDateString("en-IN", { year: "numeric", month: "short", day: "numeric" })}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
