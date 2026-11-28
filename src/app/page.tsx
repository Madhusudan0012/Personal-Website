import Image from "next/image";
import Link from "next/link";
import { me } from "@/lib/data";
import { getVideos, getSubscribers, withViews } from "@/lib/youtube";
import VideoGallery from "@/components/VideoGallery";
import Typewriter from "@/components/Typewriter";

export default async function Home() {
  const [videos, subscribers] = await Promise.all([
    getVideos().then(withViews),
    getSubscribers(),
  ]);
  return (
    <>
      <section className="flex items-center gap-6">
        <Image src={me.avatar} alt="" width={96} height={96} className="h-24 w-24 rounded-full object-cover" />
        <div>
          <h1 className="text-4xl font-bold"><Typewriter text={`Hi, I'm ${me.name}.`} /></h1>
          <p className="mt-2 text-zinc-500">{me.tagline}</p>
          <Link href="/about" className="mt-4 inline-block text-sm text-blue-400">More about me</Link>
        </div>
      </section>
      <VideoGallery videos={videos} subscribers={subscribers} />
    </>
  );
}

