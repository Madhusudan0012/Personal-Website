import Image from "next/image";
import { me } from "@/lib/data";
export default function Playbook() {
  return (
    <>
      <div className="flex items-start gap-6">
        <Image src={me.photos[0].src} alt="" width={180} height={180} className="h-44 w-44 rounded-full object-cover" />
        <div>
          <h1 className="text-3xl font-bold">Your headline here.</h1>
          <p className="mt-3 text-zinc-400">One line on what this guide or product gives people.</p>
        </div>
      </div>
      <h2 className="mb-3 mt-10 font-semibold">This is for you if...</h2>
      <ul className="space-y-3 text-zinc-400">
        {["Point one", "Point two", "Point three"].map((t) => <li key={t}>âœ“ {t}</li>)}
      </ul>
      {/* TODO: add your story + a buy/waitlist button */}
    </>
  );
}

