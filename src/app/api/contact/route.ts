import { Resend } from "resend";
const hits = new Map<string, number[]>();
export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for") ?? "local";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 600_000);
  if (recent.length >= 3) return Response.json({ error: "Too many requests" }, { status: 429 });
  hits.set(ip, [...recent, now]);
  const { name, email, message, website } = await req.json();
  if (website) return Response.json({ ok: true }); // honeypot
  if (!name || !/^\S+@\S+\.\S+$/.test(email) || !message || message.length > 3000)
    return Response.json({ error: "Invalid input" }, { status: 400 });
  const { error } = await new Resend(process.env.RESEND_API_KEY).emails.send({
    from: "Website <onboarding@resend.dev>",
    to: process.env.CONTACT_TO!,
    replyTo: email,
    subject: `New message from ${name}`,
    text: message,
  });
  return error ? Response.json({ error: "Send failed" }, { status: 500 }) : Response.json({ ok: true });
}
