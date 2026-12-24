"use client";

import { animate, motion, useReducedMotion } from "motion/react";
import { useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { BLADE, CALC, GAIN, LINKS, PRICING, type Blade } from "./content";
import { Icon } from "./icon";
import { brl, ease } from "./motion";
import { ButtonLink, SectionHead } from "./ui";

export function Gain() {
  return (
    <section id="ganhe-mais" aria-labelledby="ganhe-titulo" className="band">
      <div className="wrap">
        <SectionHead id="ganhe-titulo" title={GAIN.title} text={GAIN.text} />
        <div className="mt-14 grid gap-12 desk:grid-cols-[minmax(0,1fr)_minmax(0,500px)] desk:gap-16">
          <ul className="grid content-start gap-x-10 gap-y-2 sm:grid-cols-2">
            {GAIN.items.map((g) => (
              <li key={g.title} className="border-t border-line/70 py-7">
                <span className="grid size-11 place-items-center rounded-full bg-subtle text-action-text"><Icon name={g.icon} size={20} /></span>
                <h3 className="mt-5 type-h3">{g.title}</h3>
                <p className="mt-2 type-small text-t2">{g.text}</p>
              </li>
            ))}
          </ul>
          <Calculator />
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- simulador */
const MIN = 10_000, MAX = 50_000_000;
const toVolume = (p: number) => {
  const v = 10 ** (Math.log10(MIN) + (p / 100) * (Math.log10(MAX) - Math.log10(MIN)));
  const step = v < 100_000 ? 5_000 : v < 1_000_000 ? 25_000 : v < 10_000_000 ? 250_000 : 1_000_000;
  return Math.round(v / step) * step;
};
const short = (n: number) => (n >= 1_000_000 ? `R$ ${(n / 1_000_000).toLocaleString("pt-BR", { maximumFractionDigits: 1 })} mi` : `R$ ${(n / 1000).toLocaleString("pt-BR", { maximumFractionDigits: 0 })} mil`);
const rateOf = (b: Blade) => parseFloat(PRICING.plans.find((p) => p.blade === b)!.rate.replace(",", "."));
const pct = (n: number) => `${n.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%`;

/** Número que corre até o valor novo. */
function Rolling({ value, className }: { value: number; className?: string }) {
  const reduce = useReducedMotion();
  const [n, setN] = useState(value);
  const from = useRef(value);
  useEffect(() => {
    if (reduce) { setN(value); from.current = value; return; }
    const c = animate(from.current, value, { duration: 0.6, ease, onUpdate: (v) => { setN(v); from.current = v; } });
    return () => c.stop();
  }, [value, reduce]);
  return <span className={cn("tabular", className)}>{brl(Math.round(n))}</span>;
}

function Calculator() {
  const id = useId();
  const [p, setP] = useState(55);
  const [method, setMethod] = useState<Blade>("pix");
  const [fees, setFees] = useState<Record<Blade, number>>({ ...CALC.defaults });
  const volume = toVolume(p);
  const fee = fees[method];
  const ours = rateOf(method);
  const today = (volume * fee) / 100;
  const withUs = (volume * ours) / 100;
  const save = Math.max(0, today - withUs);
  const max = Math.max(today, withUs, 1);

  return (
    <div id="simulador" className="relative overflow-hidden rounded-[28px] border border-line-strong bg-surface p-6 shadow-[0_50px_120px_-60px_rgba(139,69,255,0.9)] sm:p-8">
      <div aria-hidden className="tech-grid absolute inset-0 opacity-60" />
      <div className="relative">
        <h3 className="type-h3">{CALC.title}</h3>

        <fieldset className="mt-6">
          <legend className="type-small text-t2">{CALC.method}</legend>
          <div className="mt-2 grid grid-cols-3 gap-1 rounded-full bg-navy p-1">
            {(Object.keys(BLADE) as Blade[]).map((b) => (
              <label key={b} className="relative cursor-pointer">
                <input type="radio" name={`${id}-meio`} value={b} checked={method === b} onChange={() => setMethod(b)} className="peer sr-only" />
                {method === b && <motion.span layoutId="calc-meio" transition={{ duration: 0.3, ease }} className="absolute inset-0 rounded-full bg-subtle" />}
                <span className="relative flex h-9 items-center justify-center gap-2 rounded-full type-small-m peer-focus-visible:outline-2 peer-focus-visible:outline-violeta">
                  <span className="size-2 rounded-full" style={{ background: BLADE[b].color }} />{BLADE[b].label}
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="mt-6">
          <div className="flex items-baseline justify-between gap-3">
            <label htmlFor={`${id}-vol`} className="type-small text-t2">{CALC.volume}</label>
            <span className="type-value tabular">{brl(volume).replace(",00", "")}</span>
          </div>
          <input id={`${id}-vol`} type="range" min={0} max={100} step={0.5} value={p} onChange={(e) => setP(+e.target.value)}
            aria-valuetext={brl(volume)} className="range mt-3 w-full" style={{ ["--p" as string]: `${p}%` }} />
          <div className="mt-1 flex justify-between type-tiny text-t3"><span>{short(MIN)}</span><span>{short(MAX)}</span></div>
        </div>

        <div className="mt-6">
          <div className="flex items-baseline justify-between gap-3">
            <label htmlFor={`${id}-taxa`} className="type-small text-t2">{CALC.fee}</label>
            <span className="type-value tabular">{pct(fee)}</span>
          </div>
          <input id={`${id}-taxa`} type="range" min={0.3} max={8} step={0.01} value={fee} onChange={(e) => setFees((f) => ({ ...f, [method]: +e.target.value }))}
            aria-valuetext={pct(fee)} className="range mt-3 w-full" style={{ ["--p" as string]: `${((fee - 0.3) / 7.7) * 100}%` }} />
        </div>

        <div className="mt-8 rounded-2xl border border-line bg-navy/80 p-5">
          {save > 0 ? (
            <>
              <p className="font-display text-[clamp(34px,4vw,44px)] font-extrabold leading-none tracking-[-0.03em] text-ok"><Rolling value={save} /></p>
              <p className="mt-2 type-small text-t2">{CALC.month} · <Rolling value={save * 12} className="font-semibold text-t1" /> {CALC.year}</p>
            </>
          ) : (
            <p className="type-body text-t2">{CALC.low}</p>
          )}
          <div className="mt-5 flex flex-col gap-3" aria-hidden>
            {[{ label: CALC.today, v: today, c: "#5a38a8" }, { label: `${CALC.with} (${pct(ours)})`, v: withUs, c: BLADE[method].color }].map((r) => (
              <div key={r.label}>
                <div className="flex justify-between type-tiny text-t2"><span>{r.label}</span><span className="tabular">{brl(Math.round(r.v))}/mês</span></div>
                <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-surface">
                  <motion.div className="h-full rounded-full" style={{ background: r.c }} animate={{ width: `${Math.max(2, (r.v / max) * 100)}%` }} transition={{ duration: 0.6, ease }} />
                </div>
              </div>
            ))}
          </div>
        </div>
        <p className="mt-4 type-tiny text-t3">{CALC.note} {BLADE[method].label.toLowerCase() === "pix" ? "PIX" : BLADE[method].label.toLowerCase()} ({pct(ours)}). {CALC.noteEnd}</p>
        <ButtonLink href={LINKS.sales} className="mt-6 w-full" size="L">{CALC.cta}</ButtonLink>
      </div>
    </div>
  );
}
