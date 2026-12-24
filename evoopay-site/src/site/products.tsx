"use client";

import { AnimatePresence, motion } from "motion/react";
import { QRCodeSVG } from "qrcode.react";
import { useState } from "react";
import { cn } from "@/lib/cn";
import simbolo from "@/assets/evoopay-simbolo.svg";
import { BLADE, PRODUCTS, type Blade } from "./content";
import { Icon } from "./icon";
import { brl, ease, useLive, useTick } from "./motion";
import { BladeIcon, Check, SectionHead } from "./ui";

export function Products() {
  return (
    <section id="produtos" aria-labelledby="produtos-titulo" className="band">
      <div className="wrap">
        <SectionHead id="produtos-titulo" title={PRODUCTS.title} text={PRODUCTS.text} />
        <div className="mt-14 grid gap-5 desk:grid-cols-3">
          {PRODUCTS.items.map((p) => (
            <article key={p.blade} className="flex flex-col rounded-[28px] border border-line bg-surface/60 p-2">
              <Vignette blade={p.blade} />
              <div className="flex flex-1 flex-col px-5 pb-6 pt-6">
                <div className="flex items-center gap-3">
                  <BladeIcon blade={p.blade} size={36} />
                  <h3 className="type-h3">{p.title}</h3>
                </div>
                <p className="mt-3 type-body text-t2">{p.text}</p>
                <ul className="mt-5 flex flex-col gap-2.5">{p.points.map((x) => <Check key={x} blade={p.blade}>{x}</Check>)}</ul>
              </div>
            </article>
          ))}
        </div>
        <ul className="mt-12 grid gap-8 border-t border-line/70 pt-10 md:grid-cols-3 md:gap-10">
          {PRODUCTS.extras.map((e) => (
            <li key={e.title} className="flex gap-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-subtle text-action-text"><Icon name={e.icon} size={20} /></span>
              <span>
                <span className="block type-body-b">{e.title}</span>
                <span className="mt-1 block type-small text-t2">{e.text}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Uma cena pequena de cada produto, que só se mexe quando está na tela. */
function Vignette({ blade }: { blade: Blade }) {
  const { ref, live } = useLive<HTMLDivElement>();
  const b = BLADE[blade];
  return (
    <div ref={ref} aria-hidden className="relative grid h-[220px] place-items-center overflow-hidden rounded-[22px] bg-navy">
      <div className="absolute inset-x-10 bottom-[-60%] h-[120%] rounded-full blur-[70px]" style={{ background: `${b.color}38` }} />
      {blade === "pix" ? <PixScene live={live} /> : blade === "card" ? <CardScene live={live} /> : <CryptoScene live={live} />}
    </div>
  );
}

function PixScene({ live }: { live: boolean }) {
  const [paid, setPaid] = useState(false);
  useTick(live, 2600, () => setPaid((p) => !p));
  return (
    <div className="relative flex items-center gap-5">
      <div className="relative overflow-hidden rounded-2xl bg-qr p-2.5">
        <QRCodeSVG value="00020126580014br.gov.bcb.pix0136evoopay-exemplo-pix" size={104} bgColor="#e9dcff" fgColor="#170d33" level="L" />
        {!paid && live && <div className="absolute inset-x-0 top-1/2 h-0.5 animate-scan bg-blade-pix shadow-[0_0_14px_2px_#05e1fa]" />}
      </div>
      <div className="w-[128px]">
        <p className="type-tiny text-t3">Cobrança PIX</p>
        <p className="type-value tabular">R$ 219,90</p>
        <AnimatePresence mode="wait" initial={false}>
          <motion.p key={paid ? "p" : "a"} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25 }}
            className={cn("mt-2 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 type-tiny", paid ? "bg-ok-soft text-ok" : "bg-warn-soft text-warn")}>
            <Icon name={paid ? "check" : "clock"} size={13} />{paid ? "Caiu na conta" : "Aguardando"}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}

const PLAN = [1, 2, 3, 6];
function CardScene({ live }: { live: boolean }) {
  const [i, setI] = useState(2);
  useTick(live, 1500, () => setI((v) => (v + 1) % PLAN.length));
  const n = PLAN[i]!;
  const logo = typeof simbolo === "string" ? simbolo : (simbolo as { src: string }).src;
  return (
    <div className="flex flex-col items-center gap-4">
      <motion.div animate={live ? { rotate: [-4, -2, -4], y: [0, -4, 0] } : { rotate: -4 }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="relative h-[104px] w-[168px] overflow-hidden rounded-[14px] p-3.5 shadow-[0_18px_40px_-16px_rgba(0,0,0,0.9)]"
        style={{ background: "linear-gradient(135deg,#7342d0 0%,#4a27a0 55%,#2a1262 100%)" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logo} alt="" width={26} height={24} />
        <span className="absolute bottom-3 left-3.5 font-mono text-[12px] tracking-[0.12em] text-t1/90">•••• 4417</span>
        <span className="absolute right-3 top-3 h-5 w-7 rounded bg-warn/80" />
      </motion.div>
      <div className="flex gap-1.5 rounded-full bg-surface p-1">
        {PLAN.map((p, k) => (
          <span key={p} className="relative grid h-7 min-w-11 place-items-center rounded-full px-2 type-tiny">
            {k === i && <motion.span layoutId="parcela" transition={{ duration: 0.35, ease }} className="absolute inset-0 rounded-full bg-blade-card" />}
            <span className={cn("relative", k === i ? "text-t1" : "text-t3")}>{p}x</span>
          </span>
        ))}
      </div>
      <p className="type-tiny text-t2 tabular">{n}x de {brl(450 / n)}</p>
    </div>
  );
}

const COINS = [
  { coin: "USDT", amount: "180", brl: 1020.6 },
  { coin: "BTC", amount: "0,0021", brl: 1245.3 },
  { coin: "ETH", amount: "0,065", brl: 1198.4 },
];
function CryptoScene({ live }: { live: boolean }) {
  const [i, setI] = useState(0);
  useTick(live, 2400, () => setI((v) => (v + 1) % COINS.length));
  const c = COINS[i]!;
  return (
    <div className="flex items-center gap-2 sm:gap-3">
      <div className="w-[104px] rounded-2xl border border-line bg-surface p-3 sm:w-[118px]">
        <p className="type-tiny text-t3">Você recebe</p>
        <AnimatePresence mode="wait" initial={false}>
          <motion.p key={c.coin} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3, ease }} className="type-value tabular">
            {c.amount} <span className="text-[#ff7fd6]">{c.coin}</span>
          </motion.p>
        </AnimatePresence>
      </div>
      <motion.span animate={live ? { x: [0, 4, 0] } : {}} transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }} className="text-[#ff7fd6]">
        <Icon name="right" size={20} />
      </motion.span>
      <div className="w-[114px] rounded-2xl border border-[#ea00ab]/40 bg-surface p-3 sm:w-[128px]">
        <p className="type-tiny text-t3">Cai no saldo</p>
        <AnimatePresence mode="wait" initial={false}>
          <motion.p key={c.coin} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3, ease, delay: 0.12 }} className="type-value text-ok tabular">
            {brl(c.brl)}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}
