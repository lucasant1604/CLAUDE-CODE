"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { STATS } from "./content";
import { ease } from "./motion";

function Count({ value, prefix, suffix }: { value: number; prefix: string; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, margin: "-15% 0px" });
  const reduce = useReducedMotion();
  const dec = value % 1 ? 1 : 0;
  const [n, setN] = useState(value);
  // Sem JavaScript ou com movimento reduzido, o número já aparece pronto.
  useEffect(() => { if (!reduce) setN(0); }, [reduce]);
  useEffect(() => {
    if (!seen || reduce) return;
    const c = animate(0, value, { duration: 1.4, ease, onUpdate: setN });
    return () => c.stop();
  }, [seen, reduce, value]);
  return <span ref={ref}>{prefix}{n.toLocaleString("pt-BR", { minimumFractionDigits: dec, maximumFractionDigits: dec })}{suffix}</span>;
}

export function Stats() {
  return (
    <section aria-label="EvooPay em números" className="border-y border-line/70 bg-navy/60">
      <dl className="wrap grid grid-cols-2 gap-x-6 gap-y-10 py-12 desk:grid-cols-4 desk:py-14">
        {STATS.map((s) => (
          <div key={s.label} className="flex flex-col gap-2 desk:border-l desk:border-line/70 desk:pl-7 desk:first:border-0 desk:first:pl-0">
            <dt className="order-2 max-w-[220px] type-small text-t2">{s.label}</dt>
            <dd className="order-1 font-display text-[clamp(34px,3.6vw,48px)] font-extrabold leading-none tracking-[-0.03em] tabular"><Count {...s} /></dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
