"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

type Hobby = { name: string; desc: string; stat: string; color: string; details?: string };

export default function HobbyGrid({ items }: { items: Hobby[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="grid grid-cols-2 items-start gap-4">
      {items.map((h, i) => {
        const isOpen = open === i;
        return (
          <motion.button
            key={h.name}
            type="button"
            aria-expanded={isOpen}
            onClick={() => setOpen(isOpen ? null : i)}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.97 }}
            className="rounded-xl border border-transparent p-3 text-left transition-colors hover:border-zinc-300 hover:bg-zinc-100 dark:hover:border-zinc-800 dark:hover:bg-zinc-900"
          >
            <b className="block font-medium">{h.name}</b>
            <span className="block text-zinc-500">{h.desc}</span>
            <span className={`block text-sm ${h.color}`}>{h.stat}</span>
            <AnimatePresence initial={false}>
              {isOpen && h.details && (
                <motion.span
                  key="d"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="block overflow-hidden"
                >
                  <span className="block pt-2 text-sm leading-relaxed text-zinc-500">{h.details}</span>
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        );
      })}
    </div>
  );
}
