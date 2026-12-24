"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { STEPS } from "./content";
import { Icon } from "./icon";
import { ease } from "./motion";
import { SectionHead } from "./ui";

/** Três passos em ordem: a linha entre eles se completa quando a seção aparece. */
export function Steps() {
  const ref = useRef<HTMLOListElement>(null);
  const seen = useInView(ref, { once: true, margin: "-20% 0px" });
  return (
    <section id="como-funciona" aria-labelledby="passos-titulo" className="band border-t border-line/70 bg-navy/50">
      <div className="wrap">
        <SectionHead id="passos-titulo" title={STEPS.title} />
        <ol ref={ref} className="relative mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          <div aria-hidden className="absolute left-[27px] right-[calc((100%-64px)/3-27px)] top-[27px] hidden h-px bg-line md:block">
            <motion.div className="h-full origin-left" style={{ background: "linear-gradient(90deg,#05e1fa,#b98cff,#ff3fc0)" }}
              initial={{ scaleX: 0 }} animate={{ scaleX: seen ? 1 : 0 }} transition={{ duration: 1.6, ease, delay: 0.2 }} />
          </div>
          {STEPS.items.map((s, i) => (
            <li key={s.title} className="relative flex gap-5 md:flex-col">
              <motion.span initial={{ scale: 0.8, opacity: 0.4 }} animate={seen ? { scale: 1, opacity: 1 } : {}} transition={{ duration: 0.45, ease, delay: 0.2 + i * 0.55 }}
                className="relative grid size-[54px] shrink-0 place-items-center rounded-full border border-line-strong bg-surface font-display text-[20px] font-extrabold">
                {i + 1}
              </motion.span>
              <div>
                <h3 className="type-h3">{s.title}</h3>
                <p className="mt-2 max-w-[340px] type-body text-t2">{s.text}</p>
                <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-subtle px-3 py-1.5 type-tiny text-action-text"><Icon name={i === 0 ? "clock" : s.icon} size={14} />{s.time}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
