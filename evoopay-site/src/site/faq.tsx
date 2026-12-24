"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { cn } from "@/lib/cn";
import { FAQ, LINKS } from "./content";
import { Icon } from "./icon";
import { ease } from "./motion";
import { ButtonLink, SectionHead } from "./ui";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="duvidas" aria-labelledby="duvidas-titulo" className="band">
      <div className="wrap grid gap-12 desk:grid-cols-[minmax(0,380px)_minmax(0,1fr)] desk:gap-20">
        <div>
          <SectionHead id="duvidas-titulo" title={FAQ.title} text={FAQ.text} />
          <ButtonLink href={`mailto:${LINKS.email}`} variant="secondary" icon="mail" className="mt-8">{LINKS.email}</ButtonLink>
        </div>
        <ul className="border-b border-line/70">
          {FAQ.items.map((f, i) => {
            const on = open === i;
            return (
              <li key={f.q} className="border-t border-line/70">
                <h3>
                  <button type="button" aria-expanded={on} aria-controls={`faq-${i}`} id={`faq-q-${i}`} onClick={() => setOpen(on ? null : i)}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left font-display text-[18px] font-bold leading-snug transition-colors hover:text-action-text">
                    {f.q}
                    <span className={cn("grid size-9 shrink-0 place-items-center rounded-full border transition-[transform,background-color,border-color] duration-300",
                      on ? "rotate-45 border-action bg-action text-t1" : "border-line-strong text-t2")}>
                      <Icon name="plus" size={16} />
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div id={`faq-${i}`} role="region" aria-labelledby={`faq-q-${i}`} initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease }} className="overflow-hidden">
                      <p className="max-w-[640px] pb-7 pr-12 type-body text-t2">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
