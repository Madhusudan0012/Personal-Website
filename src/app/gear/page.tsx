import Image from "next/image";
import { FiExternalLink } from "react-icons/fi";
import Title from "@/components/Title";
import { gear } from "@/lib/data";
export default function Gear() {
  return (
    <>
      <Title h="Gear" sub="What I use." />
      <h2 className="mb-6 text-xl">Desk Setup</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {gear.map((g) => (
          <a key={g.name} href={g.href} target="_blank" rel="noreferrer" className="flex items-center gap-4 rounded-xl p-3 hover:bg-zinc-100 dark:hover:bg-zinc-900">
            <Image src={g.img} alt="" width={100} height={100} className="rounded-xl bg-white object-contain" />
            <span className="flex-1 font-medium">{g.name}</span>
            <FiExternalLink className="text-zinc-400" />
          </a>
        ))}
      </div>
    </>
  );
}

