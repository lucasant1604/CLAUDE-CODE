"use client";

import { AnimatePresence, animate, motion, useMotionValue, useMotionValueEvent } from "motion/react";
import { useEffect, useState } from "react";
import simbolo from "@/assets/evoopay-simbolo.svg";
import { cn } from "@/lib/cn";
import { BLADE, FEED, HERO, LINKS, type Blade } from "./content";
import { Icon } from "./icon";
import { brl, ease, useLive, useTick } from "./motion";
import { BladeIcon, ButtonLink } from "./ui";

const sym = typeof simbolo === "string" ? simbolo : (simbolo as { src: string }).src;

export function Hero() {
  const { ref, live, reduce } = useLive<HTMLDivElement>("0px");
  return (
    <section id="topo" aria-labelledby="hero-titulo" className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="tech-grid absolute inset-0" />
        <div className="absolute left-1/2 top-[38%] size-[760px] -translate-x-1/2 rounded-full bg-blade-card/30 blur-[150px]" />
      </div>
      <div className="wrap pb-20 pt-12 desk:pb-24 desk:pt-16">
        <motion.h1 id="hero-titulo" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease }}
          className="max-w-[920px] type-display text-balance">{HERO.title}</motion.h1>
        <div className="mt-8 flex flex-col gap-8 desk:flex-row desk:items-end desk:justify-between">
          <div className="max-w-[560px]">
            <p className="type-lead text-t2 text-pretty">{HERO.text}</p>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
              {HERO.facts.map((f) => <li key={f} className="flex items-center gap-2 type-small text-t2"><Icon name="ok" size={16} className="text-ok" />{f}</li>)}
            </ul>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href={LINKS.register} size="L">{HERO.primary}</ButtonLink>
            <ButtonLink href="#simulador" size="L" variant="secondary" icon="trend">{HERO.secondary}</ButtonLink>
          </div>
        </div>
        <div ref={ref} className="relative mt-14 desk:mt-16">
          <Network live={live} reduce={reduce} />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ rede ao vivo */
const DESK = { w: 400, h: 440, ys: [56, 220, 384] };
const deskPath = (y: number) => (y === 220 ? "M0 220 L200 220" : `M0 ${y} C 120 ${y}, 86 220, 200 220`);
const MOB = { w: 330, h: 170, xs: [55, 165, 275] };
const mobPath = (x: number) => (x === 165 ? "M165 0 L165 92" : `M${x} 0 C ${x} 60, 165 30, 165 92`);
const ORDER: Blade[] = ["pix", "card", "crypto"];

function Particles({ d, color, n, dur, live }: { d: string; color: string; n: number; dur: number; live: boolean }) {
  if (!live) return null;
  return (
    <>
      {Array.from({ length: n }, (_, k) => (
        <circle key={k} r={4} fill={color} filter="url(#brilho)">
          <animateMotion dur={`${dur}s`} begin={`${(k * dur) / n}s`} repeatCount="indefinite" path={d} />
        </circle>
      ))}
    </>
  );
}

/** O núcleo da EvooPay: a logo no centro e dois anéis girando devagar. */
function Core({ cx, cy, r, live }: { cx: number; cy: number; r: number; live: boolean }) {
  const spin = { transformBox: "view-box" as const, transformOrigin: `${cx}px ${cy}px` };
  return (
    <g>
      <circle cx={cx} cy={cy} r={r * 1.9} fill="#7342d0" opacity={0.18} filter="url(#nevoa)" />
      <g className={live ? "spin-slow" : undefined} style={spin}>
        <circle cx={cx} cy={cy} r={r * 1.45} fill="none" stroke="url(#anel)" strokeWidth={1.5} strokeDasharray="3 9" />
      </g>
      <g className={live ? "spin-rev" : undefined} style={spin}>
        <circle cx={cx} cy={cy} r={r * 1.18} fill="none" stroke="#5a38a8" strokeWidth={1} strokeDasharray="40 14" />
      </g>
      <circle cx={cx} cy={cy} r={r} fill="#150735" stroke="#5a38a8" />
      <image href={sym} x={cx - r * 0.58} y={cy - r * 0.54} width={r * 1.16} height={r * 1.08} />
    </g>
  );
}

function Defs() {
  return (
    <defs>
      <filter id="brilho" x="-200%" y="-200%" width="500%" height="500%"><feGaussianBlur stdDeviation="2.2" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
      <filter id="nevoa" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="18" /></filter>
      <linearGradient id="anel" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#05e1fa" /><stop offset="0.5" stopColor="#b98cff" /><stop offset="1" stopColor="#ff3fc0" /></linearGradient>
    </defs>
  );
}

function Network({ live, reduce }: { live: boolean; reduce: boolean }) {
  return (
    <figure aria-label="Pagamentos por PIX, cartão e cripto passando pela EvooPay e caindo no saldo">
      {/* Computador: meios de pagamento à esquerda, núcleo no meio, saldo à direita */}
      <div className="hidden h-[440px] grid-cols-[230px_400px_minmax(0,1fr)] items-center desk:grid">
        <div className="flex h-full flex-col justify-between">
          {HERO.sources.map((s, i) => <Source key={s.blade} blade={s.blade} status={s.status} live={live} delay={i * 0.9} />)}
        </div>
        <svg viewBox={`0 0 ${DESK.w} ${DESK.h}`} width={DESK.w} height={DESK.h} className="overflow-visible" aria-hidden>
          <Defs />
          {DESK.ys.map((y, i) => (
            <g key={y}>
              <path d={deskPath(y)} fill="none" stroke={BLADE[ORDER[i]!].color} strokeOpacity={0.35} strokeWidth={1.5} />
              <Particles d={deskPath(y)} color={BLADE[ORDER[i]!].color} n={3} dur={2.4} live={live} />
            </g>
          ))}
          <path d="M200 220 L400 220" fill="none" stroke="#b98cff" strokeOpacity={0.45} strokeWidth={1.5} />
          {live && ORDER.map((b, k) => (
            <circle key={b} r={4.5} fill={BLADE[b].color} filter="url(#brilho)"><animateMotion dur="1.8s" begin={`${k * 0.6}s`} repeatCount="indefinite" path="M200 220 L400 220" /></circle>
          ))}
          <Core cx={200} cy={220} r={52} live={live} />
          {HERO.core.map((t, i) => <text key={t} x={200} y={330 + i * 17} textAnchor="middle" className="fill-t3 font-sans text-[12px]">{t}</text>)}
        </svg>
        <Board live={live} reduce={reduce} />
      </div>

      {/* Celular: meios de pagamento em cima, núcleo no meio, saldo embaixo */}
      <div className="desk:hidden">
        <div className="grid grid-cols-3 gap-2">
          {HERO.sources.map((s) => (
            <div key={s.blade} className="flex flex-col items-center gap-2 rounded-2xl border border-line bg-surface/80 px-2 py-3">
              <BladeIcon blade={s.blade} size={34} />
              <span className="type-small-m">{BLADE[s.blade].label}</span>
            </div>
          ))}
        </div>
        <svg viewBox={`0 0 ${MOB.w} ${MOB.h}`} className="-my-px block w-full overflow-visible" aria-hidden>
          <Defs />
          {MOB.xs.map((x, i) => (
            <g key={x}>
              <path d={mobPath(x)} fill="none" stroke={BLADE[ORDER[i]!].color} strokeOpacity={0.4} strokeWidth={1.5} />
              <Particles d={mobPath(x)} color={BLADE[ORDER[i]!].color} n={2} dur={2} live={live} />
            </g>
          ))}
          <path d="M165 92 L165 170" fill="none" stroke="#b98cff" strokeOpacity={0.5} strokeWidth={1.5} />
          {live && ORDER.map((b, k) => (
            <circle key={b} r={4} fill={BLADE[b].color} filter="url(#brilho)"><animateMotion dur="1.5s" begin={`${k * 0.5}s`} repeatCount="indefinite" path="M165 92 L165 170" /></circle>
          ))}
          <Core cx={165} cy={92} r={32} live={live} />
        </svg>
        <Board live={live} reduce={reduce} />
      </div>
      <figcaption className="mt-4 type-tiny text-t3 desk:text-right">{HERO.sample}</figcaption>
    </figure>
  );
}

/** Um meio de pagamento entrando: o status vai de "em andamento" para "pronto". */
function Source({ blade, status, live, delay }: { blade: Blade; status: readonly string[]; live: boolean; delay: number }) {
  const [done, setDone] = useState(true);
  useEffect(() => {
    if (!live) return;
    let t: ReturnType<typeof setTimeout>;
    const start = setTimeout(function loop() { setDone((d) => !d); t = setTimeout(loop, 2400); }, delay * 1000);
    return () => { clearTimeout(start); clearTimeout(t); };
  }, [live, delay]);
  return (
    <div className="flex items-center gap-3.5 rounded-[20px] border border-line bg-surface/85 p-4 backdrop-blur" style={{ boxShadow: `0 20px 50px -30px ${BLADE[blade].color}` }}>
      <BladeIcon blade={blade} size={44} />
      <div className="min-w-0">
        <p className="type-body-b">{BLADE[blade].label}</p>
        <AnimatePresence mode="wait" initial={false}>
          <motion.p key={String(done)} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.2 }}
            className={cn("flex items-center gap-1.5 type-tiny", done ? "text-ok" : "text-t3")}>
            {done ? <Icon name="check" size={13} /> : <span className="size-1.5 animate-pulse rounded-full bg-warn" />}{status[done ? 1 : 0]}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}

type Row = (typeof FEED)[number] & { key: number };

/** O saldo do cliente: cada pagamento de exemplo soma no valor e entra na lista. */
function Board({ live, reduce }: { live: boolean; reduce: boolean }) {
  const [rows, setRows] = useState<Row[]>(() => FEED.slice(0, 3).map((f, i) => ({ ...f, key: i })));
  const [next, setNext] = useState(3);
  const [toast, setToast] = useState<Row | null>(null);
  const total = useMotionValue(35916.4);
  const today = useMotionValue(8750);
  const [shown, setShown] = useState({ total: 35916.4, today: 8750 });
  useMotionValueEvent(total, "change", (v) => setShown((s) => ({ ...s, total: v })));
  useMotionValueEvent(today, "change", (v) => setShown((s) => ({ ...s, today: v })));

  useTick(live, 2800, () => {
    const f = FEED[next % FEED.length]!;
    const row = { ...f, key: next };
    setNext((n) => n + 1);
    setRows((r) => [row, ...r].slice(0, 3));
    animate(total, total.get() + f.amount, { duration: 0.9, ease });
    animate(today, today.get() + f.amount, { duration: 0.9, ease });
    setToast(row);
  });
  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 1900);
    return () => clearTimeout(id);
  }, [toast]);

  return (
    <div className="relative">
      <div className="relative rounded-[28px] border border-line-strong bg-surface/95 p-5 shadow-[0_40px_120px_-40px_rgba(115,66,208,0.75)] sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <span className="type-small text-t2">Seu saldo disponível</span>
          <span className="inline-flex items-center gap-2 rounded-full bg-ok-soft px-2.5 py-1 type-tiny text-ok">
            <span className="relative flex size-2">{!reduce && <span className="absolute inset-0 animate-ring rounded-full bg-ok" />}<span className="relative size-2 rounded-full bg-ok" /></span>
            Ao vivo
          </span>
        </div>
        <p className="mt-2 font-display text-[clamp(30px,3.4vw,40px)] font-extrabold leading-none tracking-[-0.03em] tabular">{brl(shown.total)}</p>
        <p className="mt-2 type-small text-t2">Entrou hoje <span className="font-semibold text-ok tabular">+{brl(shown.today)}</span></p>
        <ul className="mt-4 flex flex-col border-t border-line pt-1">
          <AnimatePresence initial={false} mode="popLayout">
            {rows.map((r, i) => (
              <motion.li key={r.key} layout initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.45, ease }} className={cn("flex items-center gap-3 py-2.5", i > 0 && "border-t border-line/60")}>
                <BladeIcon blade={r.blade} size={34} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate type-body-b">{r.who}</span>
                  <span className="block type-tiny text-t3">{r.how}{i === 0 ? ", agora" : ""}</span>
                </span>
                <span className="type-value text-ok tabular">+{brl(r.amount)}</span>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </div>
      <AnimatePresence>
        {toast && (
          <motion.div key={toast.key} role="status" initial={{ opacity: 0, y: -10, scale: 0.94 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -6, scale: 0.96 }} transition={{ duration: 0.35, ease }}
            className="absolute -top-5 right-4 flex items-center gap-2.5 rounded-full border border-line-strong bg-navy/95 py-1.5 pl-1.5 pr-4 shadow-[0_18px_40px_-16px_rgba(0,0,0,0.8)] backdrop-blur">
            <span className="grid size-7 place-items-center rounded-full bg-ok-soft text-ok"><Icon name="ok" size={15} /></span>
            <span className="type-tiny"><span className="font-semibold">{BLADE[toast.blade].label} recebido</span> <span className="text-t2 tabular">{brl(toast.amount)}</span></span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
