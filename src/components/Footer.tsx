import { FaGithub, FaYoutube, FaLinkedin, FaInstagram } from "react-icons/fa";
import { FiMail } from "react-icons/fi";
import { me } from "@/lib/data";

const I: Record<string, any> = {
  github: FaGithub,
  youtube: FaYoutube,
  linkedin: FaLinkedin,
  instagram: FaInstagram,
  mail: FiMail,
};

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-24 pb-10 text-center text-sm text-zinc-500">
      <div className="mb-3 flex justify-center gap-5 text-2xl">
        {me.socials.map((s) => {
          const Ic = I[s.icon];
          return (
            <a key={s.label} href={s.href} aria-label={s.label} className="hover:text-black dark:hover:text-white">
              <Ic />
            </a>
          );
        })}
      </div>
      <p>&copy; {year} {me.name}. All rights reserved.</p>
    </footer>
  );
}

