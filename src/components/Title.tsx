export default function Title({ h, sub }: { h: string; sub: string }) {
  return <div className="mb-10"><h1 className="text-4xl font-bold">{h}</h1><p className="text-zinc-600 dark:text-zinc-300">{sub}</p></div>;
}
