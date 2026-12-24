"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { cn } from "@/lib/cn";
import { SECURITY, STRUCTURE } from "./content";
import { Icon } from "./icon";
import { ease, useLive, useTick } from "./motion";
import { SectionHead } from "./ui";

const GAP = 100;
const PLATE = 210;

export function Structure() {
  const { ref, live } = useLive<HTMLDivElement>();
  const [at, setAt] = useState(0);
  useTick(live, 900, () => setAt((a) => (a + 1) % STRUCTURE.layers.length));
  const n = STRUCTURE.layers.length;

  return (
    <section id="estrutura" aria-labelledby="estrutura-titulo" className="band relative overflow-hidden border-y border-line/70 bg-navy/50">
      <div aria-hidden className="tech-grid pointer-events-none absolute inset-0" />
      <div className="wrap relative grid gap-14 desk:grid-cols-[minmax(0,440px)_minmax(0,1fr)] desk:items-center desk:gap-16">
        <div>
          <SectionHead id="estrutura-titulo" title={STRUCTURE.title} text={STRUCTURE.text} />
          <ul className="mt-8 flex flex-wrap gap-2">
            {STRUCTURE.badges.map((b) => (
              <li key={b} className="inline-flex h-9 items-center gap-2 rounded-full border border-line bg-app/60 px-3.5 type-small-m text-t2"><Icon name="check" size={14} className="text-ok" />{b}</li>
            ))}
          </ul>
          <p className="mt-8 type-small text-t3">Políticas públicas:</p>
          <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
            {SECURITY.links.map((l) => <li key={l.label}><a href={l.href} className="inline-flex items-center gap-1.5 type-small-m text-action-text hover:text-t1"><Icon name="open" size={13} />{l.label}</a></li>)}
          </ul>
        </div>

        <div ref={ref}>
          {/* Computador: camadas empilhadas em perspectiva, com o pagamento descendo por elas */}
          <div className="relative hidden md:block" style={{ height: (n - 1) * GAP + PLATE * 0.72 + 20 }} aria-hidden>
            {STRUCTURE.layers.map((l, i) => (
              <div key={l.title} className="absolute left-0" style={{ top: i * GAP, zIndex: 20 - i, width: PLATE * 1.42, height: PLATE * 0.72 }}>
                <div className={cn("absolute left-1/2 top-1/2 rounded-[26px] border transition-[background-color,border-color,box-shadow] duration-500",
                    at === i ? "border-violeta bg-[#3b1e82]/90 shadow-[0_0_60px_-10px_#8b45ff]" : "border-line-strong bg-surface/80")}
                  style={{ width: PLATE, height: PLATE, transform: "translate(-50%,-50%) rotateX(60deg) rotateZ(45deg)" }}>
                  <div className="absolute inset-5 rounded-[18px] border border-dashed border-line" />
                </div>
                <span className={cn("absolute left-1/2 top-1/2 grid size-10 -translate-x-1/2 -translate-y-[62%] place-items-center rounded-full transition-colors duration-500",
                  at === i ? "bg-action text-t1" : "bg-navy text-t3")}><Icon name={l.icon} size={18} /></span>
              </div>
            ))}
            <motion.span className="absolute z-30 size-3 rounded-full bg-blade-pix shadow-[0_0_18px_4px_#05e1fa]"
              style={{ left: (PLATE * 1.42) / 2 - 6 }} animate={{ top: at * GAP + (PLATE * 0.72) / 2 + 22 }} transition={{ duration: 0.7, ease }} />
            <ol className="absolute inset-y-0 right-0" style={{ left: PLATE * 1.42 + 24 }}>
              {STRUCTURE.layers.map((l, i) => (
                <li key={l.title} className="absolute left-0 right-0 -translate-y-1/2" style={{ top: i * GAP + (PLATE * 0.72) / 2 }}>
                  <p className={cn("type-body-b transition-colors duration-500", at === i ? "text-t1" : "text-t2")}>{l.title}</p>
                  <p className="mt-0.5 max-w-[300px] type-small text-t3">{l.text}</p>
                </li>
              ))}
            </ol>
          </div>

          {/* Celular: as mesmas camadas em lista, ligadas por uma linha */}
          <ol className="relative md:hidden">
            <span aria-hidden className="absolute bottom-6 left-[21px] top-6 w-px bg-line-strong" />
            {STRUCTURE.layers.map((l, i) => (
              <li key={l.title} className="relative flex gap-4 pb-7 last:pb-0">
                <span className={cn("relative grid size-11 shrink-0 place-items-center rounded-full border transition-colors duration-500",
                  at === i ? "border-violeta bg-action text-t1" : "border-line-strong bg-surface text-t3")}><Icon name={l.icon} size={18} /></span>
                <span className="pt-1.5">
                  <span className="block type-body-b">{l.title}</span>
                  <span className="mt-1 block type-small text-t2">{l.text}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
