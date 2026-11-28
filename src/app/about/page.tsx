import Title from "@/components/Title";
import FlipPhoto from "@/components/FlipPhoto";
import TimelineList from "@/components/TimelineList";
import HobbyGrid from "@/components/HobbyGrid";
import Reveal from "@/components/Reveal";
import { me, timeline, projects, hobbies } from "@/lib/data";
import { getVideoCount } from "@/lib/youtube";

const rot = ["-rotate-6", "rotate-3", "-rotate-2", "rotate-6"];

export default async function About() {
  const yt = await getVideoCount();
  const hobbyItems = hobbies.map((h: any) => ({
    ...h,
    stat: h.key === "yt" ? `${yt ?? 0} ${h.stat}` : h.stat,
  }));

  return (
    <>
      <Title h="About" sub="Who I am." />
      <div className="-mx-8 mb-20 flex justify-center">
        {me.photos.map((p, i) => (
          <FlipPhoto key={p.src} src={p.src} caption={p.caption} className={rot[i % 4]} />
        ))}
      </div>

      <Row label="Timeline">
        <TimelineList items={timeline} />
      </Row>

      <Row label="Projects">
        <div className="space-y-8">
          {projects.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08}>
              <div className="flex justify-between gap-4">
                <div>
                  <b className="font-medium">{p.name}</b>
                  <p className="text-zinc-500">{p.desc}</p>
                </div>
                <div className="flex max-w-[45%] flex-wrap justify-end gap-2">
                  {p.tags.map(([t, c]) => (
                    <span key={t} className={`h-fit rounded-full px-3 py-0.5 text-sm ${c}`}>{t}</span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Row>

      <Row label="Hobbies">
        <HobbyGrid items={hobbyItems} />
      </Row>
    </>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <Reveal className="mb-16 grid grid-cols-[10rem_1fr] gap-4">
      <h2 className="text-xl font-semibold">{label}</h2>
      <div>{children}</div>
    </Reveal>
  );
}
