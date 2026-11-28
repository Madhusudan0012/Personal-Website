"use client";
import { useState } from "react";
export default function ContactForm() {
  const [state, setState] = useState<"idle" | "sending" | "ok" | "err">("idle");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setState("sending");
    const body = Object.fromEntries(new FormData(form));
    const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    setState(r.ok ? "ok" : "err");
    if (r.ok) form.reset();
  }
  const f = "w-full rounded-lg border border-zinc-300 bg-transparent p-3 text-sm dark:border-zinc-700";
  return (
    <form onSubmit={submit} className="space-y-3">
      <input name="name" required placeholder="Name" className={f} />
      <input name="email" type="email" required placeholder="Email" className={f} />
      <textarea name="message" required rows={4} placeholder="Message" className={f} />
      <input name="website" className="hidden" tabIndex={-1} autoComplete="off" />
      <button disabled={state === "sending"} className="rounded-lg bg-white px-4 py-2 text-sm font-medium text-black disabled:opacity-50">Send message</button>
      {state === "ok" && <p className="text-sm text-green-500">Message sent.</p>}
      {state === "err" && <p className="text-sm text-red-500">Could not send. Try email instead.</p>}
    </form>
  );
}
