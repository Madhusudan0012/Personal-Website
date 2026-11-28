"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { FiSun, FiMoon } from "react-icons/fi";
import { me } from "@/lib/data";

const links = ["Home", "About", "Gear", "Contact", "Playbook"];

export default function Nav() {
  const path = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const dark = mounted && resolvedTheme === "dark";

  return (
    <header className="mx-auto flex max-w-3xl items-center justify-between px-4 py-4">
      <Link href="/">
        <Image src={me.avatar} alt={me.name} width={48} height={48} className="h-12 w-12 rounded-full object-cover" />
      </Link>
      <nav className="flex gap-1">
        {links.map((l) => {
          const href = l === "Home" ? "/" : "/" + l.toLowerCase();
          const on = path === href;
          return (
            <Link
              key={l}
              href={href}
              className={`rounded-lg px-3 py-1.5 text-sm transition-colors ${
                on
                  ? "bg-zinc-200 text-black dark:bg-zinc-800 dark:text-white"
                  : "text-zinc-500 hover:bg-zinc-100 hover:text-black dark:hover:bg-zinc-900 dark:hover:text-white"
              }`}
            >
              {l}
            </Link>
          );
        })}
      </nav>
      <button
        aria-label="Toggle theme"
        onClick={() => setTheme(dark ? "light" : "dark")}
        className="p-2 text-zinc-500 hover:text-black dark:hover:text-white"
      >
        {dark ? <FiSun size={18} /> : <FiMoon size={18} />}
      </button>
    </header>
  );
}
