"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

type Item = { org: string; role: string; note: string; years: string; dot: string; details?: string };

export default function TimelineList({ items }: { items: Item[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <ol className="space-y-6 border-l border-zinc-300 pl-5 dark:border-zinc-700">
      {items.map((t, i) => {
        const isOpen = open === i;
        return (
          <motion.li
            key={t.org}
            className="relative"
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
          >
            <motion.span
              className={`absolute -left-[27px] top-3 h-3 w-3 rounded-full ${t.dot}`}
              animate={{ scale: isOpen ? 1.7 : 1 }}
              transition={{ type: "spring", stiffness: 400, damping: 18 }}
            />
            <motion.button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : i)}
              whileTap={{ scale: 0.98 }}
              className="-m-2 block w-full rounded-lg p-2 text-left transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-900"
            >
              <span className="flex justify-between gap-4">
                <b className="font-medium">{t.org}</b>
                <span className="text-sm text-zinc-400">{t.years}</span>
              </span>
              <i className="block text-zinc-400">{t.role}</i>
              <span className="block text-zinc-500">• {t.note}</span>
            </motion.button>
            <AnimatePresence initial={false}>
              {isOpen && t.details && (
                <motion.div
                  key="details"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <p className="pt-3 text-sm leading-relaxed text-zinc-500">{t.details}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.li>
        );
      })}
    </ol>
  );
}
