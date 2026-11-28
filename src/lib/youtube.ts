export async function getVideoCount(): Promise<number | null> {
  const { YOUTUBE_API_KEY: key, YOUTUBE_CHANNEL_ID: id } = process.env;
  if (!key || !id) return null;
  try {
    const r = await fetch(`https://www.googleapis.com/youtube/v3/channels?part=statistics&id=${id}&key=${key}`, { next: { revalidate: 3600 } });
    const j = await r.json();
    return Number(j.items?.[0]?.statistics?.videoCount ?? 0);
  } catch { return null; }
}

export type Video = { id: string; title: string; published: string };

export async function getVideos(limit = 12): Promise<Video[]> {
  const id = process.env.YOUTUBE_CHANNEL_ID;
  if (!id) return [];
  try {
    const r = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${id}`, { next: { revalidate: 1800 } });
    const xml = await r.text();
    return [...xml.matchAll(/<entry>[\s\S]*?<\/entry>/g)]
      .slice(0, limit)
      .map((m) => {
        const e = m[0];
        return {
          id: e.match(/<yt:videoId>(.+?)<\/yt:videoId>/)?.[1] ?? "",
          title: (e.match(/<title>(.+?)<\/title>/)?.[1] ?? "")
            .replace(/&amp;/g, "&").replace(/&#39;/g, "'").replace(/&quot;/g, '"'),
          published: e.match(/<published>(.+?)<\/published>/)?.[1] ?? "",
        };
      })
      .filter((v) => v.id);
  } catch {
    return [];
  }
}

export type VideoWithViews = Video & { views?: number };

export async function getSubscribers(): Promise<number | null> {
  const { YOUTUBE_API_KEY: key, YOUTUBE_CHANNEL_ID: id } = process.env;
  if (!key || !id) return null;
  try {
    const r = await fetch(`https://www.googleapis.com/youtube/v3/channels?part=statistics&id=${id}&key=${key}`, { next: { revalidate: 3600 } });
    const s = (await r.json()).items?.[0]?.statistics;
    return s && !s.hiddenSubscriberCount ? Number(s.subscriberCount) : null;
  } catch {
    return null;
  }
}

export async function withViews(videos: Video[]): Promise<VideoWithViews[]> {
  const key = process.env.YOUTUBE_API_KEY;
  if (!key || videos.length === 0) return videos;
  try {
    const ids = videos.slice(0, 50).map((v) => v.id).join(",");
    const r = await fetch(`https://www.googleapis.com/youtube/v3/videos?part=statistics&id=${ids}&key=${key}`, { next: { revalidate: 1800 } });
    const items = (await r.json()).items ?? [];
    const m = new Map<string, number>(items.map((i: any) => [i.id, Number(i.statistics?.viewCount ?? 0)]));
    return videos.map((v) => ({ ...v, views: m.get(v.id) }));
  } catch {
    return videos;
  }
}
