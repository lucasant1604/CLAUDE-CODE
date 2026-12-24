"use client";

import { AnimatePresence, motion } from "motion/react";
import { useRef, useState, type KeyboardEvent } from "react";
import { cn } from "@/lib/cn";
import { SHOWCASE } from "./content";
import { Icon } from "./icon";
import { ease } from "./motion";
import { SectionHead } from "./ui";

const TAB_ICONS = ["home", "qr", "list", "out", "receipt"] as const;

export function Showcase() {
  const [on, setOn] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const tab = SHOWCASE.tabs[on]!;
  const key = (e: KeyboardEvent) => {
    const d = ["ArrowRight", "ArrowDown"].includes(e.key) ? 1 : ["ArrowLeft", "ArrowUp"].includes(e.key) ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (on + d + SHOWCASE.tabs.length) % SHOWCASE.tabs.length;
    setOn(n);
    tabs.current[n]?.focus();
  };

  return (
    <section id="painel" aria-labelledby="painel-titulo" className="band overflow-hidden">
      <div className="wrap">
        <SectionHead id="painel-titulo" title={SHOWCASE.title} text={SHOWCASE.text} />
        <div className="mt-12 grid gap-8 desk:grid-cols-[300px_minmax(0,1fr)] desk:gap-12">
          <div role="tablist" aria-label="Telas do painel" aria-orientation="vertical" onKeyDown={key}
            className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] desk:mx-0 desk:flex-col desk:overflow-visible desk:px-0">
            {SHOWCASE.tabs.map((t, i) => (
              <button key={t.id} ref={(el) => { tabs.current[i] = el; }} type="button" role="tab" id={`tab-${t.id}`} aria-selected={i === on} aria-controls="painel-tela" tabIndex={i === on ? 0 : -1}
                onClick={() => setOn(i)}
                className={cn("relative shrink-0 rounded-full text-left transition-colors desk:rounded-2xl desk:px-5 desk:py-4",
                  "h-10 px-4 desk:h-auto", i === on ? "text-t1" : "text-t2 hover:text-t1")}>
                {i === on && <motion.span layoutId="painel-aba" transition={{ duration: 0.4, ease }} className="absolute inset-0 rounded-[inherit] border border-line-strong bg-surface" />}
                <span className="relative flex items-center gap-3">
                  <Icon name={TAB_ICONS[i]!} size={18} className={i === on ? "text-action-text" : "text-t3"} />
                  <span className="type-body-b">{t.label}</span>
                </span>
                <AnimatePresence initial={false}>
                  {i === on && (
                    <motion.span initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease }}
                      className="relative hidden overflow-hidden desk:block">
                      <span className="block pl-[30px] pt-2 type-small text-t2">{t.text}</span>
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            ))}
          </div>

          <div className="relative min-w-0 desk:pb-16 desk:pr-24">
            <p className="mb-5 type-body text-t2 desk:hidden">{tab.text}</p>
            <div id="painel-tela" role="tabpanel" aria-labelledby={`tab-${tab.id}`}
              className="overflow-hidden rounded-[18px] border border-line-strong bg-navy shadow-[0_50px_120px_-50px_rgba(115,66,208,0.8)] sm:rounded-[22px]">
              <div className="flex h-9 items-center gap-3 border-b border-line bg-surface/70 px-4">
                <span className="flex gap-1.5" aria-hidden>{[0, 1, 2].map((d) => <span key={d} className="size-2.5 rounded-full bg-line-strong" />)}</span>
                <span className="mx-auto rounded-full bg-navy px-4 py-0.5 type-tiny text-t3">app.evoopay.io</span>
              </div>
              <div className="relative aspect-[16/10] w-full bg-app">
                <AnimatePresence initial={false}>
                  <motion.img key={tab.src} src={tab.src} alt={`Tela ${tab.label} do painel EvooPay`} width={2160} height={1350} decoding="async" loading="lazy"
                    initial={{ opacity: 0, scale: 1.015 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.45, ease }}
                    className="absolute inset-0 size-full object-cover object-top" />
                </AnimatePresence>
              </div>
            </div>
            <Phone className="absolute bottom-0 right-0 hidden w-[200px] desk:block" />
            <div className="mt-8 flex items-center gap-5 desk:hidden">
              <Phone className="w-[150px] shrink-0" />
              <p className="type-small text-t2">No celular, o mesmo painel: saldo, cobranças e saques na palma da mão.</p>
            </div>
            <p className="mt-5 type-tiny text-t3 desk:mt-6">{SHOWCASE.sample}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Phone({ className }: { className?: string }) {
  return (
    <motion.div initial={{ y: 30, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true, margin: "-10% 0px" }} transition={{ duration: 0.8, ease }}
      className={cn("rounded-[34px] border border-line-strong bg-navy p-2 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)]", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={SHOWCASE.phone} alt="Painel EvooPay no celular" width={780} height={1688} loading="lazy" decoding="async" className="w-full rounded-[27px]" />
    </motion.div>
  );
}
