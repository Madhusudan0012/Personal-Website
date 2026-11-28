import Title from "@/components/Title";
import ContactForm from "@/components/ContactForm";
import { me, calls } from "@/lib/data";
export default function Contact() {
  return (
    <>
      <Title h="Contact" sub="Let's connect." />
      <p className="mb-4 text-zinc-500">Connect with me through any of these platforms.</p>
      <div className="mb-12 grid gap-4 sm:grid-cols-2">
        {me.socials.map((s) => (
          <a key={s.label} href={s.href} className="rounded-xl border border-zinc-300 dark:border-zinc-700 p-4 hover:bg-zinc-100 dark:hover:bg-zinc-900"><b className="block font-medium">{s.label}</b><span className="text-sm text-zinc-500">{s.href.replace(/^(https?:\/\/|mailto:)/, "")}</span></a>
        ))}
      </div>
      <h2 className="mb-2 text-xl">Book a Call</h2>
      <p className="mb-4 text-zinc-500">Schedule a call for a more in-depth conversation.</p>
      <div className="mb-12 grid gap-4 sm:grid-cols-3">
        {calls.map((c) => (
          <a key={c.title} href={c.href} target="_blank" rel="noreferrer" className="rounded-xl border border-zinc-300 dark:border-zinc-700 p-4 hover:bg-zinc-100 dark:hover:bg-zinc-900">
            <div className="flex justify-between"><b className="font-medium">{c.title}</b><span className="rounded bg-zinc-800 px-2 text-sm text-zinc-400">{c.mins} min</span></div>
            <p className="my-3 text-zinc-400">{c.sub}</p><span className="text-sm text-zinc-400">Select this option</span>
          </a>
        ))}
      </div>
      <h2 className="mb-4 text-xl">Send a message</h2>
      <ContactForm />
    </>
  );
}

